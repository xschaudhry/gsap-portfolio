import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import UsmanPortfolioPage from "@/pages/UsmanPortfolioPage";

// The starter's template pages (Home 1-16, pricing, team, shop...) contain sample
// agency claims, so they are only available in local development for layout
// reference. The production build ships the personal portfolio alone.
const TemplateRoutes = import.meta.env.DEV ? lazy(() => import("./TemplateRoutes")) : null;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<UsmanPortfolioPage />} />
      {TemplateRoutes ? (
        <Route
          path="/*"
          element={
            <Suspense fallback={null}>
              <TemplateRoutes />
            </Suspense>
          }
        />
      ) : (
        <Route path="*" element={<Navigate to="/" replace />} />
      )}
    </Routes>
  );
}
