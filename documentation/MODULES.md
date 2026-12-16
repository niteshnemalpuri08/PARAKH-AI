# Module List & Functional Breakdown: PARAKH AI

This document defines all **12 core modules** plus standout features, organized by implementation priority (**P1 → P2 → P3**).

---

## Priority 1 (P1) — Essential Core Platform

| # | Module | Core Responsibilities | Backend (`app/routers` & `services`) | Frontend (`src/pages`) |
| :- | :--- | :--- | :--- | :--- |
| **1** | **User Authentication** | Registration, login, logout, bcrypt password hashing, JWT tokens, user isolation | `routers/auth.py`, `core/security.py` | `Login.jsx`, `Register.jsx`, `Settings.jsx` |
| **2** | **Dataset Upload System** | Drag-and-drop `.csv`/`.xlsx`/`.xls` upload, size/type validation, preview, rename/replace/delete | `routers/datasets.py`, `services/dataset_loader.py` | `UploadDataset.jsx`, `MyDatasets.jsx` |
| **3** | **Automated Data Cleaning** | Detect nulls, duplicates, bad formats, constant cols, outliers; show Before/After diff; apply on confirmation | `routers/cleaning.py`, `services/data_cleaning.py` | `DataCleaning.jsx` |
| **4** | **Exploratory Data Analysis (EDA)** | Row/col summary, mean/median/mode/min/max/std/skew, category frequencies, Pearson/Spearman correlations + SciPy p-values | `routers/analysis.py`, `services/eda.py` | `EdaDashboard.jsx` |
| **5** | **Interactive Data Visualization** | Auto-recommended & user-configured Plotly charts (Bar, Pie, Line, Histogram, Scatter, Heatmap, Box) | `routers/analysis.py`, `services/visualization.py` | `VisualizationStudio.jsx` |
| **7** | **Machine Learning & Prediction (AutoML)** | Target suitability check, Classification vs. Regression detection, leak-free `sklearn` `Pipeline` + CV, model comparison (LogReg/LinReg, DT, RF, KNN, XGBoost, LightGBM), predictions | `routers/ml.py`, `services/automl.py` | `AutoMlStudio.jsx` |

---

## Priority 2 (P2) — Intelligence, Explainability & Reporting

| # | Module | Core Responsibilities | Backend (`app/routers` & `services`) | Frontend (`src/pages`) |
| :- | :--- | :--- | :--- | :--- |
| **6** | **AI-Based Data Insights** | Deterministically detect patterns, significant correlations, and subgroup gaps; narrate verified facts via LLM API | `routers/analysis.py`, `services/insights.py` | `AiInsights.jsx` |
| **8** | **Explainable AI (XAI)** | Global feature importance + local per-row SHAP explanations showing why predictions were made | `routers/ml.py`, `services/explainability.py` | `ExplainableAi.jsx` |
| **9** | **AI Data Assistant** | Conversational dataset Q&A using safe, deterministic Pandas queries + EDA/ML context + persistent chat history | `routers/assistant.py`, `services/assistant.py` | `AiAssistant.jsx` |
| **11** | **Automated PDF Report Generation** | One-click ReportLab PDF export containing dataset summary, cleaning diff, EDA, Kaleido Plotly charts, insights, ML & SHAP | `routers/reports.py`, `services/report_generator.py` | `Reports.jsx` |
| **12** | **History & Dataset Management** | Persist & reopen past datasets, cleaning logs, EDA snapshots, ML experiment runs, chats, and PDFs | `routers/datasets.py`, `db/models.py` | `History.jsx`, `MyDatasets.jsx` |

---

## Priority 3 (P3) — Standout Advanced Features

| # | Module / Feature | Core Responsibilities | Backend (`app/routers` & `services`) | Frontend (`src/pages`) |
| :- | :--- | :--- | :--- | :--- |
| **10** | **Anomaly Detection** | Isolation Forest + Z-score/IQR outlier flagging with per-row anomaly scores and feature-level reasons | `routers/analysis.py`, `services/anomaly.py` | `AnomalyDetection.jsx` |
| **S1** | **What-If Simulation** | Interactive feature sliders on trained AutoML models to observe real-time prediction & confidence changes | `routers/ml.py`, `services/explainability.py` | `ExplainableAi.jsx` |
| **S2** | **AI Research Agent** | Autonomous hypothesis generation from EDA + SciPy statistical verification + evidence-backed summary | `routers/analysis.py`, `services/insights.py` | `AiInsights.jsx` |
