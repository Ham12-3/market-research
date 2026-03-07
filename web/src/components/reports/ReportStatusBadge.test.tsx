import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ReportStatusBadge } from "./ReportStatusBadge";

describe("ReportStatusBadge", () => {
  it("shows Draft for draft status", () => {
    render(<ReportStatusBadge status="draft" />);
    expect(screen.getByText("Draft")).toBeInTheDocument();
  });

  it("shows Final for final status", () => {
    render(<ReportStatusBadge status="final" />);
    expect(screen.getByText("Final")).toBeInTheDocument();
  });

  it("shows Draft for unknown status (fallback)", () => {
    render(<ReportStatusBadge status="unknown" />);
    expect(screen.getByText("Draft")).toBeInTheDocument();
  });
});
