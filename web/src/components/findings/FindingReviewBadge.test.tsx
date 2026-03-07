import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FindingReviewBadge } from "./FindingReviewBadge";

describe("FindingReviewBadge", () => {
  it("shows Draft when reviewState is draft", () => {
    render(<FindingReviewBadge reviewState="draft" />);
    expect(screen.getByText("Draft")).toBeInTheDocument();
  });

  it("shows Approved when reviewState is approved", () => {
    render(<FindingReviewBadge reviewState="approved" />);
    expect(screen.getByText("Approved")).toBeInTheDocument();
  });

  it("shows Rejected when reviewState is rejected", () => {
    render(<FindingReviewBadge reviewState="rejected" />);
    expect(screen.getByText("Rejected")).toBeInTheDocument();
  });

  it("shows Draft when reviewState is null", () => {
    render(<FindingReviewBadge reviewState={null} />);
    expect(screen.getByText("Draft")).toBeInTheDocument();
  });

  it("shows Draft for unknown state (fallback)", () => {
    render(<FindingReviewBadge reviewState="unknown" />);
    expect(screen.getByText("Draft")).toBeInTheDocument();
  });
});
