import { describe, it, expect, vi } from "vitest";

vi.mock("next-auth", () => ({ getServerSession: vi.fn() }));
vi.mock("@/lib/auth-options", () => ({ authOptions: {} }));

import { hasMinimumRole } from "./auth";

describe("hasMinimumRole", () => {
  it("allows same role", () => {
    expect(hasMinimumRole("admin", "admin")).toBe(true);
    expect(hasMinimumRole("analyst", "analyst")).toBe(true);
    expect(hasMinimumRole("client", "client")).toBe(true);
  });

  it("allows higher role than required", () => {
    expect(hasMinimumRole("admin", "analyst")).toBe(true);
    expect(hasMinimumRole("admin", "client")).toBe(true);
    expect(hasMinimumRole("analyst", "reviewer")).toBe(true);
    expect(hasMinimumRole("analyst", "client")).toBe(true);
  });

  it("rejects lower role than required", () => {
    expect(hasMinimumRole("client", "admin")).toBe(false);
    expect(hasMinimumRole("reviewer", "analyst")).toBe(false);
    expect(hasMinimumRole("analyst", "admin")).toBe(false);
  });

  it("role order: client < reviewer < analyst < admin", () => {
    expect(hasMinimumRole("reviewer", "client")).toBe(true);
    expect(hasMinimumRole("client", "reviewer")).toBe(false);
  });
});
