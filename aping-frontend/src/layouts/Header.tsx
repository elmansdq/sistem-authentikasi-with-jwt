import { useState } from "react";
import { FaSearch, FaBell, FaMoon } from "react-icons/fa";

export default function Header() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header
      id="header"
      data-testid="header"
      className="w-full bg-white rounded-2xl shadow-sm p-6"
    >
      {/* TOP ROW */}
      <div
        id="header-top-row"
        data-testid="header-top-row"
        className="flex items-center justify-between"
      >
        {/* LEFT TEXT */}
        <div
          id="header-welcome"
          data-testid="header-welcome"
          className="flex flex-col"
        >
          <h1
            id="header-title"
            data-testid="header-title"
            className="text-2xl font-bold text-gray-800"
          >
            Welcome to Aping
          </h1>
          <p
            id="header-subtitle"
            data-testid="header-subtitle"
            className="text-sm text-gray-400"
          >
            Hi, {user.fullname || "Guest"}. Welcome Back.
          </p>
        </div>

        {/* RIGHT ICONS */}
        <div
          id="header-actions"
          data-testid="header-actions"
          className="flex items-center gap-3"
        >
          <button
            id="notif-button"
            data-testid="notif-button"
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-10 h-10 rounded-xl bg-green-500 shadow flex items-center justify-center text-white cursor-pointer"
          >
            <FaBell />
          </button>
        </div>
      </div>

      {/* NOTIF DROPDOWN */}
      {notifOpen && (
        <div
          id="notif-dropdown"
          data-testid="notif-dropdown"
          className="absolute right-10 mt-2 w-64 bg-white shadow-lg rounded-xl p-3 z-50"
        >
          <p className="text-sm font-semibold mb-2">Notifications</p>
          <div className="text-sm text-gray-600 space-y-2">
            <p>📦 New order masuk</p>
            <p>👤 User baru daftar</p>
            <p>📊 Report siap</p>
          </div>
        </div>
      )}
    </header>
  );
}
