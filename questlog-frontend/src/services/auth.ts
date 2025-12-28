//auth service handles all authentication related API calls to the backend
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

//login endpoint authenticates user with username and password
const login = async (username: string, password: string): Promise<LoginResponse> => {
  const response = await axios.post(`${BASE_URL}/login`, {
    username,
    password,
  });
  return response.data;
};

//register endpoint creates a new user account with username email password and role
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

//getProfile retrieves the current logged in users profile information
const getProfile = async (): Promise<ProfileResponse> => {
  try {
    const response = await axios.get(`${BASE_URL}/me`);
    return response.data;
  } catch (error) {
    //re-throw auth errors for the caller to handle
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      throw error;
    }
    throw error;
  }
};

//logout endpoint clears the user session on the backend
const logout = async (): Promise<void> => {
  await axios.post(`${BASE_URL}/logout`);
};

export default { login, register, getProfile, logout };
