"use client";

import { useState } from "react";
import { Pencil, Trash, DotsSixVertical } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { SectionForm } from "./SectionForm";
import { deleteSection } from "@/lib/report-actions";
import { useTransition } from "react";

type Section = {
  id: string;
  title: string;
  content: string;
  sortOrder: number;
};

export function SectionCard({
  reportId,
  section,
}: {
  reportId: string;
  section: Section;
}) {
  const [editing, setEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm(`Remove section "${section.title}"?`)) return;
    startTransition(() => {
      deleteSection(reportId, section.id);
    });
  }

  if (editing) {
    return (
      <div className="p-4 rounded-xl border-2 border-primary/30 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
        <SectionForm
          reportId={reportId}
          sectionId={section.id}
          defaultTitle={section.title}
          defaultContent={section.content}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="group flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
      <div className="flex flex-col gap-1 shrink-0 pt-0.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
        <DotsSixVertical className="text-xl" weight="bold" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {section.title}
        </h3>
        {section.content ? (
          <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm whitespace-pre-wrap leading-relaxed">
            {section.content}
          </p>
        ) : (
          <p className="mt-2 text-slate-400 dark:text-slate-500 text-sm italic">
            No content yet.
          </p>
        )}
      </div>
      <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="sm"
          className="text-slate-500 hover:text-primary"
          onClick={() => setEditing(true)}
        >
          <Pencil className="text-lg" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-slate-500 hover:text-red-600"
          onClick={handleDelete}
          disabled={isPending}
        >
          <Trash className="text-lg" />
        </Button>
      </div>
    </div>
  );
}
