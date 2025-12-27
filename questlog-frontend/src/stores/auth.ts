import { ref } from "vue";
import authService from "@/services/auth";
import type { User } from "@/types";
import axios from "axios";

export const isLoggedIn = ref(false);
export const user = ref<User | null>(null);
export const isLoading = ref(true); // Start as true to prevent race condition
export const hasCheckedAuth = ref(false);

export const checkAuth = async (): Promise<void> => {
  isLoading.value = true;
  try {
    const response = await authService.getProfile();
    isLoggedIn.value = true;
    user.value = {
      id: response.id,
      username: response.username,
      email: response.email,
      role: response.role as "admin" | "dm" | "player",
    };
  } catch (error) {
    if (error instanceof axios.AxiosError && error.response && error.response.status === 401) {
      // Unauthorized, user is not logged in
      isLoggedIn.value = false;
      user.value = null;
    } else {
      throw error;
    }
  } finally {
    isLoading.value = false;
    hasCheckedAuth.value = true;
  }
};

export const login = async (username: string, password: string): Promise<void> => {
  isLoading.value = true;
  try {
    const response = await authService.login(username, password);
    isLoggedIn.value = true;
    user.value = response.user;
  } catch (error) {
    isLoggedIn.value = false;
    user.value = null;
    throw error;
  } finally {
    isLoading.value = false;
  }
};

export const register = async (
  username: string,
  email: string,
  password: string,
  role: "player" | "dm" = "player"
): Promise<void> => {
  isLoading.value = true;
  try {
    const response = await authService.register(username, email, password, role);
    isLoggedIn.value = true;
    user.value = response.user;
  } catch (error) {
    isLoggedIn.value = false;
    user.value = null;
    throw error;
  } finally {
    isLoading.value = false;
  }
};

export const logout = async (): Promise<void> => {
  await authService.logout();
  isLoggedIn.value = false;
  user.value = null;
};
