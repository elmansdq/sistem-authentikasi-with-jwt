import { useState } from "react";
import { register as registerService } from "../../../services/auth.service";

export function useRegister() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showAlert = (type: "success" | "error", message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 3000);
  };

  const handleRegister = async () => {
    try {
      setLoading(true);

      const res = await registerService({ fullname, email, password });

      return {
        success: true,
        message: "Register success",
        data: res,
      };
    } catch (err: any) {
      return {
        success: false,
        message: err?.response?.data?.message || "Register failed",
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    fullname,
    email,
    password,
    loading,
    setFullname,
    setEmail,
    setPassword,
    handleRegister,
    alert,
  };
}
