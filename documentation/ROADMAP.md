# Development Roadmap: PARAKH AI

**Target Timeline:** 12 Weeks (adjustable to college submission dates)  
**Build Strategy:** Complete **P1** end-to-end before moving to **P2**, then **P3**.

---

## Phase 1: Planning and Research (Week 1)
- [x] Finalize project title: **PARAKH AI — Automated Data Intelligence and Predictive Analytics Platform**
- [x] Document requirements in [PRD.md](PRD.md)
- [x] Finalize Data Scientist tech stack (**React + Tailwind + Plotly | FastAPI | PostgreSQL `JSONB` + Alembic | Pandas, NumPy, SciPy, Scikit-learn, XGBoost, LightGBM, SHAP | ReportLab | LLM API**)
- [x] Design system architecture & ER schema in [ARCHITECTURE.md](ARCHITECTURE.md)
- [x] Document prioritized module breakdown in [MODULES.md](MODULES.md)
- [x] Prepare initial repository folder structure (`backend/`, `frontend/`, `storage/`, `documentation/`)
- [x] Initialize local Git repository (`main`)
- [ ] Create GitHub remote repository and push initial commit
- [ ] Collect 4+ test datasets (Student Performance, Sales, House Prices, Employee/Healthcare)

---

## Phase 2: UI/UX Design (Week 2)
- [ ] Design dark-navy/charcoal SaaS wireframes (Landing, Login/Register, Overview, Data Workspace, AI Insights)
- [x] Set up dark SaaS layout shell & sidebar navigation in React + Tailwind (`DashboardLayout.jsx`)
- [ ] Build reusable UI components (`DataTable`, `MetricCard`, `FileDropzone`, `PlotlyChart`)

---

## Phase 3: Core Application & Auth (Weeks 3–4) — *P1*
- [ ] Configure local PostgreSQL database and run initial Alembic migration
- [ ] **Module 1:** Implement user registration, login, JWT auth, and protected routes
- [ ] **Module 2:** Implement CSV/Excel upload, file/size validation, schema inference, preview, rename & delete
- [ ] Connect React Auth + Upload pages to FastAPI endpoints

---

## Phase 4: Data Intelligence Engine (Weeks 5–6) — *P1*
- [ ] **Module 3:** Automated Data Cleaning (missingness, duplicates, format fixes, outlier detection, Before/After confirmation)
- [ ] **Module 4:** EDA Engine (descriptive stats, category breakdown, correlations + SciPy p-values)
- [ ] **Module 5:** Interactive Visualization Studio (auto-recommended + custom Plotly charts)

---

## Phase 5: Machine Learning, XAI & Anomalies (Weeks 7–8) — *P1 → P2/P3*
- [ ] **Module 7 (P1):** Target suitability validation, leak-free `sklearn` `Pipeline` + CV, AutoML model comparison, prediction endpoint
- [ ] **Module 8 (P2):** Global & local SHAP explainability + **What-If Simulator (P3)**
- [ ] **Module 6 (P2):** Deterministic statistical pattern extraction + LLM narrative insights
- [ ] **Module 10 (P3):** Isolation Forest + statistical anomaly detection with row explanations

---

## Phase 6: AI Assistant, Reports & History (Weeks 9–10) — *P2*
- [ ] **Module 9:** AI Data Assistant (safe deterministic Pandas query layer + LLM formatting + chat history)
- [ ] **Module 11:** Automated PDF Report Generation (ReportLab + Kaleido chart exports)
- [ ] **Module 12:** Full History & Dataset Management views

---

## Phase 7: Testing & Optimization (Week 11)
- [ ] Automated `pytest` suite (cleaning, EDA, leak-free ML splits, auth isolation)
- [ ] Cross-domain testing on Student, Sales, House Price, and Employee/Healthcare datasets
- [ ] Edge-case testing (malformed files, heavy missingness, constant targets, large CSVs)
- [ ] Responsive UI & loading-state polish

---

## Phase 8: Final Presentation & Viva Readiness (Week 12)
- [ ] Architecture, ER, and flowchart diagrams for project report
- [ ] Demo dataset & end-to-end 13-step walkthrough rehearsal
- [ ] Project PPT, demonstration recording, and viva Q&A prep
