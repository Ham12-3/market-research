"use client";

import { useState } from "react";
import { Pencil, Trash } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { ObjectiveForm } from "./ObjectiveForm";
import { deleteObjective } from "@/lib/project-actions";

type Objective = {
  id: string;
  title: string;
  description: string | null;
  sortOrder: number;
};

export function ObjectiveList({
  projectId,
  objectives,
}: {
  projectId: string;
  objectives: Objective[];
}) {
  const [editingId, setEditingId] = useState<string | null>(null);

  async function handleDelete(objectiveId: string) {
    if (!confirm("Remove this objective?")) return;
    await deleteObjective(projectId, objectiveId);
    setEditingId(null);
  }

  return (
    <div className="space-y-4">
      {objectives.length === 0 && editingId === null && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          No objectives yet. Add one below.
        </p>
      )}
      <ul className="space-y-2">
        {objectives.map((obj) => (
          <li
            key={obj.id}
            className="flex items-start justify-between gap-4 p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            {editingId === obj.id ? (
              <div className="flex-1 min-w-0">
                <ObjectiveForm
                  projectId={projectId}
                  objectiveId={obj.id}
                  defaultTitle={obj.title}
                  defaultDescription={obj.description}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2"
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <>
                <div className="min-w-0 flex-1">
                  <h4 className="font-medium text-slate-900 dark:text-white">
                    {obj.title}
                  </h4>
                  {obj.description && (
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      {obj.description}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setEditingId(obj.id)}
                    aria-label="Edit objective"
                  >
                    <Pencil className="text-lg" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                    aria-label="Delete objective"
                    onClick={() => handleDelete(obj.id)}
                  >
                    <Trash className="text-lg" />
                  </Button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
      {editingId === null && (
        <div className="p-4 rounded-lg border border-dashed border-slate-200 dark:border-slate-700">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            Add objective
          </p>
          <ObjectiveForm projectId={projectId} />
        </div>
      )}
    </div>
  );
}
