import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Alert from "../../auth/components/Alert";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { api } from "../../../services/api";

export default function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const showAlert = (type: "success" | "error", message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 4000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password) {
      showAlert("error", "Password tidak boleh kosong");
      return;
    }

    if (!token) {
      showAlert("error", "Token reset password tidak ditemukan");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/reset-password", {
        token,
        password,
      });

      const data = response.data;

      if (data.success) {
        showAlert("success", "Password berhasil diubah");
        setPassword("");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        showAlert("error", data.message || "Gagal mereset password");
      }
    } catch {
      showAlert("error", "Terjadi kesalahan server");
    } finally {
      setLoading(false);
    }
  };

  const ACCENT = "#1BC815";

  return (
    <div className="w-full max-w-md mx-auto flex flex-col justify-center min-h-screen">
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <div className="rounded-2xl bg-white/90 backdrop-blur-xl shadow-xl px-8 py-10">
        <h1 className="text-2xl font-semibold text-gray-800 text-center mb-4">
          Reset Password
        </h1>

        <form
          id="reset-password-form"
          data-testid="reset-password-form"
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {/* PASSWORD */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Password Baru
            </label>

            <div
              className="flex items-center rounded-xl border px-4 py-3 bg-gray-50"
              style={{ borderColor: "#e5e7eb" }}
            >
              <input
                id="new-password"
                data-testid="new-password-input"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full bg-transparent outline-none cursor-text"
              />

              <button
                id="toggle-reset-password"
                data-testid="toggle-reset-password-button"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer flex items-center justify-center"
                style={{ color: ACCENT }}
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
          </div>

          {/* SUBMIT */}
          <button
            id="reset-password-submit"
            data-testid="reset-password-submit-button"
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-3 text-sm font-medium text-black cursor-pointer disabled:opacity-50"
            style={{ backgroundColor: ACCENT }}
          >
            {loading ? "Updating..." : "Reset Password"}
          </button>

          {/* BACK TO LOGIN */}
          <div className="text-center text-sm mt-4">
            <a
              id="back-to-login"
              data-testid="back-to-login-link"
              href="/login"
              className="font-medium hover:underline"
              style={{ color: ACCENT }}
            >
              Back to Login
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
