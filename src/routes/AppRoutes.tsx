import { Routes, Route } from "react-router-dom";

import Layout from "../layouts/MainLayout";

import LandingPage from "../pages/landing/Landing";

import Login from "../pages/auth/Login";

import Doctors from "../pages/doctors/Doctors";

import DoctorDetails from "../pages/doctors/DoctorDetails";

import BookAppointment from "../pages/appointments/BookAppointment";

import MyAppointments from "../pages/appointments/MyAppointments";

import AdminDashboard from "../pages/admin/AdminDashboard";

import ProtectedRoute from "./ProtectedRoute";

import AdminRoute from "./AdminRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<LandingPage />} />

        <Route path="login" element={<Login />} />

        <Route
          path="doctors"
          element={
            <ProtectedRoute>
              <Doctors />
            </ProtectedRoute>
          }
        />

        <Route
          path="doctors/:id"
          element={
            <ProtectedRoute>
              <DoctorDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="book/:doctorId"
          element={
            <ProtectedRoute>
              <BookAppointment />
            </ProtectedRoute>
          }
        />

        <Route
          path="appointments"
          element={
            <ProtectedRoute>
              <MyAppointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
