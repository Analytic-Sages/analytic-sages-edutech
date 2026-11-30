"""Seed the AI Automation self-paced programme waitlist.

Revision ID: 039_ai_automation_waitlist
Revises: 039_realtimekit_attendance, 051_sql_excel_nov_dates
Create Date: 2026-11-30
"""

from typing import Sequence, Union
import uuid

import sqlalchemy as sa
from alembic import op

revision: str = "039_ai_automation_waitlist"
down_revision: Union[str, Sequence[str], None] = ("039_realtimekit_attendance", "051_sql_excel_nov_dates")
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    bind = op.get_bind()
    bind.execute(
        sa.text(
            """
            INSERT INTO cohorts (
                id, course_id, name, slug, description, status, price, currency,
                referral_commission_eligible, timezone, capacity, community_links,
                enrollment_settings
            )
            VALUES (
                :id,
                (SELECT id FROM courses WHERE slug = 'ai-automation' LIMIT 1),
                'AI Automation — Self-Paced Programme',
                'ai-automation',
                'Register your interest in the upcoming self-paced AI Automation programme from Analytic Sages.',
                CAST('draft' AS cohort_status),
                0,
                'USD',
                false,
                'UTC',
                NULL,
                '{}'::jsonb,
                '{"waitlist_open": true}'::jsonb
            )
            ON CONFLICT (slug) DO UPDATE SET
                name = EXCLUDED.name,
                description = EXCLUDED.description,
                status = EXCLUDED.status,
                price = EXCLUDED.price,
                currency = EXCLUDED.currency,
                enrollment_settings = COALESCE(cohorts.enrollment_settings, '{}'::jsonb)
                    || '{"waitlist_open": true}'::jsonb,
                course_id = COALESCE(EXCLUDED.course_id, cohorts.course_id)
            """
        ),
        {"id": uuid.uuid4()},
    )


def downgrade() -> None:
    # Preserve any collected expressions of interest; the cohort is harmless
    # without the route and may contain user-submitted waitlist records.
    pass
