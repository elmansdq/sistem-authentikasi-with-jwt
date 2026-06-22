import { useState } from "react";
import Alert from "../../auth/components/Alert";
import { api } from "../../../services/api";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showAlert = (type: "success" | "error", message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 4000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await api.post("/auth/forgot-password", {
        email,
      });

      const data = response.data;

      if (data.success) {
        showAlert("success", "Link reset password berhasil dikirim");
      } else {
        showAlert("error", data.message);
      }
    } catch {
      showAlert("error", "Terjadi kesalahan server");
    } finally {
      setLoading(false);
    }
  };

  const ACCENT = "#1BC815";

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <div className="w-full max-w-md">
        {/* CARD */}
        <div className="rounded-2xl bg-white/90 backdrop-blur-xl shadow-xl px-8 py-10">
          <form
            id="forgot-password-form"
            data-testid="forgot-password-form"
            onSubmit={handleSubmit}
          >
            <h1 className="text-2xl font-semibold mb-6 text-center">
              Forgot Password
            </h1>

            {/* EMAIL INPUT */}
            <input
              id="forgot-password-email"
              data-testid="forgot-password-email-input"
              type="email"
              placeholder="Masukkan Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-xl px-4 py-3"
            />

            {/* SUBMIT BUTTON */}
            <button
              id="forgot-password-submit"
              data-testid="forgot-password-submit-button"
              type="submit"
              disabled={loading}
              className="w-full mt-4 rounded-xl py-3 font-medium text-black cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
