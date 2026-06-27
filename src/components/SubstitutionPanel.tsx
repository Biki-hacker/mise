import React from "react";
import { Substitution } from "../types";
import { ArrowRight, Sparkles, Repeat } from "lucide-react";

interface SubstitutionPanelProps {
  substitutions: Substitution[];
}

export const SubstitutionPanel: React.FC<SubstitutionPanelProps> = ({ substitutions }) => {
  if (!substitutions || substitutions.length === 0) {
    return (
      <div className="bg-bg-surface border border-border-default rounded-2xl p-6 text-center shadow-xl">
        <p className="text-sm text-text-muted font-mono uppercase tracking-wider">
          No ingredient substitutions recommended for this plan
        </p>
      </div>
    );
  }

  return (
    <div className="bg-bg-surface border border-border-default rounded-2xl p-6 shadow-xl">
      <div className="mb-5 border-b border-border-subtle pb-4">
        <h3 className="text-lg font-serif font-bold text-text-primary flex items-center gap-2">
          <Repeat className="w-5 h-5 text-accent-amber" /> Smart Ingredient Substitutions
        </h3>
        <p className="text-xs text-text-muted mt-0.5">
          Leftovers swap suggestions, calorie adaptations, or diet-specific replacements
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {substitutions.map((sub, i) => (
          <div
            key={i}
            className="bg-bg-base border border-border-subtle hover:border-text-muted p-4 rounded-xl flex flex-col justify-between transition-all duration-300"
          >
            {/* Upper category tags */}
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-mono uppercase tracking-wider text-accent-amber bg-accent-amber/5 border border-accent-amber/15 px-2 py-0.5 rounded">
                Swap Category: {sub.catersTo}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted bg-bg-elevated px-2 py-0.5 rounded border border-border-subtle">
                Applies to: {sub.meal}
              </span>
            </div>

            {/* Replacement arrow flow */}
            <div className="flex items-center gap-3.5 mb-3.5">
              <div className="bg-bg-elevated px-3 py-2 border border-border-subtle rounded-lg text-sm text-text-secondary line-through max-w-[45%] truncate">
                {sub.original}
              </div>
              <ArrowRight className="w-4 h-4 text-accent-amber shrink-0 animate-pulse" />
              <div className="bg-accent-amber/10 text-accent-amber border border-accent-amber/20 px-3 py-2 rounded-lg text-sm font-semibold max-w-[45%] truncate flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent-amber shrink-0" />
                {sub.substitute}
              </div>
            </div>

            {/* Explanation reasoning details */}
            <p className="text-xs text-text-secondary leading-normal italic pl-2 border-l border-border-default">
              "{sub.reason}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubstitutionPanel;
