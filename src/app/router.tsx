import NoAccessPage from "@/components/shared/NoAccessPage";
import UnauthorizedPage from "@/components/shared/UnauthorizedPage";
import AppointmentsPage from "@/features/appointments/pages/AppointmentsPage";
import Login from "@/features/auth/pages/Login";
import Register from "@/features/auth/pages/Register";
import type { UserRole } from "@/features/auth/types/role.type";
import ClinicSettingsPage from "@/features/clinic/pages/ClinicSettingsPage";
import CreateClinicPage from "@/features/clinic/pages/CreateClinicPage";
import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import AuthLayout from "@/features/layout/AuthLayout";
import MainLayout from "@/features/layout/MainLayout";
import DoctorAppointmentsPage from "@/features/doctors/pages/DoctorAppointmentsPage";
import MedicalRecordDetailsPage from "@/features/medical-records/pages/MedicalRecordDetailsPage";
import MedicalRecordsPage from "@/features/medical-records/pages/MedicalRecordsPage";
import MedicalVisitDetailsPage from "@/features/medical-visits/pages/MedicalVisitDetailsPage";
import MedicalVisitFormPage from "@/features/doctors/pages/DoctorMedicalVisitFormPage";
import PatientDetailsPage from "@/features/patients/pages/PatientDetailsPage";
import PatientsPage from "@/features/patients/pages/PatientsPage";
import MembershipGuard from "@/features/routes/MembershipGuard";
import ProtectedRoute from "@/features/routes/ProtectedRoute";
import PublicRoute from "@/features/routes/PublicRoute";
import RoleGuard from "@/features/routes/RoleGuard";
import AcceptInvitationPage from "@/features/staff/pages/AcceptInvitationPage";
import StaffPage from "@/features/staff/pages/StaffPage";
import { createBrowserRouter, Navigate } from "react-router-dom";
import DoctorSettingsPage from "@/features/doctors/pages/DoctorSettingsPage";
import DoctorsPage from "@/features/staff/pages/DoctorsPage";
import AccessSuspendedPage from "@/components/shared/AccessSuspendedPage";

const adminOnly: UserRole[] = ["admin"];
const allRoles: UserRole[] = ["admin", "doctor", "receptionist"];
const adminAndReceptionist: UserRole[] = ["admin", "receptionist"];

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "/login",
            element: <Login />,
          },
          {
            path: "/register",
            element: <Register />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/no-access",
        element: <NoAccessPage />,
      },
      {
        path: "/unauthorized",
        element: <UnauthorizedPage />,
      },
      {
        path: "/onboarding",
        element: <CreateClinicPage />,
      },
      {
        path: "/accept-invitation",
        element: <AcceptInvitationPage />,
      },
      {
        path: "/access-suspended",
        element: <AccessSuspendedPage />,
      },
      {
        element: <MembershipGuard />,
        children: [
          {
            element: <MainLayout />,
            children: [
              {
                path: "/dashboard",
                element: <DashboardPage />,
              },
              {
                element: <RoleGuard allowedRoles={adminAndReceptionist} />,
                children: [
                  {
                    path: "/appointments",
                    element: <AppointmentsPage />,
                  },
                ],
              },
              {
                element: <RoleGuard allowedRoles={["doctor"]} />,
                children: [
                  {
                    path: "/doctor/appointments",
                    element: <DoctorAppointmentsPage />,
                  },
                  {
                    path: "/doctor/appointments/:appointmentId",
                    element: <MedicalVisitFormPage />,
                  },
                  {
                    path: "/doctor/settings",
                    element: <DoctorSettingsPage />,
                  },
                ],
              },
              {
                element: <RoleGuard allowedRoles={allRoles} />,
                children: [
                  {
                    path: "/patients",
                    element: <PatientsPage />,
                  },
                  {
                    path: "/patients/:patientId",
                    element: <PatientDetailsPage />,
                  },
                  {
                    path: "medical-records",
                    element: <MedicalRecordsPage />,
                  },
                  {
                    path: "medical-records/:recordId",
                    element: <MedicalRecordDetailsPage />,
                  },
                  {
                    path: "medical-records/:recordId/visits/:visitId",
                    element: <MedicalVisitDetailsPage />,
                  },
                ],
              },

              {
                element: <RoleGuard allowedRoles={adminOnly} />,
                children: [
                  {
                    path: "/staff",
                    element: <StaffPage />,
                  },
                  {
                    path: "/clinic-settings",
                    element: <ClinicSettingsPage />,
                  },
                  {
                    path: "/doctors",
                    element: <DoctorsPage />,
                  },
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
]);
