"""Request and response schemas for authentication, consent, and profile endpoints."""

import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class RegisterRequest(BaseModel):
    """Payload for registering a new user account."""

    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    display_name: str = Field(min_length=1, max_length=120)
    default_cycle_length: int = Field(default=28, ge=18, le=60)
    health_data_consented: bool = True
    ml_training_consented: bool = False
    consent_version: str = Field(default="1.0", min_length=1, max_length=32)


class LoginRequest(BaseModel):
    """Payload for email/password login."""

    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class RefreshRequest(BaseModel):
    """Payload for exchanging a refresh token."""

    refresh_token: str = Field(min_length=1)


class TokenResponse(BaseModel):
    """JWT access and refresh token pair."""

    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int


class ConsentUpdateRequest(BaseModel):
    """Payload to grant or revoke health-data and ML consent."""

    health_data_consented: bool
    ml_training_consented: bool = False
    consent_version: str = Field(default="1.0", min_length=1, max_length=32)


class ConsentResponse(BaseModel):
    """Serialized consent record."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    consent_version: str
    health_data_consented: bool
    ml_training_consented: bool
    consented_at: datetime
    revoked_at: datetime | None


class UserProfileResponse(BaseModel):
    """Authenticated user's profile and active consent status."""

    id: uuid.UUID
    email: EmailStr
    display_name: str
    default_cycle_length: int
    created_at: datetime
    latest_consent: ConsentResponse | None


class UserExportResponse(BaseModel):
    """Portable JSON export of all user data."""

    exported_at: datetime
    profile: UserProfileResponse
    consent_history: list[ConsentResponse]
