//user service handles user profile related API operations
import axios from "axios";
import type { User } from "@/types";

interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: string;
}

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
const BASE_URL = `${API_BASE}/api/users`;

//get current logged in users profile information
const getProfile = async (): Promise<UserProfile> => {
  const response = await axios.get(`${BASE_URL}/me`);
  return response.data;
};

//update current users profile with new username and/or email
const updateProfile = async (username?: string, email?: string): Promise<UserProfile> => {
  const response = await axios.put(`${BASE_URL}/me`, {
    username,
    email,
  });
  return response.data.user;
};

export default {
  getProfile,
  updateProfile,
};
