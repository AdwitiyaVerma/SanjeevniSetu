"""Tests for authentication, token rotation, consent, export, and deletion."""

import httpx


REGISTER_PAYLOAD = {
    "email": "Asha@Example.com",
    "password": "StrongPassword123",
    "display_name": "Asha",
    "default_cycle_length": 28,
    "health_data_consented": True,
    "ml_training_consented": True,
    "consent_version": "1.0",
}


async def test_register_login_and_profile(client: httpx.AsyncClient) -> None:
    """User can register, log in, and read their normalized profile and consent."""
    reg_res = await client.post("/api/v1/auth/register", json=REGISTER_PAYLOAD)
    assert reg_res.status_code == 201
    tokens = reg_res.json()
    assert tokens["token_type"] == "bearer"
    assert tokens["access_token"]
    assert tokens["refresh_token"]

    # Duplicate email returns 409 Conflict
    dup_res = await client.post("/api/v1/auth/register", json=REGISTER_PAYLOAD)
    assert dup_res.status_code == 409

    # Login with case-insensitive email
    login_res = await client.post(
        "/api/v1/auth/login",
        json={"email": "asha@example.com", "password": "StrongPassword123"},
    )
    assert login_res.status_code == 200
    access_token = login_res.json()["access_token"]

    me_res = await client.get(
        "/api/v1/me",
        headers={"Authorization": f"Bearer {access_token}"},
    )
    assert me_res.status_code == 200
    profile = me_res.json()
    assert profile["email"] == "asha@example.com"
    assert profile["display_name"] == "Asha"
    assert profile["latest_consent"]["health_data_consented"] is True
    assert profile["latest_consent"]["ml_training_consented"] is True


async def test_invalid_login_and_unauthenticated_access(client: httpx.AsyncClient) -> None:
    """Invalid credentials and missing bearer tokens return 401."""
    await client.post("/api/v1/auth/register", json=REGISTER_PAYLOAD)

    bad_login = await client.post(
        "/api/v1/auth/login",
        json={"email": "asha@example.com", "password": "WrongPassword"},
    )
    assert bad_login.status_code == 401

    no_auth = await client.get("/api/v1/me")
    assert no_auth.status_code == 401


async def test_refresh_token_rotation_and_reuse_rejection(client: httpx.AsyncClient) -> None:
    """Refreshing rotates the token pair and revokes the previous refresh token."""
    reg_res = await client.post("/api/v1/auth/register", json=REGISTER_PAYLOAD)
    old_refresh = reg_res.json()["refresh_token"]

    refresh_res = await client.post(
        "/api/v1/auth/refresh",
        json={"refresh_token": old_refresh},
    )
    assert refresh_res.status_code == 200
    new_tokens = refresh_res.json()
    assert new_tokens["refresh_token"] != old_refresh

    # Reusing the rotated token must fail
    reuse_res = await client.post(
        "/api/v1/auth/refresh",
        json={"refresh_token": old_refresh},
    )
    assert reuse_res.status_code == 401


async def test_consent_revocation_export_and_account_deletion(client: httpx.AsyncClient) -> None:
    """Users can revoke consent, export their data, and permanently delete their account."""
    reg_res = await client.post("/api/v1/auth/register", json=REGISTER_PAYLOAD)
    headers = {"Authorization": f"Bearer {reg_res.json()['access_token']}"}

    # Revoke consent
    revoke_res = await client.post(
        "/api/v1/me/consent",
        headers=headers,
        json={
            "health_data_consented": False,
            "ml_training_consented": True,
            "consent_version": "1.1",
        },
    )
    assert revoke_res.status_code == 201
    revoked_consent = revoke_res.json()
    assert revoked_consent["health_data_consented"] is False
    assert revoked_consent["ml_training_consented"] is False
    assert revoked_consent["revoked_at"] is not None

    # Export data contains both consent records
    export_res = await client.get("/api/v1/me/export", headers=headers)
    assert export_res.status_code == 200
    export_data = export_res.json()
    assert len(export_data["consent_history"]) == 2
    assert export_data["profile"]["email"] == "asha@example.com"

    # Delete account permanently
    del_res = await client.delete("/api/v1/me", headers=headers)
    assert del_res.status_code == 204

    # Subsequent profile lookup or login fails
    after_del = await client.get("/api/v1/me", headers=headers)
    assert after_del.status_code == 401

    login_after_del = await client.post(
        "/api/v1/auth/login",
        json={"email": "asha@example.com", "password": "StrongPassword123"},
    )
    assert login_after_del.status_code == 401
