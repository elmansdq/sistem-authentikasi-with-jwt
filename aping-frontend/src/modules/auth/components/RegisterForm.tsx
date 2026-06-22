import googleLogo from "../../../assets/google.png";
import { FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { useState, useRef } from "react";
import { GoogleLogin } from "@react-oauth/google";
import Alert from "../../auth/components/Alert";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../../../services/api";


interface RegisterFormProps {
  fullname: string;
  email: string;
  password: string;
  loading: boolean;

  setFullname: (value: string) => void;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;

  onSubmit: () => Promise<{ success: boolean; message?: string }>;
}

export default function RegisterForm({
  fullname,
  email,
  password,
  loading,
  setFullname,
  setEmail,
  setPassword,
  onSubmit,
}: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const googleContainerRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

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
            <FaUser size={20} />
          </div>

          <h1 className="text-2xl font-semibold text-gray-800">Welcome</h1>

          <p className="text-sm text-gray-500 mt-1">
            Create an account to get started
          </p>
        </div>

        {/* FORM */}
        <form
          id="register-form"
          data-testid="register-form"
          onSubmit={async (e) => {
            e.preventDefault();

            try {
              const res = await onSubmit();

              if (res?.success) {
                showAlert(
                  "success",
                  res.message
                    ? `${res.message} - Silahkan login`
                    : "Account created successfully - Silahkan login",
                );

                setFullname("");
                setEmail("");
                setPassword("");

                setTimeout(() => {
                  navigate("/login");
                }, 1000);
              } else {
                showAlert("error", res?.message || "Register failed");
              }
            } catch {
              showAlert("error", "Something went wrong");
            }
          }}
          className="space-y-4"
        >
          {/* FULLNAME */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              id="fullname"
              data-testid="fullname-input"
              type="text"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="Enter username"
              className="w-full rounded-xl border px-4 py-3 bg-gray-50 outline-none cursor-text"
              style={{ borderColor: "#e5e7eb" }}
              onFocus={(e) => (e.currentTarget.style.borderColor = ACCENT)}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#e5e7eb")}
            />
          </div>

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
          </div>

          {/* SUBMIT */}
          <button
            id="register-submit"
            data-testid="register-submit-button"
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-3 text-sm font-medium text-black cursor-pointer disabled:opacity-50"
            style={{ backgroundColor: ACCENT }}
          >
            {loading ? "Creating account..." : "Create account"}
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
                    showAlert(
                      "success",
                      "Account created successfully - Silahkan login",
                    );

                    setTimeout(() => {
                      navigate("/login");
                    }, 1000);
                  } else {
                    showAlert(
                      "error",
                      data.message || "Google registration failed",
                    );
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
              id="google-register"
              data-testid="google-register-button"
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
              Create account with Google
            </button>
          </div>

          {/* LOGIN LINK */}
          <div className="text-center text-sm mt-4">
            <span className="text-gray-500">Already have an account? </span>
            <Link
              id="login-link"
              data-testid="login-link"
              to="/login"
              className="font-medium hover:underline"
              style={{ color: ACCENT }}
            >
              Log in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
