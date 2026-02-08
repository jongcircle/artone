import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import EventTypeBadge, {
  getEventTypeLabel,
  getEventTypeConfig,
} from "@/components/EventTypeBadge";
import type { EventType } from "@/lib/types";

describe("getEventTypeLabel", () => {
  it("returns correct Korean labels for each event type", () => {
    const expected: Record<EventType, string> = {
      exhibition: "전시",
      classic_concert: "클래식",
      opera: "오페라",
      musical: "뮤지컬",
      theater: "연극",
      other: "기타",
    };

    for (const [type, label] of Object.entries(expected)) {
      expect(getEventTypeLabel(type as EventType)).toBe(label);
    }
  });
});

describe("getEventTypeConfig", () => {
  it("returns label and color for each event type", () => {
    const config = getEventTypeConfig("exhibition");
    expect(config).toHaveProperty("label", "전시");
    expect(config).toHaveProperty("color");
    expect(config.color).toContain("pink");
  });
});

describe("EventTypeBadge component", () => {
  it("renders the correct label text", () => {
    render(<EventTypeBadge type="opera" />);
    expect(screen.getByText("오페라")).toBeInTheDocument();
  });

  it("applies the correct color class", () => {
    const { container } = render(<EventTypeBadge type="classic_concert" />);
    const badge = container.querySelector("span");
    expect(badge).toHaveClass("bg-indigo-100");
    expect(badge).toHaveClass("text-indigo-800");
  });
});
