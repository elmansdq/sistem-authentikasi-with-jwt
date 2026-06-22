import { api } from "./api";
import type { RegisterPayload } from "../modules/auth/types/auth.type";

// REGISTER
export const register = async (payload: RegisterPayload) => {
  const response = await api.post("/auth/register", payload);
  return response.data;
};

// LOGIN PAYLOAD TYPE (kalau belum ada)
export type LoginPayload = {
  email: string;
  password: string;
};

// LOGIN
export const login = async (payload: LoginPayload) => {
  const response = await api.post("/auth/login", payload);
  return response.data;
};
