import { describe, it, expect } from "vitest";
import { loginSchema, registerSchema } from "@/schemas/auth";

describe("auth schemas", () => {
  it("login accepts valid input", () => {
    const result = loginSchema.safeParse({ username: "tester", password: "secret" });
    expect(result.success).toBe(true);
  });

  it("login rejects empty password", () => {
    const result = loginSchema.safeParse({ username: "tester", password: "" });
    expect(result.success).toBe(false);
  });

  it("register accepts valid input", () => {
    const data = {
      username: "tester",
      email: "t@example.com",
      password: "Password1",
      confirmPassword: "Password1",
      role: "player" as const,
    };
    const result = registerSchema.safeParse(data);
    expect(result.success).toBe(true);
  });

  it("register rejects mismatched passwords", () => {
    const result = registerSchema.safeParse({
      username: "tester",
      email: "t@example.com",
      password: "Password1",
      confirmPassword: "Password2",
      role: "player",
    });
    expect(result.success).toBe(false);
  });
});
