interface AdminRoutes {
  path: string;
  label: string;
}

const adminRoutes: AdminRoutes[] = [
  {
    path: "/dashboard",
    label: "Dashboard",
  },
  {
    path: "/patients",
    label: "Patients",
  },
  {
    path: "/doctors",
    label: "Doctors",
  },
  {
    path: "/appointments",
    label: "Appointments",
  },
  {
    path: "/settings",
    label: "Settings",
  },

  {
    path: "/reports",
    label: "Reports",
  },
];

export default adminRoutes;
