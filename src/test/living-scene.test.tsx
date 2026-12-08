import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import { LivingWorld, SceneBackdrop } from "@/components/divasya/LivingScene";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("Living scene motion controls", () => {
  function preference(reduce: boolean) {
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: reduce, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  }
  it("pauses the film and allows the visitor to resume it", () => {
    preference(false);
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
    render(<LivingWorld><SceneBackdrop image="scene.jpg" video="film.mp4" /></LivingWorld>);
    expect(play).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Pause motion" }));
    expect(pause).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Resume motion" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Resume motion" }));
    expect(play).toHaveBeenCalledTimes(2);
  });
  it("does not play a film when reduced motion is requested", () => {
    preference(true);
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
    render(<LivingWorld><SceneBackdrop image="scene.jpg" video="film.mp4" /></LivingWorld>);
    expect(play).not.toHaveBeenCalled();
    expect(pause).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Reduced motion" })).toBeDisabled();
  });
});