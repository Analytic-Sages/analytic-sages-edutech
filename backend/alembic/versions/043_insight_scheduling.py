"""Add scheduled publishing to Insights articles.

Revision ID: 043_insight_scheduling
Revises: 041_realtimekit_closed_at
Create Date: 2026-11-30
"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "043_insight_scheduling"
down_revision: Union[str, None] = "041_realtimekit_closed_at"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("ALTER TYPE article_status ADD VALUE IF NOT EXISTS 'scheduled'")
    op.add_column("articles", sa.Column("scheduled_at", sa.DateTime(timezone=True), nullable=True))
    op.create_index("ix_articles_scheduled_at", "articles", ["scheduled_at"])


def downgrade() -> None:
    op.drop_index("ix_articles_scheduled_at", table_name="articles")
    op.drop_column("articles", "scheduled_at")
    # PostgreSQL enum values are intentionally retained on downgrade.
