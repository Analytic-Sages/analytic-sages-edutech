#!/usr/bin/env python3
"""Create or refresh the AI Automation self-paced programme waitlist cohort.

Run from backend/ after deploying the backend code:
  python scripts/seed_ai_automation_waitlist.py

The cohort stays in DRAFT so it does not appear in the instructor-led catalogue.
Its explicit waitlist_open flag makes it available through the public waitlist lookup.
"""

from __future__ import annotations

import os
import sys
import uuid

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from sqlalchemy import select

from app.db.session import SessionLocal
from app.models.classroom import Cohort, CohortStatus
from app.models.course import Course

COHORT_SLUG = "ai-automation"
COURSE_SLUG = "ai-automation"


def main() -> None:
    db = SessionLocal()
    try:
        course = db.scalar(select(Course).where(Course.slug == COURSE_SLUG))
        cohort = db.scalar(select(Cohort).where(Cohort.slug == COHORT_SLUG))

        if cohort is None:
            cohort = Cohort(
                id=uuid.uuid4(),
                course_id=course.id if course else None,
                name="AI Automation — Self-Paced Programme",
                slug=COHORT_SLUG,
                description=(
                    "Register your interest in the upcoming self-paced AI Automation "
                    "programme from Analytic Sages."
                ),
                status=CohortStatus.DRAFT,
                price=0,
                currency="USD",
                enrollment_settings={"waitlist_open": True},
            )
            db.add(cohort)
            print(f"Created AI Automation waitlist cohort: {COHORT_SLUG}")
        else:
            cohort.name = "AI Automation — Self-Paced Programme"
            cohort.description = (
                "Register your interest in the upcoming self-paced AI Automation "
                "programme from Analytic Sages."
            )
            cohort.status = CohortStatus.DRAFT
            cohort.price = 0
            cohort.currency = "USD"
            cohort.enrollment_settings = {
                **(cohort.enrollment_settings or {}),
                "waitlist_open": True,
            }
            if course:
                cohort.course_id = course.id
            print(f"Updated AI Automation waitlist cohort: {COHORT_SLUG}")

        db.commit()
        print("Done. The AI Automation waitlist is open.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
