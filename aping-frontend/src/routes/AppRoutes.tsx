import { Routes, Route } from "react-router-dom";
import Register from "../modules/auth/pages/Register";
import Login from "../modules/auth/pages/Login";
import ResetPasswordForm from "../modules/auth/components/ResetPasswordForm";
import ForgotPasswordForm from "../modules/auth/components/ForgotPasswordForm";

import HomeAdmin from "../modules/admin/components/HomeAdmin";
import HomeUser from "../modules/user/components/HomeUser";
import ManajemenTernak from "../modules/admin/components/ManajemenTernak";

import AdminLayout from "../layouts/AdminLayout";
import PrivateRoute from "./PrivateRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* AUTH */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/reset-password" element={<ResetPasswordForm />} />
      <Route path="/forgot-password" element={<ForgotPasswordForm />} />

      {/* ADMIN AREA (PAKAI LAYOUT) */}
      <Route
        path="/admin"
        element={
          <PrivateRoute allowedRoles={["ADMIN"]}>
            <AdminLayout />
          </PrivateRoute>
        }
      >
        <Route path="home" element={<HomeAdmin />} />
        <Route path="ternak" element={<ManajemenTernak />} />
      </Route>

      {/* USER */}
      <Route
        path="/user/home"
        element={
          <PrivateRoute allowedRoles={["USER"]}>
            <HomeUser />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
