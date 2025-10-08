import React, { Suspense } from "react";
import { Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import PageLoader from "../components/PageLoader";

const Dashboard = React.lazy(() => import("../pages/Dashboard"));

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
    </RouterRoutes>
  );
};

export default Routes;
