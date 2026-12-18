import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { NinjaTransitionProvider } from './components/NinjaWipe'
import DashboardLayout from './layouts/DashboardLayout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Overview from './pages/Overview'
import UploadDataset from './pages/UploadDataset'
import VisualizationStudio from './pages/VisualizationStudio'
import AiInsights from './pages/AiInsights'
import ModulePlaceholder from './pages/ModulePlaceholder'

export default function App() {
  return (
    <BrowserRouter>
      <NinjaTransitionProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/app" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="upload" element={<UploadDataset />} />
            <Route
              path="datasets"
              element={
                <ModulePlaceholder
                  title="My Datasets"
                  phase="Priority 1 — Module 2 & 12"
                  description="Manage uploaded datasets, inspect metadata, rename, or delete."
                />
              }
            />
            <Route
              path="cleaning"
              element={
                <ModulePlaceholder
                  title="Automated Data Cleaning"
                  phase="Priority 1 — Module 3"
                  description="Inspect missing values, duplicates, format issues, and apply user-reviewed cleaning."
                />
              }
            />
            <Route
              path="eda"
              element={
                <ModulePlaceholder
                  title="Exploratory Data Analysis"
                  phase="Priority 1 — Module 4"
                  description="Descriptive statistics, correlations, and SciPy statistical significance checks."
                />
              }
            />
            <Route path="visualizations" element={<VisualizationStudio />} />
            <Route path="insights" element={<AiInsights />} />
            <Route
              path="automl"
              element={
                <ModulePlaceholder
                  title="AutoML Studio"
                  phase="Priority 1 — Module 7"
                  description="Target suitability validation, leak-free sklearn pipelines, CV benchmarking, and predictions."
                />
              }
            />
            <Route
              path="xai"
              element={
                <ModulePlaceholder
                  title="Explainable AI & What-If Simulator"
                  phase="Priority 2/3 — Module 8"
                  description="Global feature importance, row-level SHAP explanations, and What-If simulations."
                />
              }
            />
            <Route
              path="anomalies"
              element={
                <ModulePlaceholder
                  title="Anomaly Detection"
                  phase="Priority 3 — Module 10"
                  description="Isolation Forest and statistical outlier detection with per-record explanations."
                />
              }
            />
            <Route
              path="assistant"
              element={
                <ModulePlaceholder
                  title="AI Data Assistant"
                  phase="Priority 2 — Module 9"
                  description="Ask natural-language questions backed by deterministic Pandas queries."
                />
              }
            />
            <Route
              path="reports"
              element={
                <ModulePlaceholder
                  title="PDF Reports"
                  phase="Priority 2 — Module 11"
                  description="Generate and download structured ReportLab PDF summaries with embedded charts."
                />
              }
            />
            <Route
              path="history"
              element={
                <ModulePlaceholder
                  title="Analysis History"
                  phase="Priority 2 — Module 12"
                  description="Revisit previous datasets, ML experiment runs, chat logs, and reports."
                />
              }
            />
            <Route
              path="settings"
              element={
                <ModulePlaceholder
                  title="Settings"
                  phase="Priority 1 — Module 1"
                  description="Account profile and workspace preferences."
                />
              }
            />
          </Route>
        </Routes>
      </NinjaTransitionProvider>
    </BrowserRouter>
  )
}
