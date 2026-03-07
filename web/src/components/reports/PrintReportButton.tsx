"use client";

import { Button } from "@/components/ui/button";
import { FileText } from "@phosphor-icons/react";

export function PrintReportButton() {
  return (
    <Button size="sm" className="gap-2" onClick={() => window.print()}>
      <FileText className="text-lg" />
      Print / Save as PDF
    </Button>
  );
}
