import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { DayInputForm } from "../components/DayInputForm";
import { SkeletonLoader } from "../components/SkeletonLoader";
import { Sparkles, Utensils, Calendar, Trash2, ArrowRight, BookOpen, Clock, Heart, ClipboardCheck } from "lucide-react";
import { motion } from "motion/react";

export const Dashboard: React.FC = () => {
  const { user, plans, stats, deletePlan, setActivePlan, setActiveTab, loading, fetchPlans, fetchStats } = useApp();
  const [formOpen, setFormOpen] = useState(false);
  const [planToDelete, setPlanToDelete] = useState<string | null>(null);

  // Sync plans and stats on dashboard mount
  useEffect(() => {
    fetchPlans();
    fetchStats();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const handleOpenPlan = (plan: any) => {
    setActivePlan(plan);
    setActiveTab("plan");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8 text-left">
      {/* Personalized Greeting */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-border-subtle pb-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-text-primary tracking-tight">
            {getGreeting()}, {user?.displayName ? user.displayName.split(" ")[0] : "Chef"} 👨‍🍳
          </h2>
          <p className="text-xs text-text-muted mt-1 flex items-center gap-1.5 font-mono">
            <Calendar className="w-3.5 h-3.5 text-accent-amber" />
            {new Date().toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>

        <button
          onClick={() => setFormOpen(true)}
          className="glow-btn bg-accent-amber text-bg-base text-sm font-bold py-3 px-6 rounded-xl hover:bg-amber-400 active:scale-95 transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 cursor-pointer self-start sm:self-center"
        >
          <Sparkles className="w-4 h-4" /> Generate New Plan
        </button>
      </div>

      {/* Stats Cards Row */}
      {loading && plans.length === 0 ? (
        <SkeletonLoader type="stats" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Plans count */}
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6 flex items-start gap-4 hover:border-text-muted transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-accent-amber/10 border border-accent-amber/20 flex items-center justify-center text-accent-amber shrink-0">
              <Utensils className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-text-muted">
                Plans Orchestrated
              </span>
              <p className="text-2xl font-bold text-text-primary font-mono mt-1">
                {stats.planCount}
              </p>
            </div>
          </div>

          {/* Average cost */}
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6 flex items-start gap-4 hover:border-text-muted transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-accent-green/10 border border-accent-green/20 flex items-center justify-center text-accent-green shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-text-muted">
                Avg. Daily Cost
              </span>
              <p className="text-2xl font-bold text-accent-green font-mono mt-1">
                ₹{stats.avgBudget || "0"}
              </p>
            </div>
          </div>

          {/* Favorite Cuisine */}
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6 flex items-start gap-4 hover:border-text-muted transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center text-accent-teal shrink-0">
              <Heart className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-text-muted">
                Favorite Cuisine
              </span>
              <p className="text-xl font-serif font-bold text-text-primary mt-1">
                {stats.favCuisine}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Plan My Day Hero callout banner */}
      <div className="bg-gradient-to-r from-bg-surface to-bg-elevated border border-border-default rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden relative shadow-xl">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent-amber/5 rounded-full filter blur-2xl pointer-events-none" />
        <div className="space-y-1.5 z-10 max-w-lg">
          <h3 className="text-xl font-serif font-bold text-text-primary flex items-center gap-2">
            What's your schedule today?
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            Specify if you are working from home, hitting the gym, or hosting guests. Our AI will automatically construct a custom, calorie-wise culinary planner for your kitchen.
          </p>
        </div>
        <button
          onClick={() => setFormOpen(true)}
          className="glow-btn bg-accent-amber text-bg-base font-bold text-sm py-3 px-6 rounded-xl hover:bg-amber-400 active:scale-95 transition-all shrink-0 z-10 cursor-pointer flex items-center gap-1.5 shadow-lg shadow-amber-500/10"
        >
          Generate Today's Plan <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Recent Plans history lists */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-serif font-bold text-text-primary">
            Recent Kitchen Plans
          </h3>
          <button
            onClick={() => setActiveTab("history")}
            className="text-xs font-semibold text-accent-amber hover:text-amber-400 cursor-pointer transition-colors flex items-center gap-1"
          >
            View Full History <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading && plans.length === 0 ? (
          <SkeletonLoader type="cards" />
        ) : plans.length === 0 ? (
          <div className="bg-bg-surface border border-dashed border-border-default rounded-2xl p-10 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-accent-amber/5 border border-accent-amber/15 flex items-center justify-center text-accent-amber">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-text-primary uppercase tracking-wider">
                No active plans found
              </h4>
              <p className="text-xs text-text-muted mt-1">
                You haven't generated any kitchen plans yet. Get started now!
              </p>
            </div>
            <button
              onClick={() => setFormOpen(true)}
              className="mt-2 bg-bg-elevated border border-border-default hover:border-text-muted text-text-primary font-bold text-xs py-2 px-4 rounded-lg transition-all cursor-pointer"
            >
              First Plan Generator ✦
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {plans.slice(0, 3).map(plan => {
              // Calculate checked list item stats
              const itemsList = plan.groceryList ? [
                ...(plan.groceryList.produce || []),
                ...(plan.groceryList.dairy || []),
                ...(plan.groceryList.pantry || []),
                ...(plan.groceryList.spices || []),
                ...(plan.groceryList.other || [])
              ] : [];
              const totalItems = itemsList.length;
              const checkedItems = itemsList.filter(item => plan.groceryChecked && plan.groceryChecked[item]).length;

              return (
                <div
                  key={plan.id}
                  className="bg-bg-surface border border-border-default hover:border-text-muted rounded-2xl overflow-hidden p-5 flex flex-col justify-between transition-all duration-300 shadow-xl group relative cursor-pointer"
                  onClick={() => handleOpenPlan(plan)}
                >
                  <div className="space-y-3.5">
                    {/* Top tags */}
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono font-bold text-accent-amber bg-accent-amber/5 border border-accent-amber/15 px-2 py-0.5 rounded">
                        {plan.dayType}
                      </span>
                      <span className="text-[10px] text-text-muted font-mono">
                        {new Date(plan.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </span>
                    </div>

                    {/* Meal preview name title */}
                    <div>
                      <h4 className="text-base font-serif font-bold text-text-primary group-hover:text-accent-amber transition-colors line-clamp-1 mb-1">
                        {plan.meals?.breakfast?.name || "Kitchen Plan"}
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                        Lunch: {plan.meals?.lunch?.name || "No meal content"}
                      </p>
                    </div>

                    {/* Brief stats */}
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-text-muted font-mono uppercase bg-bg-base/50 p-2.5 rounded-xl border border-border-subtle">
                      <div className="space-y-0.5">
                        <span>Cuisine:</span> <br />
                        <span className="text-text-primary font-bold font-sans">{plan.cuisine}</span>
                      </div>
                      <div className="space-y-0.5">
                        <span>Budget:</span> <br />
                        <span className="text-accent-green font-bold">₹{plan.budgetBreakdown?.estimatedTotal || plan.budget}</span>
                      </div>
                    </div>
                  </div>

                  {/* bottom metadata bar */}
                  <div className="flex items-center justify-between border-t border-border-subtle pt-3.5 mt-4 text-[10px] font-mono text-text-muted">
                    <span className="flex items-center gap-1">
                      <ClipboardCheck className="w-3.5 h-3.5 text-accent-green" /> {checkedItems}/{totalItems} Checked
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlanToDelete(plan.id);
                      }}
                      className="text-text-muted hover:text-accent-coral p-1.5 rounded hover:bg-accent-coral/5 transition-all cursor-pointer"
                      title="Delete plan"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Custom Delete Confirmation Modal */}
      {planToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-bg-surface border border-border-default max-w-sm w-full rounded-2xl p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-serif font-bold text-text-primary">Delete Meal Plan?</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Are you sure you want to delete this kitchen plan? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setPlanToDelete(null)}
                className="px-4 py-2 rounded-xl border border-border-default text-text-secondary text-xs font-semibold hover:bg-bg-elevated transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deletePlan(planToDelete);
                  setPlanToDelete(null);
                }}
                className="px-4 py-2 rounded-xl bg-accent-coral text-white text-xs font-semibold hover:bg-red-500 transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Floating DayInputForm modal */}
      <DayInputForm isOpen={formOpen} onClose={() => setFormOpen(false)} />
    </div>
  );
};

export default Dashboard;
