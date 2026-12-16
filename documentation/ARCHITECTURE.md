# System Architecture & Folder Structure: PARAKH AI

**Stack:** React + Tailwind CSS + Plotly.js | FastAPI + Pydantic + SQLAlchemy + Alembic | PostgreSQL (`JSONB`) | Pandas, NumPy, SciPy, Scikit-learn, XGBoost, LightGBM, SHAP | ReportLab | LLM API

---

## 1. High-Level Architecture

PARAKH AI separates **presentation (React)**, **API orchestration (FastAPI)**, **deterministic Data/ML engines (`services/`)**, and **persistence (PostgreSQL + file storage)** so every statistical metric, ML model, and LLM explanation remains modular, testable, and leak-free.

```mermaid
flowchart LR
    UI["React + Tailwind + Plotly.js"] -->|REST + JWT| API["FastAPI Routers & Pydantic"]
    API --> DB[("PostgreSQL / SQLAlchemy")]
    API --> Store["Local Storage (Raw/Cleaned Datasets, Models, PDFs)"]

    subgraph Engines["Backend Python Services Layer"]
        DIE["Data Intelligence Engine\n(Cleaning, EDA, SciPy Tests, Charts)"]
        MLE["Machine Learning Engine\n(sklearn Pipeline, CV, XGBoost/LGBM, SHAP, IsolationForest)"]
        AIE["AI Assistant & Reporting Engine\n(Grounded Query Runner, LLM API, ReportLab)"]
    end

    API --> DIE
    API --> MLE
    API --> AIE
    AIE -->|Deterministic Facts & Stats| DIE
    AIE -->|Model Metrics & SHAP| MLE
```

---

## 2. Three Core Backend Engines

### A. Data Intelligence Engine
- **Ingestion (`upload` + `dataset_loader.py`):** Validates `.csv`/`.xlsx`/`.xls`, detects encoding, computes column schema & summary metadata, and stores raw files untouched.
- **Cleaning (`data_cleaning.py`):** Scans for missing values, duplicate rows, numeric-in-string formatting (e.g., `"85%"`), constant columns, and IQR/Z-score outliers. Returns a **Before vs. After** diff plan and writes a separate cleaned file only after user confirmation.
- **EDA (`eda.py`):** Computes descriptive stats, skewness, category frequencies, Pearson/Spearman correlations, and SciPy p-values for statistical significance.
- **Visualization (`visualization.py`):** Auto-recommends chart specs based on column types and supports custom Plotly payloads (Bar, Pie, Line, Histogram, Scatter, Heatmap, Box).

### B. Machine Learning & XAI Engine
- **Suitability Check & Task Detection (`automl.py`):** Verifies target non-null count, cardinality, and class balance; routes to **Classification** or **Regression**.
- **Leak-Free Pipelines:** Uses `sklearn.compose.ColumnTransformer` (imputation, scaling, one-hot/ordinal encoding) inside `sklearn.pipeline.Pipeline`, evaluated with stratified/k-fold cross-validation plus a holdout test split.
- **Model Zoo:**
  - *Classification:* Logistic Regression, Decision Tree, Random Forest, KNN, XGBoost, LightGBM
  - *Regression:* Linear Regression, Decision Tree, Random Forest, KNN, XGBoost, LightGBM
- **Experiment Tracking:** Logs every run's CV scores, holdout metrics, hyperparameters, and serialized `.joblib` pipeline into `ml_runs`.
- **Explainable AI (`explainability.py`):** Computes global feature importance and per-record SHAP values (`TreeExplainer` / `LinearExplainer` / `KernelExplainer`), powering both XAI charts and the **What-If Simulator**.
- **Anomaly Detection (`anomaly.py`):** Runs `IsolationForest` + Z-score/IQR feature attribution to flag unusual rows and explain which columns triggered the flag.

### C. AI Assistant & Reporting Engine
- **Grounded Insights (`insights.py`):** Extracts deterministic statistical findings (significant correlations, subgroup gaps, skew, top drivers) and sends *only verified structured facts* to the LLM API for human-readable summaries.
- **AI Data Assistant (`assistant.py`):**
  1. Reads dataset schema, EDA cache, and ML run context.
  2. Maps user questions to safe, deterministic Pandas operations (e.g., aggregations, top-$k$, filtering, missingness) — **never** executing raw `eval()`/`exec()` on untrusted text.
  3. Formats the computed output with the LLM API and persists messages in `chat_messages`.
- **PDF Report Generator (`report_generator.py`):** Renders Plotly charts to PNG via Kaleido and compiles a multi-section executive PDF via ReportLab.

---

## 3. Database Schema (PostgreSQL + SQLAlchemy + Alembic)

All flexible analytical metadata (`schema_json`, `eda_json`, `metrics_json`, `cv_scores_json`, `shap_summary_json`, etc.) is stored in native PostgreSQL **`JSONB`** columns for indexing and SQL querying, with schema changes tracked via **Alembic** migrations.

```mermaid
erDiagram
    USERS ||--o{ DATASETS : owns
    USERS ||--o{ CHAT_MESSAGES : sends
    USERS ||--o{ REPORTS : generates
    DATASETS ||--o{ CLEANING_LOGS : has
    DATASETS ||--o{ ANALYSIS_SNAPSHOTS : has
    DATASETS ||--o{ ML_RUNS : trains
    DATASETS ||--o{ CHAT_MESSAGES : context_for
    DATASETS ||--o{ REPORTS : summarized_in

    USERS {
        int id PK
        string name
        string email UK
        string password_hash
        datetime created_at
    }
    DATASETS {
        int id PK
        int user_id FK
        string name
        string original_filename
        string raw_file_path
        string cleaned_file_path
        int file_size
        int row_count
        int col_count
        json schema_json
        string status
        datetime created_at
    }
    CLEANING_LOGS {
        int id PK
        int dataset_id FK
        json issues_detected_json
        json actions_applied_json
        json before_stats_json
        json after_stats_json
        datetime created_at
    }
    ANALYSIS_SNAPSHOTS {
        int id PK
        int dataset_id FK
        json eda_json
        json insights_json
        json anomalies_json
        datetime created_at
    }
    ML_RUNS {
        int id PK
        int dataset_id FK
        string target_column
        string task_type
        string best_model
        json cv_scores_json
        json metrics_json
        json hyperparams_json
        string model_path
        json shap_summary_json
        datetime created_at
    }
    CHAT_MESSAGES {
        int id PK
        int dataset_id FK
        int user_id FK
        string role
        text content
        json computed_context_json
        datetime created_at
    }
    REPORTS {
        int id PK
        int dataset_id FK
        int user_id FK
        string title
        string file_path
        datetime created_at
    }
```

---

## 4. REST API Surface (`/api/v1`)

| Module | Endpoint Prefix | Key Endpoints |
| :--- | :--- | :--- |
| **Auth** | `/api/v1/auth` | `POST /register`, `POST /login`, `GET /me` |
| **Datasets** | `/api/v1/datasets` | `POST /upload`, `GET /`, `GET /{id}`, `GET /{id}/preview`, `PATCH /{id}`, `DELETE /{id}` |
| **Cleaning** | `/api/v1/cleaning` | `GET /{dataset_id}/inspect`, `POST /{dataset_id}/apply` |
| **EDA & Viz** | `/api/v1/analysis` | `GET /{dataset_id}/eda`, `POST /{dataset_id}/chart`, `GET /{dataset_id}/insights`, `GET /{dataset_id}/anomalies` |
| **AutoML & XAI** | `/api/v1/ml` | `POST /{dataset_id}/validate-target`, `POST /{dataset_id}/train`, `GET /{dataset_id}/runs`, `POST /runs/{run_id}/predict`, `POST /runs/{run_id}/explain`, `POST /runs/{run_id}/what-if` |
| **Assistant** | `/api/v1/assistant` | `GET /{dataset_id}/history`, `POST /{dataset_id}/ask` |
| **Reports** | `/api/v1/reports` | `POST /{dataset_id}/generate`, `GET /`, `GET /{report_id}/download` |

---

## 5. Project Folder Structure

```text
parakhai/
├── docker-compose.yml                  # React + FastAPI + PostgreSQL local/demo stack
├── README.md
├── documentation/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── MODULES.md
│   └── ROADMAP.md
├── sample_datasets/                    # Test CSV/Excel datasets (Student, Sales, Housing, Healthcare)
├── storage/                            # Git-ignored runtime artifacts
│   ├── datasets/                       # raw/ and cleaned/ files per user
│   ├── models/                         # Saved .joblib sklearn pipelines
│   └── reports/                        # Generated PDF reports
├── backend/
│   ├── requirements.txt
│   ├── .env.example
│   ├── alembic.ini
│   ├── alembic/                        # Database schema migrations
│   │   ├── env.py
│   │   └── versions/
│   ├── app/
│   │   ├── main.py                     # FastAPI app, CORS, router registration
│   │   ├── core/
│   │   │   ├── config.py               # Settings (DB URL, JWT secret, LLM key, upload limits)
│   │   │   └── security.py             # Password hashing & JWT auth dependencies
│   │   ├── db/
│   │   │   ├── session.py              # SQLAlchemy engine & SessionLocal
│   │   │   └── models.py               # ORM models (User, Dataset, CleaningLog, MLRun, etc.)
│   │   ├── schemas/                    # Pydantic request/response contracts
│   │   ├── routers/                    # FastAPI route handlers (auth, datasets, cleaning, analysis, ml, assistant, reports)
│   │   └── services/                   # Pure Python Data Science & AI logic (HTTP-agnostic)
│   │       ├── dataset_loader.py
│   │       ├── data_cleaning.py
│   │       ├── eda.py
│   │       ├── visualization.py
│   │       ├── insights.py
│   │       ├── automl.py
│   │       ├── explainability.py
│   │       ├── anomaly.py
│   │       ├── assistant.py
│   │       └── report_generator.py
│   └── tests/                          # pytest suites for cleaning, EDA, leak-free ML, and API auth
└── frontend/
    ├── package.json
    ├── index.html
    └── src/
        ├── App.jsx
        ├── services/api.js             # Axios/Fetch client with JWT interceptor
        ├── context/AuthContext.jsx
        ├── layouts/DashboardLayout.jsx # Dark SaaS sidebar + topbar
        ├── components/                 # Reusable cards, DataTable, PlotlyChart, FileDropzone
        └── pages/
            ├── Landing.jsx
            ├── Login.jsx
            ├── Register.jsx
            ├── Overview.jsx
            ├── UploadDataset.jsx
            ├── MyDatasets.jsx
            ├── DataCleaning.jsx
            ├── EdaDashboard.jsx
            ├── VisualizationStudio.jsx
            ├── AiInsights.jsx
            ├── AutoMlStudio.jsx
            ├── ExplainableAi.jsx
            ├── AnomalyDetection.jsx
            ├── AiAssistant.jsx
            ├── Reports.jsx
            └── History.jsx
```
