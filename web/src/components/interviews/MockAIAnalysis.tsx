"use client";

import { Card, CardContent } from "@/components/ui/card";
import { MagicWand, Lightbulb, Quotes } from "@phosphor-icons/react";

type Props = {
  hasTranscript: boolean;
  projectName?: string;
};

const MOCK_THEMES = [
  "Competitive dynamics and pricing",
  "Regulatory and compliance",
  "Growth drivers and headwinds",
];

const MOCK_QUOTES = [
  "Key competitors are shifting towards subscription models. Expect a 15% revenue impact if current pricing is maintained.",
  "Regulatory hurdles in EU markets have come up in several conversations. Recommend secondary compliance review.",
];

export function MockAIAnalysis({ hasTranscript, projectName }: Props) {
  if (!hasTranscript) {
    return (
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <MagicWand className="text-amber-500 text-xl" weight="fill" />
            AI analysis
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Upload a transcript to see AI-generated themes and insights here.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <MagicWand className="text-amber-500 text-xl" weight="fill" />
          AI analysis
          <span className="ml-2 text-xs font-normal text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded">
            Mock
          </span>
        </h3>

        <div>
          <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-2">
            <Lightbulb className="text-primary" size={18} />
            Key themes
          </h4>
          <ul className="space-y-1.5">
            {MOCK_THEMES.map((theme) => (
              <li
                key={theme}
                className="text-sm text-slate-600 dark:text-slate-400 pl-6"
              >
                {theme}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-2">
            <Quotes className="text-primary" size={18} />
            Key quotes
          </h4>
          <ul className="space-y-3">
            {MOCK_QUOTES.map((quote, i) => (
              <li
                key={i}
                className="text-sm text-slate-600 dark:text-slate-400 pl-6 border-l-2 border-primary/20 py-1"
              >
                &ldquo;{quote}&rdquo;
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Full AI analysis pipeline will be wired in a future release.
        </p>
      </CardContent>
    </Card>
  );
}
