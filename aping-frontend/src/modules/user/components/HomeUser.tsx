import React from "react";

export default function HomeUser() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard User</h1>
      <p className="text-gray-700 mb-2">
        Selamat datang, <strong>{user.fullname || "User"}</strong>!
      </p>
      <p className="text-gray-500">Email: {user.email || "-"}</p>
    </div>
  );
}