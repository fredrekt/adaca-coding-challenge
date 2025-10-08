import { Link, useLocation } from "react-router-dom";
import adminRoutes from "../routes/admin";
import { RiLogoutBoxRLine } from "@remixicon/react";

const Navigation = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg h-full w-64 md:w-72 lg:w-80 fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 h-full flex flex-col">
        <div className="flex items-center mb-8">
          <h1 className="text-xl font-bold text-gray-900">
            Patient Management
          </h1>
        </div>

        <div className="space-y-2">
          {adminRoutes.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  isActive(item.path)
                    ? "bg-primary text-white shadow-sm"
                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden={true} />
                <span className="ml-3">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="mt-auto pt-3 border-t">
          <Link
            to="/logout"
            className="flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <RiLogoutBoxRLine className="mr-2 h-5 w-5" aria-hidden="true" />
            <span>Logout</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
