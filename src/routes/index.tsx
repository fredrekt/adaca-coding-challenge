import { Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import Dashboard from "../pages/Dashboard";

const Routes = () => {
  return (
    <RouterRoutes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </RouterRoutes>
  );
};

export default Routes;
