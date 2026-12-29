import { lazy } from "react";
import { Navigate } from "react-router-dom";

import type { UserRole } from "@/features/auth/types/role.type";

import MainLayout from "@/features/layout/MainLayout";

import MembershipGuard from "@/features/routes/MembershipGuard";
import ProtectedRoute from "@/features/routes/ProtectedRoute";
import PublicRoute from "@/features/routes/PublicRoute";
import RoleGuard from "@/features/routes/RoleGuard";

/* eslint-disable react-refresh/only-export-components */
const AuthLayout = lazy(() => import("@/features/layout/AuthLayout"));
const Login = lazy(() => import("@/features/auth/pages/Login"));
const Register = lazy(() => import("@/features/auth/pages/Register"));

const DashboardPage = lazy(() => import("@/features/dashboard/pages/DashboardPage"));
const AppointmentsPage = lazy(() => import("@/features/appointments/pages/AppointmentsPage"));

const DoctorAppointmentsPage = lazy(() => import("@/features/doctors/pages/DoctorAppointmentsPage"));
const DoctorSettingsPage = lazy(() => import("@/features/doctors/pages/DoctorSettingsPage"));
const DoctorMedicalVisitFormPage = lazy(() => import("@/features/doctors/pages/DoctorMedicalVisitFormPage"));

const PatientsPage = lazy(() => import("@/features/patients/pages/PatientsPage"));
const PatientDetailsPage = lazy(() => import("@/features/patients/pages/PatientDetailsPage"));

const MedicalRecordsPage = lazy(() => import("@/features/medical-records/pages/MedicalRecordsPage"));
const MedicalRecordDetailsPage = lazy(() => import("@/features/medical-records/pages/MedicalRecordDetailsPage"));
const MedicalVisitDetailsPage = lazy(() => import("@/features/medical-visits/pages/MedicalVisitDetailsPage"));

const StaffPage = lazy(() => import("@/features/staff/pages/StaffPage"));
const DoctorsPage = lazy(() => import("@/features/staff/pages/DoctorsPage"));
const MonthlyOverview = lazy(() => import("@/features/monthly-overview/pages/MonthlyOverviewPage"));
const AcceptInvitationPage = lazy(() => import("@/features/staff/pages/AcceptInvitationPage"));

const ClinicSettingsPage = lazy(() => import("@/features/clinic/pages/ClinicSettingsPage"));
const CreateClinicPage = lazy(() => import("@/features/clinic/pages/CreateClinicPage"));

const NoAccessPage = lazy(() => import("@/components/shared/NoAccessPage"));
const UnauthorizedPage = lazy(() => import("@/components/shared/UnauthorizedPage"));
const AccessSuspendedPage = lazy(() => import("@/components/shared/AccessSuspendedPage"));

const adminOnly: UserRole[] = ["admin"];
const allRoles: UserRole[] = ["admin", "doctor", "receptionist"];
const adminAndReceptionist: UserRole[] = ["admin", "receptionist"];

export const routes = [
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: <Login /> },
          { path: "/register", element: <Register /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      { path: "/no-access", element: <NoAccessPage /> },
      { path: "/unauthorized", element: <UnauthorizedPage /> },
      { path: "/onboarding", element: <CreateClinicPage /> },
      { path: "/accept-invitation", element: <AcceptInvitationPage /> },
      { path: "/access-suspended", element: <AccessSuspendedPage /> },
      {
        element: <MembershipGuard />,
        children: [
          {
            element: <MainLayout />,
            children: [
              { path: "/dashboard", element: <DashboardPage /> },
              {
                element: <RoleGuard allowedRoles={adminAndReceptionist} />,
                children: [
                  { path: "/appointments", element: <AppointmentsPage /> },
                ],
              },
              {
                element: <RoleGuard allowedRoles={["doctor"]} />,
                children: [
                  { path: "/doctor/appointments", element: <DoctorAppointmentsPage /> },
                  { path: "/doctor/appointments/:appointmentId", element: <DoctorMedicalVisitFormPage /> },
                  { path: "/doctor/settings", element: <DoctorSettingsPage /> },
                ],
              },
              {
                element: <RoleGuard allowedRoles={allRoles} />,
                children: [
                  { path: "/patients", element: <PatientsPage /> },
                  { path: "/patients/:patientId", element: <PatientDetailsPage /> },
                  { path: "/medical-records", element: <MedicalRecordsPage /> },
                  { path: "/medical-records/:recordId", element: <MedicalRecordDetailsPage /> },
                  { path: "/medical-records/:recordId/visits/:visitId", element: <MedicalVisitDetailsPage /> },
                ],
              },
              {
                element: <RoleGuard allowedRoles={adminOnly} />,
                children: [
                  { path: "/staff", element: <StaffPage /> },
                  { path: "/clinic-settings", element: <ClinicSettingsPage /> },
                  { path: "/doctors", element: <DoctorsPage /> },
                  { path: "/monthly-overview", element: <MonthlyOverview /> },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
];