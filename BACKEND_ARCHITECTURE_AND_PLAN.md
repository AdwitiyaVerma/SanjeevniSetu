# Sanjeevni Setu — Backend Architecture & Implementation Plan

> **Status:** Proposed Plan (for review before implementation)  
> **Target App:** Sanjeevni Setu (React Native `0.88.1` / TypeScript mobile prototype)

---

## 1. Context & Goals

Based on the current mobile prototype in `App.tsx`, **Sanjeevni Setu** is a Menstrual Health & Stress Wellness Companion that currently stores demo data in local React state. The backend needs to replace hardcoded placeholders with persistent, privacy-aware APIs and ML-powered insights for:

1. **User Accounts & Explicit Health Consent** — Secure authentication and recorded consent for storing sensitive menstrual and physiological data.
2. **Menstrual Cycle & Symptom Tracking** — Logging period starts/ends, computing current cycle day dynamically (replacing the hardcoded `Day 12`), tracking symptoms (cramps, headaches, fatigue, flow), and predicting upcoming cycles.
3. **Daily Stress Check-ins** — Persisting optional `0–10` perceived stress ratings.
4. **Daily Wellness / Health Connect Sync** — Ingesting sleep duration, step counts, heart rate, and HRV from Health Connect (Android) / HealthKit (iOS) or manual fallback entries.
5. **Random Forest Stress Estimation** — Replacing the hardcoded `5.8/10` demo prediction with a real `scikit-learn` **Random Forest Regressor** trained on sleep, activity, heart rate, HRV, and cycle context.
6. **Stress–Cycle Wellness Insights** — Computing interpretable trends across menstrual phases, sleep, activity, and stress once sufficient consented records exist (paired with non-medical wellness disclaimers).

---

## 2. Recommended Tech Stack

| Layer | Recommended Choice | Why It Fits Sanjeevni Setu |
| :--- | :--- | :--- |
| **API Framework** | **Python 3.12 + FastAPI** | Native integration with `scikit-learn` / `pandas` / `numpy` for the planned Random Forest Regressor; async performance, automatic OpenAPI docs, and strict Pydantic validation. |
| **Database** | **SQLite** (PostgreSQL-ready via SQLAlchemy) | Zero-install local database file (`sanjeevni_setu.db`) ideal for a college minor project; easily switchable to PostgreSQL via `DATABASE_URL`. |
| **ORM & Migrations** | **SQLAlchemy 2.0 (async) + Alembic** | Type-safe models and versioned schema migrations. |
| **ML Pipeline** | **scikit-learn (`RandomForestRegressor`) + joblib** | Matches the app's stated ML design; lightweight model serialization and reproducible training scripts. |
| **Auth & Security** | **JWT (Access + Refresh) + Argon2/bcrypt** | Stateless mobile auth with revocable refresh tokens and strong password hashing. |
| **Local Runtime** | **Python `venv` + Uvicorn** | Lightweight local execution without Docker or external database servers. |

> **Alternative Stack Option:** If you strongly prefer **Node.js (Express/NestJS + Prisma)** for the main REST API, the Random Forest model would run in a small companion **Python FastAPI ML microservice**. A unified FastAPI backend is recommended first to keep deployment and development simple for a student project.

---

## 3. System Architecture

### 3.1 High-Level Component Diagram

```mermaid
flowchart LR
    RN["React Native App (SanjeevniSetu)"] -->|HTTPS + JWT| API["FastAPI Backend"]
    HC["Android Health Connect / Apple HealthKit"] -->|Device Sync| RN

    subgraph Backend["Backend Services (FastAPI)"]
        AUTH["Auth & Consent Module"]
        CYCLE["Cycle & Symptom Service"]
        WELL["Stress & Wellness Sync Service"]
        INSIGHT["Insights & Correlation Engine"]
        ML["Random Forest Inference Service"]
    end

    API --> AUTH
    API --> CYCLE
    API --> WELL
    API --> INSIGHT
    WELL --> ML
    INSIGHT --> ML

    AUTH --> DB[("SQLite (or PostgreSQL)")]
    CYCLE --> DB
    WELL --> DB
    INSIGHT --> DB
    ML --> MODEL["Trained RF Artifact (.joblib)"]
```

### 3.2 Proposed Repository Layout

The Git repository (`origin` → `https://github.com/AdwitiyaVerma/SanjeevniSetu`, branch `main`) is rooted at `SanjeevniSetu\SanjeevniSetu\` (the inner folder containing `.git`, `App.tsx`, and `package.json`). Therefore, **`backend/` must live inside this Git root** so all backend code, migrations, and docs are tracked and pushed to the repository:

```text
SanjeevniSetu/                        # Outer workspace folder
└── SanjeevniSetu/                    # Git root (origin: AdwitiyaVerma/SanjeevniSetu)
    ├── .git/
    ├── .gitignore                    # (To update) Add Python, .venv, .env, pytest ignores
    ├── App.tsx                       # Existing React Native mobile app
    ├── package.json
    ├── src/
    │   ├── screens/
    │   └── services/                 # (To add) Typed API client & auth storage
    ├── BACKEND_ARCHITECTURE_AND_PLAN.md
    └── backend/                      # (To create inside Git root) FastAPI + ML backend
        ├── app/
        │   ├── main.py               # FastAPI entrypoint, CORS, middleware, healthcheck
        │   ├── core/
        │   │   ├── config.py         # Environment settings (Pydantic Settings)
        │   │   ├── security.py       # JWT creation/verification, password hashing
        │   │   └── database.py       # Async SQLAlchemy engine & session dependency
        │   ├── models/               # SQLAlchemy ORM models
        │   ├── schemas/              # Pydantic request/response schemas
        │   ├── routers/              # v1 API route handlers
        │   │   ├── auth.py
        │   │   ├── cycles.py
        │   │   ├── stress.py
        │   │   ├── wellness.py
        │   │   └── insights.py
        │   ├── services/             # Business logic (cycle math, predictions, insights)
        │   └── ml/
        │       ├── features.py       # Feature engineering (rolling baselines, cycle phase)
        │       ├── predictor.py      # Model loader & stress inference
        │       ├── train.py          # Offline training & evaluation script
        │       └── artifacts/        # Versioned .joblib model files + metadata.json
        ├── alembic/                  # Database migrations
        ├── tests/                    # Pytest unit & API integration tests
        ├── .env.example              # Safe template of env vars (never commit real .env)
        ├── requirements.txt          # Python dependencies for venv
        └── pyproject.toml
```

---

## 4. Database Schema Design

All health tables are scoped by `user_id` with cascading deletes so users can fully erase their data.

```mermaid
erDiagram
    USERS ||--o{ CONSENT_RECORDS : gives
    USERS ||--o{ REFRESH_TOKENS : owns
    USERS ||--o{ MENSTRUAL_CYCLES : logs
    USERS ||--o{ DAILY_SYMPTOMS : records
    USERS ||--o{ STRESS_CHECKINS : submits
    USERS ||--o{ DAILY_WELLNESS_METRICS : syncs
    USERS ||--o{ STRESS_PREDICTIONS : receives

    USERS {
        uuid id PK
        string email UK
        string password_hash
        string display_name
        int default_cycle_length
        timestamp created_at
    }

    CONSENT_RECORDS {
        uuid id PK
        uuid user_id FK
        string consent_version
        boolean health_data_consented
        boolean ml_training_consented
        timestamp consented_at
        timestamp revoked_at
    }

    MENSTRUAL_CYCLES {
        uuid id PK
        uuid user_id FK
        date start_date
        date end_date
        int period_length_days
        int computed_cycle_length
        text notes
        timestamp created_at
    }

    DAILY_SYMPTOMS {
        uuid id PK
        uuid user_id FK
        date log_date
        string flow_level
        jsonb symptoms
        text notes
        timestamp updated_at
    }

    STRESS_CHECKINS {
        uuid id PK
        uuid user_id FK
        date check_in_date
        int perceived_stress
        jsonb triggers
        text notes
        timestamp created_at
    }

    DAILY_WELLNESS_METRICS {
        uuid id PK
        uuid user_id FK
        date metric_date
        float sleep_hours
        int steps
        float resting_hr_bpm
        float avg_hr_bpm
        float hrv_ms
        string data_source
        timestamp synced_at
    }

    STRESS_PREDICTIONS {
        uuid id PK
        uuid user_id FK
        date prediction_date
        float predicted_stress
        string model_version
        jsonb feature_snapshot
        timestamp created_at
    }
```

### Key Schema Rules
- **Unique daily constraints:** Enforce `(user_id, log_date)` on `daily_symptoms`, `(user_id, metric_date)` on `daily_wellness_metrics`, and `(user_id, check_in_date)` (or allow multiple timestamped check-ins per day with latest-of-day aggregation).
- **Cycle day calculation:** Instead of storing a mutable `cycleDay` integer, compute `cycle_day = (today - latest_cycle.start_date).days + 1` on the server.
- **Data minimization:** Avoid storing raw GPS/location or unneeded device identifiers.

---

## 5. REST API Contract (`/api/v1`)

### 5.1 Auth, Profile & Consent
- `POST /api/v1/auth/register` — Register user with initial consent acknowledgement.
- `POST /api/v1/auth/login` — Issue short-lived JWT access token + refresh token.
- `POST /api/v1/auth/refresh` — Rotate refresh token.
- `GET /api/v1/me` — Get profile, consent status, and baseline preferences (`default_cycle_length`).
- `POST /api/v1/me/consent` — Grant or revoke health-data / ML consent.
- `GET /api/v1/me/export` — Export all user health records as JSON (GDPR-style portability).
- `DELETE /api/v1/me` — Permanently delete user account and all health records.

### 5.2 Menstrual Cycle & Symptoms (`cycle` screen)
- `GET /api/v1/cycles/summary` — Returns current `cycle_day`, `current_phase` (`menstrual`, `follicular`, `ovulation`, `luteal`), `average_cycle_length` (defaults to `28` until $\ge 2$ cycles exist), and `next_predicted_start` (or `null` with reason `"insufficient_data"`).
- `GET /api/v1/cycles?from=YYYY-MM-DD&to=YYYY-MM-DD` — List logged cycles and marked calendar dates for `react-native-calendars`.
- `POST /api/v1/cycles/period-start` — Log the start date of a period (`start_date`, optional `notes`).
- `PATCH /api/v1/cycles/{cycle_id}` — Set `end_date` or update period notes.
- `PUT /api/v1/symptoms/{date}` — Upsert symptoms for a date (`flow_level`, `cramps`, `headache`, `fatigue`, etc.).

### 5.3 Stress Check-ins & ML Stress Prediction (`stress` screen)
- `POST /api/v1/stress/check-ins` — Submit optional perceived stress (`0–10`, `check_in_date`, optional `triggers`/`notes`).
- `GET /api/v1/stress/check-ins?from=...&to=...` — Retrieve stress history.
- `GET /api/v1/stress/estimate?date=YYYY-MM-DD` — Run or fetch the **Random Forest** stress estimate (`0.0–10.0`). Returns `status: "ready"` with `predicted_stress` and `model_version`, or `status: "insufficient_data"` listing missing physiological inputs (e.g., sleep/HRV not synced yet).

### 5.4 Daily Wellness & Health Connect Sync (`home` screen)
- `POST /api/v1/wellness/sync` — Batch upsert daily metrics (`sleep_hours`, `steps`, `resting_hr_bpm`, `avg_hr_bpm`, `hrv_ms`, `data_source`) from Health Connect / HealthKit.
- `GET /api/v1/wellness/dashboard` — Aggregated payload for the Home screen (today's cycle summary, latest reported stress, latest ML stress estimate, latest sleep & steps, and data-connection status).

### 5.5 Wellness Insights (`insights` screen)
- `GET /api/v1/insights` — Returns:
  - Readiness status (`has_sufficient_data`, `days_logged`, minimum threshold e.g. `14` days).
  - Phase-by-phase stress averages (e.g., luteal vs. follicular perceived stress).
  - Lifestyle correlations (sleep hours vs. next-day stress, steps vs. stress).
  - Top recurring symptoms by cycle phase.
  - Non-medical disclaimer flag & general wellness tips.

---

## 6. Machine Learning Design (Random Forest Regressor)

### 6.1 Feature Set
Aligned with `App.tsx` ("sleep, activity, heart-rate and HRV measurements"):
- `sleep_hours` and 7-day rolling sleep delta (`sleep_hours - avg_7d_sleep`)
- `steps` and 7-day rolling activity delta
- `resting_hr_bpm` and `avg_hr_bpm`
- `hrv_ms` (RMSSD / SDNN normalized against the user's rolling baseline)
- `cycle_day` and encoded `cycle_phase` (captures hormonal phase effects on HRV & stress)

### 6.2 Handling Cold-Start & Missing Sensors
1. **Baseline Model First:** Train an initial `RandomForestRegressor` offline using public wearable stress/wellness datasets (e.g., WESAD / SWELL-style feature distributions mapped to a `0–10` scale, or carefully documented synthetic training data for prototype validation) so inference works as soon as a user syncs Health Connect metrics.
2. **Graceful Degradation:** If HRV or heart rate is unavailable (e.g., user only has phone step counts + sleep), either route to a reduced-feature fallback model or return `insufficient_data` transparently—never silently fabricate numbers like `5.8/10`.
3. **Evaluation Metrics:** Track **MAE**, **RMSE**, and **$R^2$** via k-fold / time-series split cross-validation in `app/ml/train.py`, storing metrics alongside the `.joblib` artifact in `metadata.json`.

---

## 7. Security & Privacy Considerations

Because menstrual and physiological health data are highly sensitive:
- **Transport:** Enforce HTTPS/TLS in all non-local environments.
- **Consent Gate:** Reject health-record writes (`/cycles`, `/symptoms`, `/wellness/sync`, `/stress`) with `403` if `health_data_consented` is false/revoked.
- **Authorization:** Every query filters strictly by `current_user.id` derived from the verified JWT.
- **Logging Hygiene:** Never log request bodies or raw health values (`symptoms`, `perceived_stress`, `hrv_ms`) in application logs.
- **CORS & Rate Limiting:** Restrict CORS origins and apply rate limiting on `/auth/*` endpoints.

---

## 8. Phased Implementation Plan

### Phase 0 — Decisions, Git Hygiene & Project Skeleton
- Confirm lightweight stack (**FastAPI + SQLite + Python `venv`**, no Docker needed for local development).
- Update `.gitignore` at the Git root to exclude `.venv/`, `__pycache__/`, `*.pyc`, `.pytest_cache/`, local `.db` files, and `.env` so secrets and virtual environments are never pushed to `https://github.com/AdwitiyaVerma/SanjeevniSetu`.
- Initialize `backend/` inside the Git root with `requirements.txt`, `pyproject.toml`, `.env.example`, FastAPI app, Pydantic settings, SQLite async DB setup, and Pytest setup.
- **Exit Criteria:** `GET /health` returns `200 OK` with live DB connectivity check, and `git status` shows only clean, trackable files.

### Phase 1 — Database, Auth & Consent
- Create SQLAlchemy models and initial Alembic migration.
- Implement `/auth/register`, `/auth/login`, `/auth/refresh`, `/me`, `/me/consent`, `/me/export`, and `/me`.
- **Exit Criteria:** Automated Pytest suite verifies auth flow, token expiry/refresh, consent gating, and data deletion.

### Phase 2 — Menstrual Cycle & Symptom Tracking
- Implement cycle CRUD (`/cycles/period-start`, `/cycles`, `/cycles/{id}`), symptom upsert (`/symptoms/{date}`), and `/cycles/summary`.
- Implement cycle-day calculation, rolling average cycle length, phase estimation, and next-period prediction (returning `insufficient_data` cleanly when `< 2` completed cycles exist).
- **Exit Criteria:** Calendar date marking and cycle progression verified via API tests across edge cases (first period, irregular cycles, >28 day cycles).

### Phase 3 — Stress Check-ins & Daily Wellness Sync
- Implement `/stress/check-ins` (`0–10` validation) and `/wellness/sync` (idempotent daily upsert for sleep, steps, HR, HRV).
- Implement `/wellness/dashboard` combining Home screen metrics in one round-trip.
- **Exit Criteria:** Syncing duplicate dates updates cleanly without creating duplicate rows; dashboard returns accurate state.

### Phase 4 — Random Forest Stress Model & Inference
- Build `app/ml/train.py` and `app/ml/features.py` to train, evaluate, and export a baseline `RandomForestRegressor` `.joblib` artifact.
- Build `app/ml/predictor.py` and `/stress/estimate`, persisting predictions in `stress_predictions`.
- **Exit Criteria:** Model training produces reproducible MAE/RMSE metrics; `/stress/estimate` returns real predictions when features are present and clear `insufficient_data` responses when missing.

### Phase 5 — Insights & Stress–Cycle Correlation Engine
- Implement `/insights` service: check minimum consented data threshold (e.g., $\ge 14$ days), compute phase-wise stress averages, sleep/steps correlations, and top symptoms per phase.
- **Exit Criteria:** Unit tests verify correlation outputs with multi-cycle fixture datasets and safe fallback messages for new users.

### Phase 6 — React Native Frontend Integration
- Refactor `SanjeevniSetu/` to connect `App.tsx` (and modularize screens under `src/screens/`) to the backend via `src/services/api.ts`:
  - Add Login / Register / Consent flow after the Welcome screen.
  - Connect Home, Cycle Calendar, Stress Check-in, and Insights screens to live `/api/v1/*` endpoints with loading & offline error handling.
  - Replace hardcoded `Day 12`, `5.8/10`, `7.2 hrs`, and `6,420` placeholders with API responses (and prepare Health Connect bridge hooks).
- **Exit Criteria:** End-to-end flow works on Android/iOS emulator against local backend (`Register -> Consent -> Log Period -> Sync Wellness -> Estimate Stress -> View Insights`).

### Git & Push Workflow
- All backend and frontend changes stay inside the Git root (`SanjeevniSetu\SanjeevniSetu\`) and are verified with tests/lint before committing and pushing to `origin/main` (`https://github.com/AdwitiyaVerma/SanjeevniSetu`).

---

## 9. Open Decisions Before Starting Implementation

1. **Backend Runtime:** Do you want to proceed with the **Unified Python FastAPI** backend (recommended for seamless `scikit-learn` Random Forest integration), or do you prefer **Node.js/Express + a separate Python ML service**?
2. **ML Training Data:** For the initial Random Forest Regressor, should we train the baseline model on a public physiological stress dataset (e.g., WESAD-derived features) or start with a structured synthetic dataset until real consented user logs are collected?
3. **Target Deployment:** Will this run locally (Docker Compose + Android emulator) for your project demo, or do you also plan to deploy it to a cloud host (e.g., Render, Railway, or AWS)?
