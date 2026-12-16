# Product Requirements Document (PRD): PARAKH AI

**Project Title:** PARAKH AI — Automated Data Intelligence and Predictive Analytics Platform  
**Document Status:** Draft v1.0  
**Target Release:** 12-Week Phased Build (P1 → P2 → P3)

---

## 1. Executive Summary & Vision
PARAKH AI is a web-based, general-purpose AI data analyst designed to automate the end-to-end data analysis lifecycle. Users upload raw tabular datasets (`.csv`, `.xlsx`, `.xls`) from any domain—education, sales, healthcare, finance, HR, or real estate—and receive guided data cleaning, statistical exploratory analysis, interactive visualizations, automated machine learning (AutoML) predictions, SHAP-based explainability, anomaly detection, natural-language Q&A, and downloadable PDF reports from a single unified platform.

---

## 2. Problem Statement & Target Users

### Problem
Analyzing raw spreadsheets requires technical fluency in Excel formulas, Python/Pandas, statistics, visualization libraries, and machine learning. Non-technical users spend hours manually fixing missing values, removing duplicates, building charts, and interpreting metrics—and still lack predictive or explainable insights.

### Target Users
- **Students & Researchers:** Quickly inspect, clean, model, and report on academic/experimental datasets.
- **Business Analysts & Operations Teams:** Explore sales, customer, or employee data without writing code.
- **Educators & Faculty Evaluators:** Review student performance trends, risk predictions, and factor explanations.

---

## 3. Scope & Product Principles

### Core Principles
1. **Domain-Agnostic:** Must work on any structured tabular dataset—never hardcoded to student data.
2. **Human-in-the-Loop Cleaning:** Show detected issues and proposed fixes before mutating the dataset.
3. **Grounded Intelligence:** Every insight, explanation, and AI chat answer must be backed by deterministic calculations—never hallucinated numbers.
4. **Validated ML:** Check target column suitability and minimum data quality before training models.

### Out of Scope (v1)
- Real-time streaming ingestion (Kafka/WebSockets)
- Unstructured data (images, audio, raw video)
- Multi-tenant enterprise SSO / billing

---

## 4. Functional Requirements (12 Modules)

### Priority 1 (P1) — Essential Core Platform

#### Module 1: User Authentication & Workspace Access
- **Capabilities:** Register (`name`, `email`, `password`), login, logout, protected routes, password hashing (`bcrypt`/`passlib`), JWT-based session handling.
- **User Isolation:** Each user sees only their own uploaded datasets, analyses, chat history, and generated reports.

#### Module 2: Dataset Upload System
- **Capabilities:** Drag-and-drop and file picker upload for `.csv`, `.xlsx`, `.xls`.
- **Validation:** File extension check, file size limit enforcement (e.g., configurable max size such as 25–50 MB), corrupt/empty file handling.
- **Preview & Metadata:** Display filename, file size, total rows, total columns, inferred column types, and a paginated/head preview of initial records.
- **Management:** Option to rename, replace, or delete an uploaded dataset.

#### Module 3: Automated Data Cleaning
- **Issue Detection:**
  - Missing/null value counts per column and overall.
  - Exact duplicate row count.
  - Inconsistent/incorrect column data types (e.g., numeric strings like `"85%"` or mixed formats).
  - Unnecessary/constant/empty columns.
  - Statistical outliers (IQR / Z-score flagging) and invalid values.
- **Cleaning Actions & Review Flow:**
  - Generate a **Before vs. After** diff summary (e.g., *"15 missing values, 8 duplicates, 3 format issues"* → proposed actions).
  - Allow the user to review, configure strategies (drop vs. impute mean/median/mode, remove duplicates, cast types), and explicitly **Accept & Apply** rather than silently altering raw data.
  - Preserve original raw file alongside the cleaned version.

#### Module 4: Exploratory Data Analysis (EDA)
- **Dataset Summary:** Row count, column count, numeric vs. categorical breakdown, memory/completeness score.
- **Descriptive Statistics (per numeric column):** Mean, median, mode, min, max, standard deviation, quartiles, skewness.
- **Categorical Statistics:** Unique counts, top frequencies, distribution share.
- **Correlation & Statistical Tests:** Pearson/Spearman correlation matrix (with SciPy p-values) highlighting statistically significant relationships between features.

#### Module 5: Interactive Data Visualization
- **Auto-Recommended Charts:** Automatically select sensible default charts based on column types (numeric, categorical, datetime).
- **Supported Chart Types (Plotly):**
  - Bar Chart (category comparison)
  - Pie / Donut Chart (percentage distribution)
  - Line Chart (trends over ordered/time columns)
  - Histogram (numeric distribution)
  - Scatter Plot (two-variable relationships)
  - Heatmap (correlation matrix)
  - Box Plot (spread and outliers)
- **User Controls:** Select X/Y/color/grouping columns and switch chart types dynamically.

#### Module 7: Machine Learning & Prediction (AutoML)
- **Target Selection & Validation:** User picks a target column; system checks suitability (sufficient non-null rows, non-constant target, valid sample-to-class ratio) and auto-detects **Classification** vs. **Regression**.
- **Preprocessing Pipeline:** Leak-free `sklearn.pipeline.Pipeline` + `ColumnTransformer` (fit strictly on training splits) with train/test split, k-fold cross-validation, missing value imputation, categorical encoding, and feature scaling.
- **Algorithms:**
  - *Classification:* Logistic Regression, Decision Tree, Random Forest, KNN, XGBoost, LightGBM.
  - *Regression:* Linear Regression, Decision Tree, Random Forest, KNN, XGBoost, LightGBM.
- **Model Comparison & Experiment Tracking:** Train eligible models, evaluate via CV and holdout test metrics (Accuracy, Precision, Recall, F1, ROC-AUC for classification; MAE, RMSE, $R^2$ for regression), log runs in `ml_runs`, rank models, and highlight the best performer.
- **Single/Batch Prediction:** Allow running predictions using the selected trained model.

---

### Priority 2 (P2) — Intelligence, Explainability & Reporting

#### Module 6: AI-Based Data Insights
- **Statistical Pattern Engine:** Deterministically compute top correlations (with SciPy significance checks), skewed distributions, dominant categories, group-by performance gaps, and notable trends.
- **Natural-Language Narrative:** Pass structured computed facts (never raw unverified assumptions) to an LLM API to produce clear, readable observations and actionable recommendations.

#### Module 8: Explainable AI (XAI)
- **Global Explanations:** Feature importance ranking across the trained model.
- **Local Explanations:** SHAP-based breakdown explaining *why* an individual row received a specific prediction (e.g., which features pushed risk higher vs. lower), rendered via interactive charts and plain-language summaries.

#### Module 9: AI Data Assistant
- **Chat Interface:** Persistent per-dataset conversation panel with prompt suggestions and chat history.
- **Grounded Query Execution:** Translate user questions (e.g., *"What is the average attendance?"*, *"Show top 10 highest marks"*, *"Which column has the most missing values?"*) into actual Pandas/statistical queries or read computed EDA/ML context before formatting the response via the LLM.
- **Guardrails:** Refuse or clearly state when a question cannot be answered from the dataset rather than guessing.

#### Module 11: Automated PDF Report Generation
- **One-Click Export:** Generate and download a structured PDF report (via ReportLab + exported Plotly chart images) containing:
  1. Title, metadata, and dataset summary
  2. Data cleaning before/after summary
  3. Key EDA statistics
  4. Embedded visualizations
  5. AI-generated insights
  6. AutoML model comparison & metrics
  7. SHAP explainability highlights
  8. Conclusion & recommendations

#### Module 12: History & Dataset Management
- **Persistence:** Store dataset metadata, cleaning logs, saved EDA/ML runs, chat transcripts, and generated PDF reports per user.
- **Actions:** Re-open previous analyses without re-uploading, rename datasets, delete datasets/reports.

---

### Priority 3 (P3) — Standout Advanced Features

#### Module 10: Anomaly Detection
- **Detection Engine:** Isolation Forest + statistical Z-score/IQR checks on numeric features.
- **Output:** Flagged anomalous records table, anomaly count/percentage summary, and per-record reason indicators showing which feature values deviated from normal ranges.

#### Standout Feature A: What-If Analysis
- **Interactive Simulator:** Sliders/inputs pre-filled from a sample record or dataset medians allowing users to tweak feature values (e.g., attendance 60% → 80%) and observe live prediction + confidence updates from the trained model.

#### Standout Feature B: AI Research Agent
- **Deep Investigation Mode:** Automatically proposes hypotheses from initial EDA (e.g., subgroup disparities), runs follow-up statistical tests/aggregations to verify or refute them, and presents evidence-backed findings.

---

## 5. System Architecture & Tech Stack

| Layer | Technology | Responsibility |
| :--- | :--- | :--- |
| **Frontend** | React.js, Tailwind CSS, Plotly.js | SaaS UI, routing, file upload, interactive charts, chat & simulators |
| **Backend API** | Python FastAPI + Pydantic | High-performance REST endpoints, schema validation, JWT auth, auto-generated OpenAPI `/docs` |
| **Data & Stats** | Pandas, NumPy, SciPy | Ingestion, cleaning, EDA, statistical significance tests, deterministic query execution |
| **ML & XAI** | Scikit-learn (`Pipeline`), XGBoost, LightGBM, SHAP, Isolation Forest | Leak-free AutoML pipelines, CV benchmarking, SHAP explanations, anomaly detection |
| **AI / LLM** | LLM API (OpenAI / Gemini / Groq) | Natural-language insights, grounded Q&A, research synthesis |
| **Reporting** | ReportLab, Kaleido/Plotly | Branded PDF report generation with embedded charts |
| **Database** | PostgreSQL + SQLAlchemy + Alembic (`JSONB`) | Users, datasets, cleaning logs, ML experiment runs, reports, chats, schema migrations |

---

## 6. UI/UX & Navigation Structure
- **Visual Direction:** Modern dark SaaS aesthetic (deep navy/charcoal surfaces, purple & blue accents, crisp data cards, responsive sidebar layout).
- **Primary Pages:**
  - **Public:** Landing Page, Login, Register
  - **Workspace:** Overview Dashboard, Upload Dataset, My Datasets
  - **Analysis:** Data Cleaning, Exploratory Analysis (EDA), Visualizations, AI Insights
  - **Intelligence:** AutoML Studio, Explainable AI (+ What-If), Anomaly Detection, AI Assistant
  - **Management:** Reports, History, Settings

---

## 7. Core Data Entities (Database Schema Overview)
- `users`: `id`, `name`, `email`, `password_hash`, `created_at`
- `datasets`: `id`, `user_id`, `name`, `original_filename`, `raw_file_path`, `cleaned_file_path`, `file_size`, `row_count`, `col_count`, `schema_json`, `status`, `created_at`
- `cleaning_logs`: `id`, `dataset_id`, `issues_detected_json`, `actions_applied_json`, `before_stats_json`, `after_stats_json`, `created_at`
- `analysis_snapshots`: `id`, `dataset_id`, `eda_json`, `insights_json`, `anomalies_json`, `created_at`
- `ml_runs`: `id`, `dataset_id`, `target_column`, `task_type`, `best_model`, `cv_scores_json`, `metrics_json`, `hyperparams_json`, `model_path`, `shap_summary_json`, `created_at`
- `chat_messages`: `id`, `dataset_id`, `user_id`, `role`, `content`, `computed_context_json`, `created_at`
- `reports`: `id`, `dataset_id`, `user_id`, `title`, `file_path`, `created_at`

---

## 8. Non-Functional Requirements
- **Performance:** Dataset preview and EDA for up to ~50k rows should respond within 2–5 seconds; long AutoML/SHAP jobs should handle loading states cleanly without blocking the UI.
- **Security:** Hashed passwords, JWT expiration, strict user-ownership checks on every dataset/report endpoint, sanitized file paths, and safe execution for AI data queries (no arbitrary `eval` on untrusted user prompts).
- **Reliability:** Graceful error messages for malformed CSVs, unsupported encodings, insufficient ML rows, or missing target columns.

---

## 9. Release Milestones & Demo Acceptance Criteria
- **Milestone 1 (P1 Complete):** User registers/logs in, uploads a messy CSV/XLSX, reviews & applies cleaning, views EDA stats & interactive Plotly charts, trains AutoML models on a valid target, and compares model metrics.
- **Milestone 2 (P2 Complete):** User views SHAP feature/row explanations, reads grounded AI insights, asks dataset questions in the AI Assistant, and downloads a complete PDF report; all work persists in History.
- **Milestone 3 (P3 Complete):** Anomaly Detection flags unusual rows with reasons, What-If simulator updates predictions live, and all features are tested across 4+ diverse datasets (Student, Sales, House Prices, Employee/Healthcare).
