import React from "react";
import { BudgetBreakdown } from "../types";
import { Wallet, Coins, PiggyBank, ArrowUpRight } from "lucide-react";

interface BudgetMeterProps {
  userLimit: number;
  breakdown: BudgetBreakdown;
}

export const BudgetMeter: React.FC<BudgetMeterProps> = ({ userLimit, breakdown }) => {
  const ratio = (breakdown.estimatedTotal / userLimit) * 100;

  const getMeterColor = () => {
    if (ratio < 80) return "bg-accent-green";
    if (ratio <= 100) return "bg-accent-amber";
    return "bg-accent-coral";
  };

  const getFeasibilityStyles = (feas: string) => {
    switch (feas) {
      case "Well within budget":
        return "text-accent-green bg-accent-green/5 border-accent-green/20";
      case "On budget":
        return "text-accent-amber bg-accent-amber/5 border-accent-amber/20";
      default:
        return "text-accent-coral bg-accent-coral/5 border-accent-coral/20";
    }
  };

  return (
    <div className="bg-bg-surface border border-border-default rounded-2xl p-6 shadow-xl">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-border-subtle pb-4 mb-5">
        <div>
          <h3 className="text-lg font-serif font-bold text-text-primary flex items-center gap-2">
            <Wallet className="w-5 h-5 text-accent-amber" /> Budget feasibility analysis
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            Realtime pricing cost assessment of daily cooking items in INR (₹)
          </p>
        </div>

        {/* Status Badge */}
        <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider self-start sm:self-center ${getFeasibilityStyles(breakdown.feasibility)}`}>
          {breakdown.feasibility}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Meter Radial Progress */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center text-xs text-text-muted font-mono uppercase tracking-wider">
            <span>Estimated Cost: ₹{breakdown.estimatedTotal}</span>
            <span>Budget Limit: ₹{userLimit}</span>
          </div>

          <div className="w-full h-4 bg-bg-base border border-border-subtle rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${getMeterColor()}`}
              style={{ width: `${Math.min(ratio, 100)}%` }}
            />
          </div>

          <div className="flex justify-between text-[11px] text-text-muted font-mono leading-none">
            <span>₹0 spent</span>
            <span>{Math.round(ratio)}% of your limit consumed</span>
            <span>₹{userLimit} goal</span>
          </div>

          {/* Saffron Savings tip block */}
          <div className="p-4 rounded-xl border border-border-subtle bg-bg-base/50 flex gap-3 items-start mt-4">
            <PiggyBank className="w-5 h-5 text-accent-amber shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">
                Mise Saver Recommendation:
              </h4>
              <p className="text-xs text-text-secondary italic mt-1 leading-relaxed">
                "{breakdown.savingTip}"
              </p>
            </div>
          </div>
        </div>

        {/* Breakdown table list */}
        <div className="bg-bg-base border border-border-subtle rounded-xl p-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-border-subtle pb-1.5 flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-accent-amber" /> Cost Breakdown
            </h4>

            <div className="space-y-2 text-sm text-text-secondary">
              <div className="flex justify-between items-center">
                <span>Breakfast:</span>
                <span className="font-mono text-xs text-text-primary">₹{breakdown.breakdown.breakfast}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Lunch:</span>
                <span className="font-mono text-xs text-text-primary">₹{breakdown.breakdown.lunch}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Dinner:</span>
                <span className="font-mono text-xs text-text-primary">₹{breakdown.breakdown.dinner}</span>
              </div>
            </div>
          </div>

          {/* Footnotes */}
          <div className="border-t border-border-subtle pt-3 mt-4 flex justify-between items-center text-xs text-text-primary font-bold">
            <span>Estimated Total:</span>
            <span className="text-base text-accent-green font-mono">₹{breakdown.estimatedTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetMeter;
