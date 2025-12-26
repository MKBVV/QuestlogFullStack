import axios from "axios";
import type { User } from "@/types";

interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: string;
}

const BASE_URL = "/api/users";

const getProfile = async (): Promise<UserProfile> => {
  const response = await axios.get(`${BASE_URL}/me`);
  return response.data;
};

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
