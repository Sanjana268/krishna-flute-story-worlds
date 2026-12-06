import { describe, expect, it } from "vitest";
import { divasyaAdventures } from "@/components/divasya/divasya-adventures";

describe("Divasya adventure navigation", () => {
  it("unites Gita and Krishna wisdom under a single destination", () => {
    expect(divasyaAdventures.filter((adventure) => adventure.destination === "mahabharata")).toHaveLength(1);
    expect(divasyaAdventures.find((adventure) => adventure.id === "wisdom")?.destination).toBe("mahabharata");
    expect(divasyaAdventures.map((adventure) => adventure.destination)).toEqual([
      "mahabharata", "games", "ancient-india", "stories", "garden",
    ]);
  });
});