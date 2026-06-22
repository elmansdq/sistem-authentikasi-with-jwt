import {
  FaTachometerAlt,
  FaIndustry,
  FaUsers,
  FaFileAlt,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import Header from "./Header";
import AppLogo from "../assets/App Logo Aping.svg";
import { Link, useLocation, Outlet } from "react-router-dom";

export default function AdminLayout() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div
      id="admin-layout"
      data-testid="admin-layout"
      className="min-h-screen flex bg-gray-50 p-3 gap-3"
    >
      {/* SIDEBAR */}
      <aside
        id="sidebar"
        data-testid="sidebar"
        className="w-64 bg-white rounded-2xl shadow-sm flex flex-col"
      >
        {/* BRAND */}
        <div className="p-5 flex items-center gap-3">
          <img
            src={AppLogo}
            alt="Aping Logo"
            className="w-12 h-12 object-contain"
          />

          <div>
            <h1 className="text-xl font-bold text-gray-800">My Admin</h1>
            <p className="text-xs text-gray-400">Management Dashboard</p>
          </div>
        </div>

        {/* MENU */}
        <nav
          id="sidebar-menu"
          data-testid="sidebar-menu"
          className="flex-1 px-3 space-y-2"
        >
          <MenuItem
            id="menu-dashboard"
            label="Dashboard"
            icon={<FaTachometerAlt />}
            to="/admin/home"
            active={isActive("/admin/home")}
          />

          <MenuItem
            id="menu-ternak"
            label="Manajemen Ternak"
            icon={<FaIndustry />}
            to="/admin/ternak"
            active={isActive("/admin/ternak")}
          />

          <MenuItem
            id="menu-customer"
            label="Manajemen Customer"
            icon={<FaUsers />}
            to="/admin/customer"
            active={isActive("/admin/customer")}
          />

          <MenuItem
            id="menu-report"
            label="Report"
            icon={<FaFileAlt />}
            to="/admin/report"
            active={isActive("/admin/report")}
          />

          <MenuItem
            id="menu-settings"
            label="Settings"
            icon={<FaCog />}
            to="/admin/settings"
            active={isActive("/admin/settings")}
          />
        </nav>

        {/* LOGOUT */}
        <div id="sidebar-logout" data-testid="sidebar-logout" className="p-4">
          <button
            id="logout-button"
            data-testid="logout-button"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}
            className="w-full flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded-xl text-sm font-medium hover:bg-red-600 transition cursor-pointer"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <div className="bg-white rounded-2xl shadow-sm mb-3">
          <Header />
        </div>

        {/* CONTENT */}
        <main
          id="main-content"
          data-testid="main-content"
          className="flex-1 bg-white rounded-2xl shadow-sm p-6"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

/* MENU ITEM */
function MenuItem({
  id,
  label,
  icon,
  active = false,
  to,
}: {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  to?: string;
}) {
  return (
    <Link
      to={to || "#"}
      id={id}
      data-testid={id}
      className={`flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition
      ${
        active
          ? "bg-[#1BC815] text-white shadow-sm"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      <span className="text-lg">{icon}</span>
      {label}
    </Link>
  );
}