
import {
  CalendarDays,
  FileHeart,
  LayoutDashboard,
  Settings,
  Users,
  UserRoundCog,
  Stethoscope,
  ChartNoAxesCombined,
} from "lucide-react";

import type { UserRole } from "@/features/auth/types/role.type";

interface NavigationItem {
  label: string;
  path: string;
  icon: React.ElementType;
  allowedRoles?: UserRole[];
}

export const navigation: NavigationItem[] = [
  {
    label: "Overview",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Patients",
    path: "/patients",
    icon: Users,
    allowedRoles: ["admin", "doctor", "receptionist"],
  },
  {
    label: "Appointments",
    path: "/appointments",
    icon: CalendarDays,
    allowedRoles: ["admin", "receptionist"],
  },
  {
    label: "Appointments",
    path: "/doctor/appointments",
    icon: CalendarDays,
    allowedRoles: ["doctor"],
  },
  {
    label: "Settings",
    path: "/doctor/settings",
    icon: Settings,
    allowedRoles: ["doctor"],
  },
  {
    label: "Medical Records",
    path: "/medical-records",
    icon: FileHeart,
    allowedRoles: ["admin", "receptionist"],
  },
  {
    label: "Staff",
    path: "/staff",
    icon: UserRoundCog,
    allowedRoles: ["admin"],
  },
  {
    label: "Doctors",
    path: "/doctors",
    icon: Stethoscope,
    allowedRoles: ["admin"],
  },
  {
    label: "Clinic Settings",
    path: "/clinic-settings",
    icon: Settings,
    allowedRoles: ["admin"],
  },
  {
    label: "Monthly Overview",
    path: "/monthly-overview",
    icon: ChartNoAxesCombined,
    allowedRoles: ["admin"],
  },
];
