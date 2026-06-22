import { useState } from "react";
import { login as loginService } from "../../../services/auth.service";

export function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      const res = await loginService({ email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      return {
        success: true,
        message: "Login success",
        role: res.data.user.role,
      };
    } catch (err: any) {
      return {
        success: false,
        message: err?.response?.data?.message || err?.message || "Login failed",
      };
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setEmail("");
    setPassword("");
  };

  return {
    email,
    password,
    loading,
    setEmail,
    setPassword,
    handleLogin,
    reset,
  };
}
