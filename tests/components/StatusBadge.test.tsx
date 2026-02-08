import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import StatusBadge from "@/components/StatusBadge";
import type { EventStatus } from "@/lib/types";

describe("StatusBadge component", () => {
  const statusLabels: Record<EventStatus, string> = {
    draft: "초안",
    published: "공개",
    archived: "보관",
  };

  it.each(Object.entries(statusLabels))(
    "renders correct label for status '%s'",
    (status, expectedLabel) => {
      render(<StatusBadge status={status as EventStatus} />);
      expect(screen.getByText(expectedLabel)).toBeInTheDocument();
    }
  );

  it("applies green styling for published status", () => {
    const { container } = render(<StatusBadge status="published" />);
    const badge = container.querySelector("span");
    expect(badge).toHaveClass("bg-green-100");
    expect(badge).toHaveClass("text-green-800");
  });

  it("applies gray styling for draft status", () => {
    const { container } = render(<StatusBadge status="draft" />);
    const badge = container.querySelector("span");
    expect(badge).toHaveClass("bg-gray-100");
    expect(badge).toHaveClass("text-gray-800");
  });
});
