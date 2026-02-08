import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import LoadingSpinner from "@/components/LoadingSpinner";

describe("LoadingSpinner component", () => {
  it("renders without message by default", () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelector("div")).toBeTruthy();
    expect(screen.queryByRole("paragraph")).not.toBeInTheDocument();
  });

  it("renders a message when provided", () => {
    render(<LoadingSpinner message="Loading..." />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("applies medium size class by default", () => {
    const { container } = render(<LoadingSpinner />);
    const spinner = container.querySelector(".animate-spin");
    expect(spinner).toHaveClass("h-12", "w-12");
  });

  it("applies small size class when specified", () => {
    const { container } = render(<LoadingSpinner size="sm" />);
    const spinner = container.querySelector(".animate-spin");
    expect(spinner).toHaveClass("h-8", "w-8");
  });

  it("applies large size class when specified", () => {
    const { container } = render(<LoadingSpinner size="lg" />);
    const spinner = container.querySelector(".animate-spin");
    expect(spinner).toHaveClass("h-16", "w-16");
  });

  it("applies fullScreen wrapper when enabled", () => {
    const { container } = render(<LoadingSpinner fullScreen />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain("min-h-screen");
  });

  it("applies default wrapper when fullScreen is false", () => {
    const { container } = render(<LoadingSpinner />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain("py-12");
    expect(wrapper.className).not.toContain("min-h-screen");
  });
});
