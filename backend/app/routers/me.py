"""Authenticated user profile, consent, export, and deletion endpoints."""

from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Response, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.security import get_current_user, get_latest_consent
from app.models.user import ConsentRecord, User
from app.schemas.auth import (
    ConsentResponse,
    ConsentUpdateRequest,
    UserExportResponse,
    UserProfileResponse,
)

router = APIRouter(prefix="/me", tags=["profile"])


@router.get("", response_model=UserProfileResponse)
async def get_profile(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> UserProfileResponse:
    """Return the authenticated user's profile and latest consent state."""
    latest = await get_latest_consent(db, current_user.id)
    return UserProfileResponse(
        id=current_user.id,
        email=current_user.email,
        display_name=current_user.display_name,
        default_cycle_length=current_user.default_cycle_length,
        created_at=current_user.created_at,
        latest_consent=ConsentResponse.model_validate(latest) if latest else None,
    )


@router.post("/consent", response_model=ConsentResponse, status_code=status.HTTP_201_CREATED)
async def update_consent(
    payload: ConsentUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ConsentResponse:
    """Record a new consent grant or revocation for the authenticated user."""
    now = datetime.now(timezone.utc)
    record = ConsentRecord(
        user_id=current_user.id,
        consent_version=payload.consent_version,
        health_data_consented=payload.health_data_consented,
        ml_training_consented=payload.ml_training_consented and payload.health_data_consented,
        consented_at=now,
        revoked_at=None if payload.health_data_consented else now,
    )
    db.add(record)
    await db.commit()
    await db.refresh(record)
    return ConsentResponse.model_validate(record)


@router.get("/export", response_model=UserExportResponse)
async def export_user_data(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> UserExportResponse:
    """Export the authenticated user's stored account and consent history."""
    result = await db.execute(
        select(ConsentRecord)
        .where(ConsentRecord.user_id == current_user.id)
        .order_by(ConsentRecord.consented_at.desc())
    )
    consents = result.scalars().all()
    latest = consents[0] if consents else None

    profile = UserProfileResponse(
        id=current_user.id,
        email=current_user.email,
        display_name=current_user.display_name,
        default_cycle_length=current_user.default_cycle_length,
        created_at=current_user.created_at,
        latest_consent=ConsentResponse.model_validate(latest) if latest else None,
    )
    return UserExportResponse(
        exported_at=datetime.now(timezone.utc),
        profile=profile,
        consent_history=[ConsentResponse.model_validate(item) for item in consents],
    )


@router.delete("", status_code=status.HTTP_204_NO_CONTENT)
async def delete_account(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> Response:
    """Permanently delete the authenticated user and all cascaded records."""
    await db.delete(current_user)
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
