import AdminLayout from "../../../layouts/AdminLayout";

export default function HomeAdmin() {
  const admin = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div id="dashboard-page" data-testid="dashboard-page">
      <h1 className="text-2xl font-bold mb-4">
        Welcome, {admin.fullname || "Admin"}
      </h1>

      <p className="text-gray-600">
        Ini akan kita ubah jadi dashboard seperti cards, chart, dll
      </p>
    </div>
  );
}