import type { RemixiconComponentType } from "@remixicon/react";
import {
  RiDashboardLine,
  RiUserLine,
  RiTeamLine,
  RiCalendarLine,
  RiSettings3Line,
  RiBarChartLine,
} from "@remixicon/react";

type IconComponent = RemixiconComponentType;

interface AdminRoutes {
  path: string;
  label: string;
  icon: IconComponent;
}

const adminRoutes: AdminRoutes[] = [
  {
    path: "/dashboard",
    label: "Dashboard",
    icon: RiDashboardLine,
  },
  {
    path: "/patients",
    label: "Patients",
    icon: RiUserLine,
  },
  {
    path: "/doctors",
    label: "Doctors",
    icon: RiTeamLine,
  },
  {
    path: "/appointments",
    label: "Appointments",
    icon: RiCalendarLine,
  },
  {
    path: "/settings",
    label: "Settings",
    icon: RiSettings3Line,
  },

  {
    path: "/reports",
    label: "Reports",
    icon: RiBarChartLine,
  },
];

export default adminRoutes;
