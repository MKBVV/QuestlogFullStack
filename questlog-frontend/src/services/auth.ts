import axios from "axios";
import type { User } from "@/types";

interface LoginResponse {
  message: string;
  user: User;
}

interface RegisterResponse {
  message: string;
  user: User;
}

interface ProfileResponse {
  id: string;
  username: string;
  email: string;
  role: string;
}

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const BASE_URL = `${API_BASE}/api/auth`;

const login = async (username: string, password: string): Promise<LoginResponse> => {
  const response = await axios.post(`${BASE_URL}/login`, {
    username,
    password,
  });
  return response.data;
};

const register = async (
  username: string,
  email: string,
  password: string,
  role: "player" | "dm" = "player"
): Promise<RegisterResponse> => {
  const response = await axios.post(`${BASE_URL}/register`, {
    username,
    email,
    password,
    role,
  });
  return response.data;
};

const getProfile = async (): Promise<ProfileResponse> => {
  try {
    const response = await axios.get(`${BASE_URL}/me`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      throw error;
    }
    throw error;
  }
};

const logout = async (): Promise<void> => {
  await axios.post(`${BASE_URL}/logout`);
};

export default { login, register, getProfile, logout };
