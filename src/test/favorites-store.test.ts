import { beforeEach, describe, expect, it, vi } from "vitest";

function readStored(): string[] {
  return JSON.parse(localStorage.getItem("nido:favorites") ?? "[]") as string[];
}

beforeEach(() => {
  localStorage.clear();
  vi.resetModules();
});

describe("favorites store", () => {
  it("adds a favorite to the front of the list", async () => {
    const { toggleFavorite } = await import("@/lib/favorites-store");
    toggleFavorite("marais-studio");
    toggleFavorite("lyon-t2");

    expect(readStored()).toEqual(["lyon-t2", "marais-studio"]);
  });

  it("removes an existing favorite", async () => {
    const { toggleFavorite } = await import("@/lib/favorites-store");
    toggleFavorite("marais-studio");
    toggleFavorite("marais-studio");

    expect(readStored()).toEqual([]);
  });

  it("clears every favorite", async () => {
    const { toggleFavorite, clearFavorites } = await import("@/lib/favorites-store");
    toggleFavorite("a");
    toggleFavorite("b");

    clearFavorites();

    expect(readStored()).toEqual([]);
  });

  it("ignores malformed storage values", async () => {
    localStorage.setItem("nido:favorites", JSON.stringify(["ok", 3, null]));
    const { toggleFavorite } = await import("@/lib/favorites-store");
    toggleFavorite("nouveau");

    expect(readStored()).toEqual(["nouveau", "ok"]);
  });
});
