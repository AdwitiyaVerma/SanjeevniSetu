"""Smoke tests for the FastAPI application skeleton."""

import httpx
from httpx import ASGITransport

from app.main import app


async def test_health_endpoint_returns_ok() -> None:
    """GET /health should return 200 OK and confirm database connectivity."""
    transport = ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/health")

    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["database"] == "connected"
