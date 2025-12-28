//auth store manages user authentication state across the application using pinia
import { ref } from "vue";
import authService from "@/services/auth";
import type { User } from "@/types";
import axios from "axios";

//tracks if user is currently logged in
export const isLoggedIn = ref(false);
//stores current logged in user object with id username email and role
export const user = ref<User | null>(null);
//tracks loading state to prevent race conditions during auth checks
export const isLoading = ref(true); // Start as true to prevent race condition
//flag to ensure auth check has run at least once on app load
export const hasCheckedAuth = ref(false);

//checkauth verifies if user session is still valid on app load by fetching their profile
export const checkAuth = async (): Promise<void> => {
  isLoading.value = true;
  try {
    //fetch user profile from backend session
    const response = await authService.getProfile();
    isLoggedIn.value = true;
    user.value = {
      id: response.id,
      username: response.username,
      email: response.email,
      role: response.role as "admin" | "dm" | "player",
    };
  } catch (error) {
    //401 means session expired or user logged out; clear auth state
    if (axios.isAxiosError(error) && error.response && error.response.status === 401) {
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

//login authenticates user with username and password and stores session
export const login = async (username: string, password: string): Promise<void> => {
  isLoading.value = true;
  try {
    //attempt login via auth service which sets session cookie
    const response = await authService.login(username, password);
    isLoggedIn.value = true;
    user.value = response.user;
  } catch (error) {
    //on failure clear auth state so user can retry
    isLoggedIn.value = false;
    user.value = null;
    throw error;
  } finally {
    isLoading.value = false;
  }
};

//register creates new user account and automatically logs them in
export const register = async (
  username: string,
  email: string,
  password: string,
  role: "player" | "dm" = "player"
): Promise<void> => {
  isLoading.value = true;
  try {
    //create account and receive session from backend
    const response = await authService.register(username, email, password, role);
    isLoggedIn.value = true;
    user.value = response.user;
  } catch (error) {
    //on failure clear auth state so user can retry
    isLoggedIn.value = false;
    user.value = null;
    throw error;
  } finally {
    isLoading.value = false;
    //logout destroys user session on backend and clears local auth state
  }
};

export const logout = async (): Promise<void> => {
  await authService.logout();
  isLoggedIn.value = false;
  user.value = null;
};
