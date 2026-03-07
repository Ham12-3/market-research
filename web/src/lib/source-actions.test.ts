import { describe, it, expect, vi, beforeEach } from "vitest";
import { createSource, updateSource, deleteSource } from "./source-actions";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: vi.fn() }));
vi.mock("@/lib/auth", () => ({
  getSession: vi.fn(),
}));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    source: {
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

describe("source-actions", () => {
  beforeEach(() => {
    vi.mocked(getSession).mockResolvedValue({
      user: { id: "user-1", email: "test@example.com", name: "Test" },
      expires: "",
    });
    vi.mocked(prisma.source.create).mockResolvedValue({
      id: "src-1",
      title: "Test Source",
      type: null,
      url: null,
      metadata: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    vi.mocked(prisma.source.update).mockResolvedValue({
      id: "src-1",
      title: "Updated",
      type: null,
      url: null,
      metadata: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    vi.mocked(prisma.source.delete).mockResolvedValue({
      id: "src-1",
      title: "",
      type: null,
      url: null,
      metadata: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  });

  describe("createSource", () => {
    it("throws Unauthorized when no session", async () => {
      vi.mocked(getSession).mockResolvedValue(null);
      const form = new FormData();
      form.set("title", "A Source");
      await expect(createSource(form)).rejects.toThrow("Unauthorized");
      expect(prisma.source.create).not.toHaveBeenCalled();
    });

    it("throws when title is empty", async () => {
      const form = new FormData();
      form.set("title", "   ");
      await expect(createSource(form)).rejects.toThrow("Title is required");
      expect(prisma.source.create).not.toHaveBeenCalled();
    });

    it("calls prisma.source.create with trimmed title and optional fields", async () => {
      const form = new FormData();
      form.set("title", "  Gartner Report  ");
      form.set("type", "secondary");
      form.set("url", "https://example.com");
      form.set("metadata", "Notes");
      await createSource(form);
      expect(prisma.source.create).toHaveBeenCalledWith({
        data: {
          title: "Gartner Report",
          type: "secondary",
          url: "https://example.com",
          metadata: "Notes",
        },
      });
    });
  });

  describe("updateSource", () => {
    it("throws Unauthorized when no session", async () => {
      vi.mocked(getSession).mockResolvedValue(null);
      const form = new FormData();
      form.set("title", "Updated");
      await expect(updateSource("src-1", form)).rejects.toThrow("Unauthorized");
    });

    it("throws when title is empty", async () => {
      const form = new FormData();
      form.set("title", "");
      await expect(updateSource("src-1", form)).rejects.toThrow("Title is required");
    });

    it("calls prisma.source.update with data", async () => {
      const form = new FormData();
      form.set("title", "New Title");
      form.set("type", "document");
      await updateSource("src-1", form);
      expect(prisma.source.update).toHaveBeenCalledWith({
        where: { id: "src-1" },
        data: {
          title: "New Title",
          type: "document",
          url: null,
          metadata: null,
        },
      });
    });
  });

  describe("deleteSource", () => {
    it("throws Unauthorized when no session", async () => {
      vi.mocked(getSession).mockResolvedValue(null);
      await expect(deleteSource("src-1")).rejects.toThrow("Unauthorized");
      expect(prisma.source.delete).not.toHaveBeenCalled();
    });

    it("calls prisma.source.delete", async () => {
      await deleteSource("src-1");
      expect(prisma.source.delete).toHaveBeenCalledWith({ where: { id: "src-1" } });
    });
  });
});
