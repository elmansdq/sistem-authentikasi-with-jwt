import googleLogo from "../../../assets/google.png";
import { FaUser, FaEye, FaEyeSlash, FaSignInAlt } from "react-icons/fa";
import { useState, useRef } from "react";
import { GoogleLogin } from "@react-oauth/google";
import Alert from "../../auth/components/Alert";
import { Link } from "react-router-dom";
import { api } from "../../../services/api";

interface LoginFormProps {
  email: string;
  password: string;
  loading: boolean;

  setEmail: (value: string) => void;
  setPassword: (value: string) => void;

  onSubmit: () => Promise<{
    success: boolean;
    message?: string;
    role?: string;
  }>;
}

export default function LoginForm({
  email,
  password,
  loading,
  setEmail,
  setPassword,
  onSubmit,
}: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const googleContainerRef = useRef<HTMLDivElement>(null);

  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showAlert = (type: "success" | "error", message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 3000);
  };

  const ACCENT = "#1BC815";

  return (
    <div className="w-full max-w-md relative">
      {/* ALERT */}
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <div className="rounded-2xl bg-white/90 backdrop-blur-xl shadow-xl px-8 py-10">
        {/* HEADER */}
        <div className="text-center mb-8">
          <div
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white"
            style={{ backgroundColor: ACCENT }}
          >
            <FaSignInAlt size={20} />
          </div>

          <h1 className="text-2xl font-semibold text-gray-800">Welcome Back</h1>

          <p className="text-sm text-gray-500 mt-1">Login to your account</p>
        </div>

        {/* FORM */}
        <form
          id="login-form"
          data-testid="login-form"
          onSubmit={async (e) => {
            e.preventDefault();

            try {
              const res = await onSubmit();

              if (res?.success) {
                showAlert("success", res.message || "Login successful");

                setEmail("");
                setPassword("");

                setTimeout(() => {
                  if (res.role === "ADMIN") {
                    window.location.href = "/admin/home";
                  } else {
                    window.location.href = "/user/home";
                  }
                }, 1500);
              } else {
                showAlert("error", res?.message || "Login failed");
              }
            } catch {
              showAlert("error", "Something went wrong");
            }
          }}
          className="space-y-4"
        >
          {/* EMAIL */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              data-testid="email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full rounded-xl border px-4 py-3 bg-gray-50 outline-none cursor-text"
              style={{ borderColor: "#e5e7eb" }}
              onFocus={(e) => (e.currentTarget.style.borderColor = ACCENT)}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#e5e7eb")}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Password
            </label>

            <div
              className="flex items-center rounded-xl border px-4 py-3 bg-gray-50"
              style={{ borderColor: "#e5e7eb" }}
            >
              <input
                id="password"
                data-testid="password-input"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-transparent outline-none cursor-text"
              />

              <button
                id="toggle-password"
                data-testid="toggle-password-button"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer"
                style={{ color: ACCENT }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {/* LINK RESET PASSWORD */}
            <div className="text-right mt-1">
              <Link
                id="forgot-password-link"
                data-testid="forgot-password-link"
                to="/forgot-password"
                className="text-xs font-medium hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          {/* SUBMIT */}
          <button
            id="login-submit"
            data-testid="login-submit-button"
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-3 text-sm font-medium text-black cursor-pointer disabled:opacity-50"
            style={{ backgroundColor: ACCENT }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-xs text-gray-400">Or</p>

          {/* GOOGLE LOGIN HIDDEN */}
          <div
            ref={googleContainerRef}
            className="absolute opacity-0 pointer-events-none"
          >
            <GoogleLogin
              onSuccess={async (credentialResponse) => {
                try {
                  const response = await api.post("/auth/google", {
                    credential: credentialResponse.credential,
                  });

                  const data = response.data;

                  if (data.success) {
                    // simpan login seperti login biasa
                    localStorage.setItem("token", data.data.token);
                    localStorage.setItem("role", data.data.user.role);
                    localStorage.setItem(
                      "user",
                      JSON.stringify(data.data.user),
                    );

                    showAlert("success", "Login successful");

                    setTimeout(() => {
                      if (data.data.user.role === "ADMIN") {
                        window.location.href = "/admin/home";
                      } else {
                        window.location.href = "/user/home";
                      }
                    }, 1500);
                  } else {
                    showAlert("error", data.message || "Google login failed");
                  }
                } catch {
                  showAlert("error", "Something went wrong");
                }
              }}
              onError={() => {
                showAlert("error", "Google authentication failed");
              }}
            />
          </div>

          {/* GOOGLE BUTTON */}
          <div className="w-full flex">
            <button
              id="google-login"
              data-testid="google-login-button"
              type="button"
              onClick={() => {
                const btn = googleContainerRef.current?.querySelector(
                  '[role="button"]',
                ) as HTMLElement | null;

                btn?.click();
              }}
              className="w-full flex items-center justify-center gap-3 px-6 py-3 border rounded-2xl hover:bg-gray-50 transition cursor-pointer"
              style={{ borderColor: ACCENT }}
            >
              <img src={googleLogo} className="h-5 w-5" />
              Login with Google
            </button>
          </div>

          {/* REGISTER LINK */}
          <div className="text-center text-sm mt-4">
            <span className="text-gray-500">Don't have an account? </span>
            <a
              id="register-link"
              data-testid="register-link"
              href="/register"
              className="font-medium hover:underline"
              style={{ color: ACCENT }}
            >
              Sign up
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
