qimport { describe, it, expect, beforeEach } from "vitest";
import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { isLoggedIn, user, checkAuth, login, logout } from "@/stores/auth";

const mock = new MockAdapter(axios);

describe("auth store", () => {
  beforeEach(() => {
    mock.reset();
    isLoggedIn.value = false;
    user.value = null;
  });

  it("starts logged out", () => {
    expect(isLoggedIn.value).toBe(false);
    expect(user.value).toBeNull();
  });

  it("login sets user", async () => {
    mock.onPost("/api/auth/login").reply(200, {
      message: "ok",
      user: { id: "u1", username: "tester", email: "t@e.com", role: "player" },
    });
    await login("tester", "secret");
    expect(isLoggedIn.value).toBe(true);
    expect(user.value?.username).toBe("tester");
  });

  it("logout clears user", async () => {
    mock.onPost("/api/auth/logout").reply(200);
    await logout();
    expect(isLoggedIn.value).toBe(false);
    expect(user.value).toBeNull();
  });

  it("checkAuth sets user if session valid", async () => {
    mock.onGet("/api/auth/me").reply(200, {
      id: "u1",
      username: "sessionUser",
      email: "s@e.com",
      role: "player",
    });
    await checkAuth();
    expect(isLoggedIn.value).toBe(true);
    expect(user.value?.username).toBe("sessionUser");
  });

  it("checkAuth leaves logged out if 401", async () => {
    mock.onGet("/api/auth/me").reply(401);
    await checkAuth();
    expect(isLoggedIn.value).toBe(false);
    expect(user.value).toBeNull();
  });
});
