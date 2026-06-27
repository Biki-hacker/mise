import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { MealCard } from "../components/MealCard";
import { GroceryList } from "../components/GroceryList";
import { SubstitutionPanel } from "../components/SubstitutionPanel";
import { BudgetMeter } from "../components/BudgetMeter";
import { SkeletonLoader } from "../components/SkeletonLoader";
import { ArrowLeft, Share2, Users, Calendar, ChefHat, MessageSquare, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export const Plan: React.FC = () => {
  const { activePlan, setActivePlan, setActiveTab, toggleGroceryItem, loading, addToast, setChatbotOpen } = useApp();
  const [copied, setCopied] = useState(false);

  // Scroll to top on plan view mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activePlan]);

  if (loading && !activePlan) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <SkeletonLoader />
      </div>
    );
  }

  if (!activePlan) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-accent-amber/5 border border-accent-amber/15 flex items-center justify-center text-accent-amber mx-auto">
          <ChefHat className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-serif font-bold text-text-primary">No active plan selected</h3>
        <p className="text-sm text-text-muted max-w-sm mx-auto">
          You haven't opened any plan yet. Please navigate to the Dashboard to select or generate a new plan.
        </p>
        <button
          onClick={() => setActiveTab("dashboard")}
          className="bg-accent-amber text-bg-base text-xs font-bold py-2.5 px-5 rounded-xl cursor-pointer hover:bg-amber-400 active:scale-95 transition-all"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/plan/${activePlan.id}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    addToast("Copied sharing link to clipboard! 🔗", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8 text-left">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-border-subtle pb-6">
        <div className="space-y-1">
          <button
            onClick={() => setActiveTab("dashboard")}
            className="text-xs font-semibold text-text-muted hover:text-text-primary transition-colors cursor-pointer flex items-center gap-1 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </button>
          
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-text-primary tracking-tight">
              Chef Plan: {activePlan.meals.breakfast.name.split(" ")[0]} & Co.
            </h2>
            <span className="text-xs font-mono font-bold bg-accent-amber/5 border border-accent-amber/15 text-accent-amber px-2 py-0.5 rounded uppercase tracking-wider">
              {activePlan.cuisine} Cuisine
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-text-muted font-mono pt-1">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-accent-amber" />
              {new Date(activePlan.createdAt).toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-accent-teal" />
              Serves {activePlan.people} People
            </span>
          </div>
        </div>

        {/* Share + chat buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleShare}
            className="border border-border-default hover:border-text-muted text-text-primary text-xs font-bold py-2.5 px-4 rounded-xl transition-all hover:bg-bg-elevated flex items-center gap-1.5 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-accent-amber" /> {copied ? "Copied" : "Share Plan"}
          </button>

          <button
            onClick={() => setChatbotOpen(true)}
            className="bg-accent-amber text-bg-base text-xs font-bold py-2.5 px-4 rounded-xl transition-all hover:bg-amber-400 active:scale-95 flex items-center gap-1.5 cursor-pointer shadow-lg shadow-amber-500/10"
          >
            <MessageSquare className="w-3.5 h-3.5" /> Ask Assistant
          </button>
        </div>
      </div>

      {/* Floating tips bar */}
      <div className="p-4 rounded-2xl border border-accent-amber/10 bg-accent-amber/5 text-xs text-text-secondary flex gap-2.5 items-start">
        <Sparkles className="w-5 h-5 text-accent-amber shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-text-primary uppercase tracking-wider text-[11px]">
            Pro Chef Tip: Adjust meals dynamically in the chatbot!
          </h4>
          <p className="leading-relaxed">
            Need to swap dinner to something simpler? Tell the chatbot: <span className="italic text-text-primary">"Change dinner to high-protein soup"</span> or <span className="italic text-text-primary">"I don't have cilantro, replace it"</span>. The planner will live-adjust meals and groceries on your screen!
          </p>
        </div>
      </div>

      {/* Grid: Meals row */}
      <div className="space-y-4">
        <h3 className="text-xl font-serif font-bold text-text-primary">
          Today's Planned Meals
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MealCard type="breakfast" meal={activePlan.meals.breakfast} />
          <MealCard type="lunch" meal={activePlan.meals.lunch} />
          <MealCard type="dinner" meal={activePlan.meals.dinner} />
        </div>
      </div>

      {/* Dual columns for Grocery checklist & swaps */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GroceryList
            planId={activePlan.id}
            list={activePlan.groceryList}
            checkedState={activePlan.groceryChecked}
          />
        </div>
        <div>
          <SubstitutionPanel substitutions={activePlan.substitutions} />
        </div>
      </div>

      {/* Budget feasibility meters */}
      <BudgetMeter userLimit={activePlan.budget} breakdown={activePlan.budgetBreakdown} />
    </div>
  );
};

export default Plan;
