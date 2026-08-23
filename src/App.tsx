import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ToastProvider } from "@/components/Toast";
import { Layout } from "@/components/Layout";
import { LandingPage } from "@/pages/LandingPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { AnalyzePage } from "@/pages/AnalyzePage";
import { ProcessingPage } from "@/pages/ProcessingPage";
import { ProductIntelligencePage } from "@/pages/ProductIntelligencePage";
import { CatalogPage } from "@/pages/CatalogPage";
import { SearchPage } from "@/pages/SearchPage";
import { DataQualityPage } from "@/pages/DataQualityPage";
import { SettingsPage } from "@/pages/SettingsPage";

function AppRoutes() {
  const location = useLocation();
  const isLanding = location.pathname === "/";

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/analyze" element={<AnalyzePage />} />
                <Route path="/processing" element={<ProcessingPage />} />
                <Route path="/product/:productId" element={<ProductIntelligencePage />} />
                <Route path="/catalog" element={<CatalogPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/data-quality" element={<DataQualityPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
