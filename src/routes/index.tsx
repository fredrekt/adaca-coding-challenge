import React, { Suspense } from "react";
import { Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import PageLoader from "../components/PageLoader";

const Dashboard = React.lazy(() => import("../pages/Dashboard"));
const NotFound = React.lazy(() => import("../pages/NotFound"));

const Routes = () => {
  return (
    <RouterRoutes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/dashboard"
        element={
          <Suspense fallback={<PageLoader />}>
            <Dashboard />
          </Suspense>
        }
      />
      {/* Catch-all route for 404 */}
      <Route
        path="*"
        element={
          <Suspense fallback={<PageLoader />}>
            <NotFound />
          </Suspense>
        }
      />
    </RouterRoutes>
  );
};

export default Routes;
