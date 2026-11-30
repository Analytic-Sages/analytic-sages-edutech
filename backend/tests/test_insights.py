from __future__ import annotations

import uuid
from datetime import UTC, datetime, timedelta

from fastapi.testclient import TestClient

from app.core.config import get_settings
from app.core.roles import UserRole
from app.core.security import SecurityService
from app.db.session import SessionLocal
from app.main import app
from app.models.article import Article, ArticleStatus, AuthorProfile
from app.models.user import User
from app.services.email import EmailService
from app.services.insights import InsightService
from app.services.seed_insights import seed_insights_articles

client = TestClient(app)


def _token_for(user: User) -> str:
    return SecurityService(get_settings()).create_access_token(
        user_id=str(user.id), role=user.role.value
    )


def _auth(user: User) -> dict[str, str]:
    return {"Authorization": f"Bearer {_token_for(user)}"}


def _make_user(email: str, role: UserRole) -> User:
    db = SessionLocal()
    try:
        user = User(email=email, full_name=email.split("@")[0], role=role, email_verified=True, is_active=True)
        db.add(user)
        db.commit()
        db.refresh(user)
        return user
    finally:
        db.close()


def _cleanup_user(email: str) -> None:
    db = SessionLocal()
    try:
        user = db.query(User).filter(User.email == email).first()
        if not user:
            return
        profile = db.query(AuthorProfile).filter(AuthorProfile.user_id == user.id).first()
        if profile:
            db.query(Article).filter(Article.author_id == profile.id).delete()
            db.delete(profile)
        db.delete(user)
        db.commit()
    finally:
        db.close()


def test_public_insights_include_seeded_slug():
    db = SessionLocal()
    try:
        seed_insights_articles(db)
        db.commit()
    finally:
        db.close()
    response = client.get("/api/v1/insights")
    assert response.status_code == 200
    slugs = {item["slug"] for item in response.json()}
    assert "what-is-on-chain-analysis-beginners-guide" in slugs
    detail = client.get("/api/v1/insights/what-is-on-chain-analysis-beginners-guide")
    assert detail.status_code == 200
    assert detail.json()["body"]["blocks"][0]["type"] == "paragraph"


def test_editor_can_select_one_featured_insight():
    editor_email = f"feature-editor-{uuid.uuid4()}@example.com"
    _cleanup_user(editor_email)
    editor = _make_user(editor_email, UserRole.EDITOR)
    db = SessionLocal()
    previous_featured: dict[uuid.UUID, bool] = {}
    try:
        seed_insights_articles(db)
        db.commit()
        previous_featured = {article.id: article.featured for article in db.query(Article).all()}
        articles = db.query(Article).filter(Article.status == ArticleStatus.PUBLISHED).order_by(Article.slug).limit(2).all()
        assert len(articles) == 2
        first_id, second_id = articles[0].id, articles[1].id
        first_slug, second_slug = articles[0].slug, articles[1].slug

        first = client.post(f"/api/v1/studio/articles/{first_id}/feature", headers=_auth(editor))
        assert first.status_code == 200, first.text
        second = client.post(f"/api/v1/studio/articles/{second_id}/feature", headers=_auth(editor))
        assert second.status_code == 200, second.text
        assert second.json()["featured"] is True

        public = client.get("/api/v1/insights")
        assert public.status_code == 200
        assert public.json()[0]["slug"] == second_slug
        assert [item["slug"] for item in public.json() if item["featured"]] == [second_slug]

        unfeatured = client.delete(f"/api/v1/studio/articles/{second_id}/feature", headers=_auth(editor))
        assert unfeatured.status_code == 200, unfeatured.text
        assert unfeatured.json()["featured"] is False
        assert first_slug != second_slug
    finally:
        for article in db.query(Article).all():
            article.featured = previous_featured.get(article.id, False)
        db.commit()
        db.close()
        _cleanup_user(editor_email)


def test_author_cannot_publish_editor_can():
    author_email = f"author-{uuid.uuid4()}@example.com"
    editor_email = f"editor-{uuid.uuid4()}@example.com"
    instructor_email = f"instructor-{uuid.uuid4()}@example.com"
    _cleanup_user(author_email)
    _cleanup_user(editor_email)
    _cleanup_user(instructor_email)
    author = _make_user(author_email, UserRole.AUTHOR)
    editor = _make_user(editor_email, UserRole.EDITOR)
    instructor = _make_user(instructor_email, UserRole.INSTRUCTOR)
    try:
        created = client.post(
            "/api/v1/studio/articles",
            headers=_auth(author),
            json={
                "title": "How On-Chain Activity Can Reveal DeFi Market Trends",
                "excerpt": "A research note.",
                "category": "Research",
                "body": {
                    "version": 1,
                    "blocks": [
                        {"type": "paragraph", "text": "On-chain activity often leads price."},
                        {"type": "heading", "level": 2, "text": "What to watch"},
                        {
                            "type": "code",
                            "language": "sql",
                            "code": "SELECT blockchain, COUNT(*) FROM trades GROUP BY 1;",
                        },
                        {"type": "youtube", "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"},
                        {
                            "type": "table",
                            "headers": ["Metric", "Q1"],
                            "rows": [["Users", "120"]],
                        },
                        {
                            "type": "chart",
                            "chartType": "bar",
                            "title": "Active addresses",
                            "labels": ["Jan", "Feb"],
                            "values": [10, 20],
                            "source": "Author compilation",
                            "caption": "Figure 1 — Monthly active addresses",
                        },
                        {"type": "takeaways", "items": ["Volume is not the same as users."]},
                    ],
                },
            },
        )
        assert created.status_code == 201, created.text
        article_id = created.json()["id"]
        assert created.json()["status"] == "draft"
        assert created.json()["can_publish"] is False

        forbidden = client.post(
            f"/api/v1/studio/articles/{article_id}/publish",
            headers=_auth(author),
        )
        assert forbidden.status_code == 403

        instructor_list = client.get("/api/v1/studio/articles", headers=_auth(instructor))
        assert instructor_list.status_code == 403

        submitted = client.post(
            f"/api/v1/studio/articles/{article_id}/submit",
            headers=_auth(author),
        )
        assert submitted.status_code == 200
        assert submitted.json()["status"] == "pending_review"

        published = client.post(
            f"/api/v1/studio/articles/{article_id}/publish",
            headers=_auth(editor),
        )
        assert published.status_code == 200, published.text
        assert published.json()["status"] == "published"

        public = client.get("/api/v1/insights/how-on-chain-activity-can-reveal-defi-market-trends")
        assert public.status_code == 200
        types = [block["type"] for block in public.json()["body"]["blocks"]]
        assert "youtube" in types
        assert "chart" in types
        assert public.json()["body"]["blocks"][3]["videoId"] == "dQw4w9WgXcQ"
    finally:
        db = SessionLocal()
        try:
            db.query(Article).filter(Article.slug.like("how-on-chain-activity%")).delete()
            db.commit()
        finally:
            db.close()
        _cleanup_user(author_email)
        _cleanup_user(editor_email)
        _cleanup_user(instructor_email)


def test_editor_can_publish_multiple_insight_contributors():
    first_email = f"researcher-one-{uuid.uuid4()}@example.com"
    second_email = f"researcher-two-{uuid.uuid4()}@example.com"
    _cleanup_user(first_email)
    _cleanup_user(second_email)
    first = _make_user(first_email, UserRole.AUTHOR)
    second = _make_user(second_email, UserRole.AUTHOR)
    slug = "multi-contributor-insight-test"
    try:
        created = client.post(
            "/api/v1/studio/articles",
            headers=_auth(first),
            json={
                "title": "Multi Contributor Insight Test",
                "excerpt": "A collaborative research note.",
                "body": {"version": 1, "blocks": [{"type": "paragraph", "text": "Shared research."}]},
            },
        )
        assert created.status_code == 201, created.text
        article_id = created.json()["id"]

        author_options = client.get("/api/v1/studio/authors", headers=_auth(first))
        assert author_options.status_code == 200
        profiles = {row["name"]: row["id"] for row in author_options.json()}
        first_id = profiles[first.full_name]
        second_id = profiles[second.full_name]

        updated = client.patch(
            f"/api/v1/studio/articles/{article_id}",
            headers=_auth(first),
            json={
                "title": "Multi Contributor Insight Test",
                "contributors": [
                    {"author_profile_id": first_id, "contribution_role": "Research Analyst"},
                    {"author_profile_id": second_id, "contribution_role": "Data Engineer"},
                ],
                "body": {"version": 1, "blocks": [{"type": "paragraph", "text": "Shared research."}]},
            },
        )
        assert updated.status_code == 200, updated.text
        assert [item["contribution_role"] for item in updated.json()["contributors"]] == [
            "Research Analyst",
            "Data Engineer",
        ]

        db = SessionLocal()
        try:
            article = db.query(Article).filter(Article.id == article_id).first()
            article.status = ArticleStatus.PUBLISHED
            article.slug = slug
            db.commit()
        finally:
            db.close()
        public = client.get(f"/api/v1/insights/{slug}")
        assert public.status_code == 200
        assert [item["name"] for item in public.json()["contributors"]] == [first.full_name, second.full_name]
    finally:
        db = SessionLocal()
        try:
            db.query(Article).filter(Article.slug == slug).delete()
            db.commit()
        finally:
            db.close()
        _cleanup_user(first_email)
        _cleanup_user(second_email)


def test_operations_can_publish_insights():
    author_email = f"author-ops-pub-{uuid.uuid4()}@example.com"
    ops_email = f"ops-pub-{uuid.uuid4()}@example.com"
    partners_email = f"partners-pub-{uuid.uuid4()}@example.com"
    _cleanup_user(author_email)
    _cleanup_user(ops_email)
    _cleanup_user(partners_email)
    author = _make_user(author_email, UserRole.AUTHOR)
    ops = _make_user(ops_email, UserRole.OPERATIONS)
    partners = _make_user(partners_email, UserRole.PARTNERSHIPS)
    try:
        created = client.post(
            "/api/v1/studio/articles",
            headers=_auth(author),
            json={
                "title": "Ops Can Publish This Draft",
                "excerpt": "Operations publish path.",
                "category": "Education",
                "body": {
                    "version": 1,
                    "blocks": [{"type": "paragraph", "text": "Ready for operations review."}],
                },
            },
        )
        assert created.status_code == 201, created.text
        article_id = created.json()["id"]

        assert client.post(
            f"/api/v1/studio/articles/{article_id}/submit",
            headers=_auth(author),
        ).status_code == 200

        listed = client.get("/api/v1/studio/articles", headers=_auth(ops))
        assert listed.status_code == 200
        assert any(row["id"] == article_id for row in listed.json())

        published = client.post(
            f"/api/v1/studio/articles/{article_id}/publish",
            headers=_auth(ops),
        )
        assert published.status_code == 200, published.text
        assert published.json()["status"] == "published"

        forbidden = client.post(
            f"/api/v1/studio/articles/{article_id}/unpublish",
            headers=_auth(partners),
        )
        assert forbidden.status_code == 403
    finally:
        db = SessionLocal()
        try:
            db.query(Article).filter(Article.slug.like("ops-can-publish%")).delete()
            db.commit()
        finally:
            db.close()
        _cleanup_user(author_email)
        _cleanup_user(ops_email)
        _cleanup_user(partners_email)


def test_rejects_script_and_unknown_embed():
    email = f"author-bad-{uuid.uuid4()}@example.com"
    _cleanup_user(email)
    author = _make_user(email, UserRole.AUTHOR)
    try:
        response = client.post(
            "/api/v1/studio/articles",
            headers=_auth(author),
            json={
                "title": "Unsafe",
                "body": {"version": 1, "blocks": [{"type": "paragraph", "text": "<script>alert(1)</script>"}]},
            },
        )
        assert response.status_code == 400
        iframe = client.post(
            "/api/v1/studio/articles",
            headers=_auth(author),
            json={
                "title": "Unsafe iframe",
                "body": {"version": 1, "blocks": [{"type": "embed", "html": "<iframe src='https://evil'></iframe>"}]},
            },
        )
        assert iframe.status_code == 400
    finally:
        _cleanup_user(email)


def test_guest_can_subscribe_without_signin(monkeypatch):
    monkeypatch.setattr(EmailService, "add_subscriber", lambda self, email: True)
    response = client.post("/api/v1/insights/subscribe", json={"email": "reader@example.com"})
    assert response.status_code == 200
    assert "list" in response.json()["message"].lower()


def test_subscribe_unavailable_when_provider_fails(monkeypatch):
    monkeypatch.setattr(EmailService, "add_subscriber", lambda self, email: False)
    response = client.post("/api/v1/insights/subscribe", json={"email": "reader@example.com"})
    assert response.status_code == 503


def test_subscribe_rejects_invalid_email():
    response = client.post("/api/v1/insights/subscribe", json={"email": "not-an-email"})
    assert response.status_code == 422


def test_first_publish_emails_list_once(monkeypatch):
    calls: list[dict] = []

    def _send(self, **kwargs):
        calls.append(kwargs)
        return True

    monkeypatch.setattr(EmailService, "send_insight_newsletter", _send)
    editor_email = f"editor-nl-{uuid.uuid4()}@example.com"
    _cleanup_user(editor_email)
    editor = _make_user(editor_email, UserRole.EDITOR)
    slug_prefix = f"newsletter-send-{uuid.uuid4().hex[:8]}"
    try:
        created = client.post(
            "/api/v1/studio/articles",
            headers=_auth(editor),
            json={
                "title": slug_prefix.replace("-", " ").title(),
                "excerpt": "A first issue for the list.",
                "category": "Research",
                "body": {"version": 1, "blocks": [{"type": "paragraph", "text": "First issue."}]},
            },
        )
        assert created.status_code == 201, created.text
        article_id = created.json()["id"]
        slug = created.json()["slug"]
        published = client.post(
            f"/api/v1/studio/articles/{article_id}/publish",
            headers=_auth(editor),
        )
        assert published.status_code == 200, published.text
        assert len(calls) == 1
        assert calls[0]["slug"] == slug
        assert calls[0]["title"]
        again = client.post(
            f"/api/v1/studio/articles/{article_id}/publish",
            headers=_auth(editor),
        )
        assert again.status_code == 200
        unpublished = client.post(
            f"/api/v1/studio/articles/{article_id}/unpublish",
            headers=_auth(editor),
        )
        assert unpublished.status_code == 200
        republished = client.post(
            f"/api/v1/studio/articles/{article_id}/publish",
            headers=_auth(editor),
        )
        assert republished.status_code == 200
        assert len(calls) == 1
        db = SessionLocal()
        try:
            article = db.query(Article).filter(Article.id == article_id).one()
            assert article.newsletter_sent_at is not None
        finally:
            db.close()
    finally:
        db = SessionLocal()
        try:
            db.query(Article).filter(Article.slug.like(f"{slug_prefix}%")).delete()
            db.commit()
        finally:
            db.close()
        _cleanup_user(editor_email)


def test_seeded_articles_are_marked_already_sent():
    db = SessionLocal()
    try:
        seed_insights_articles(db)
        db.commit()
        article = (
            db.query(Article)
            .filter(Article.slug == "what-is-on-chain-analysis-beginners-guide")
            .one()
        )
        assert article.status == ArticleStatus.PUBLISHED
        assert article.newsletter_sent_at is not None
    finally:
        db.close()



def test_editor_can_schedule_cancel_and_auto_publish_insight(monkeypatch):
    email = f"scheduled-insight-{uuid.uuid4()}@example.com"
    _cleanup_user(email)
    editor = _make_user(email, UserRole.EDITOR)
    sent: list[dict] = []
    monkeypatch.setattr(EmailService, "send_insight_newsletter", lambda self, **kwargs: sent.append(kwargs) or True)
    article_id = None
    slug = None
    try:
        created = client.post(
            "/api/v1/studio/articles",
            headers=_auth(editor),
            json={
                "title": "Scheduled Insights Publishing Test",
                "excerpt": "Scheduled publication test.",
                "category": "Research",
                "body": {"version": 1, "blocks": [{"type": "paragraph", "text": "Scheduled article content."}]},
            },
        )
        assert created.status_code == 201, created.text
        article_id = created.json()["id"]
        slug = created.json()["slug"]

        scheduled_for = datetime.now(UTC) + timedelta(minutes=5)
        scheduled = client.post(
            f"/api/v1/studio/articles/{article_id}/schedule",
            headers=_auth(editor),
            json={"scheduled_at": scheduled_for.isoformat()},
        )
        assert scheduled.status_code == 200, scheduled.text
        assert scheduled.json()["status"] == "scheduled"
        assert scheduled.json()["scheduled_at"] is not None
        assert client.get(f"/api/v1/insights/{slug}").status_code == 404

        cancelled = client.post(
            f"/api/v1/studio/articles/{article_id}/cancel-schedule",
            headers=_auth(editor),
        )
        assert cancelled.status_code == 200
        assert cancelled.json()["status"] == "draft"
        assert cancelled.json()["scheduled_at"] is None

        scheduled = client.post(
            f"/api/v1/studio/articles/{article_id}/schedule",
            headers=_auth(editor),
            json={"scheduled_at": (datetime.now(UTC) + timedelta(minutes=5)).isoformat()},
        )
        assert scheduled.status_code == 200

        db = SessionLocal()
        try:
            article = db.query(Article).filter(Article.id == article_id).one()
            article.scheduled_at = datetime.now(UTC) - timedelta(seconds=1)
            db.commit()
        finally:
            db.close()

        db = SessionLocal()
        try:
            count = InsightService(db, EmailService(get_settings())).publish_due_scheduled(limit=20)
            assert count == 1
        finally:
            db.close()

        published = client.get(f"/api/v1/insights/{slug}")
        assert published.status_code == 200
        assert len(sent) == 1
        db = SessionLocal()
        try:
            article = db.query(Article).filter(Article.id == article_id).one()
            assert article.status == ArticleStatus.PUBLISHED
            assert article.scheduled_at is None
            assert article.newsletter_sent_at is not None
        finally:
            db.close()
    finally:
        if article_id:
            db = SessionLocal()
            try:
                db.query(Article).filter(Article.id == article_id).delete()
                db.commit()
            finally:
                db.close()
        _cleanup_user(email)


def test_only_publishers_can_schedule_insights():
    author_email = f"scheduled-author-{uuid.uuid4()}@example.com"
    _cleanup_user(author_email)
    author = _make_user(author_email, UserRole.AUTHOR)
    article_id = None
    try:
        created = client.post(
            "/api/v1/studio/articles",
            headers=_auth(author),
            json={"title": "Author Cannot Schedule", "body": {"version": 1, "blocks": [{"type": "paragraph", "text": "Author permission test."}]}},
        )
        assert created.status_code == 201, created.text
        article_id = created.json()["id"]
        response = client.post(
            f"/api/v1/studio/articles/{article_id}/schedule",
            headers=_auth(author),
            json={"scheduled_at": (datetime.now(UTC) + timedelta(hours=1)).isoformat()},
        )
        assert response.status_code == 403
    finally:
        if article_id:
            db = SessionLocal()
            try:
                db.query(Article).filter(Article.id == article_id).delete()
                db.commit()
            finally:
                db.close()
        _cleanup_user(author_email)
