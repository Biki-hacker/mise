import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { Trash2, Search, ClipboardCheck, Filter, Calendar, LayoutGrid, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const History: React.FC = () => {
  const { plans, deletePlan, setActivePlan, setActiveTab, loading, fetchPlans } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("all");
  const [selectedDayType, setSelectedDayType] = useState("all");
  const [planToDelete, setPlanToDelete] = useState<string | null>(null);

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleOpenPlan = (plan: any) => {
    setActivePlan(plan);
    setActiveTab("plan");
  };

  // Get unique filters from existing plans
  const cuisines = ["all", ...Array.from(new Set(plans.map(p => p.cuisine)))];
  const dayTypes = ["all", ...Array.from(new Set(plans.map(p => p.dayType)))];

  // Filter plans list
  const filteredPlans = plans.filter(plan => {
    const matchesSearch =
      plan.meals?.breakfast?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plan.meals?.lunch?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plan.meals?.dinner?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (plan.notes && plan.notes.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCuisine = selectedCuisine === "all" || plan.cuisine === selectedCuisine;
    const matchesDayType = selectedDayType === "all" || plan.dayType === selectedDayType;

    return matchesSearch && matchesCuisine && matchesDayType;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8 text-left">
      {/* Header title */}
      <div className="border-b border-border-subtle pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-text-primary tracking-tight">
            Kitchen Orchestration History
          </h2>
          <p className="text-sm text-text-muted mt-1">
            Browse through your comprehensive culinary planner logs and historic recipes
          </p>
        </div>
      </div>

      {/* Filter and search bar controls */}
      <div className="bg-bg-surface border border-border-default rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search recipes, ingredients or notes..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-bg-base border border-border-subtle focus:border-accent-amber rounded-xl py-2.5 pl-10 pr-4 text-xs text-text-primary placeholder:text-text-muted outline-none transition-all"
          />
        </div>

        {/* Cuisine Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-accent-amber shrink-0" />
          <select
            value={selectedCuisine}
            onChange={e => setSelectedCuisine(e.target.value)}
            className="w-full bg-bg-base border border-border-subtle text-text-primary text-xs rounded-xl p-2.5 outline-none focus:border-accent-amber cursor-pointer"
          >
            <option value="all">Filter Cuisine: All</option>
            {cuisines.filter(c => c !== "all").map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Day Type Filter */}
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-accent-teal shrink-0" />
          <select
            value={selectedDayType}
            onChange={e => setSelectedDayType(e.target.value)}
            className="w-full bg-bg-base border border-border-subtle text-text-primary text-xs rounded-xl p-2.5 outline-none focus:border-accent-amber cursor-pointer"
          >
            <option value="all">Filter Day Schedule: All</option>
            {dayTypes.filter(d => d !== "all").map(d => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* History Grid List */}
      <div className="space-y-4">
        {filteredPlans.length === 0 ? (
          <div className="bg-bg-surface border border-dashed border-border-default rounded-3xl p-16 text-center space-y-4 max-w-xl mx-auto mt-6">
            {/* Custom SVG pot illustration */}
            <svg
              viewBox="0 0 160 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-24 h-24 mx-auto opacity-70"
            >
              <circle cx="80" cy="85" r="45" fill="none" stroke="#3D3D3D" strokeWidth="2.5" />
              <circle cx="80" cy="85" r="38" fill="none" stroke="#2E2E2E" strokeWidth="1" strokeDasharray="4 4" />
              {/* handles */}
              <rect x="23" y="80" width="12" height="10" rx="3" fill="#1A1A1A" stroke="#3D3D3D" strokeWidth="1.5" />
              <rect x="125" y="80" width="12" height="10" rx="3" fill="#1A1A1A" stroke="#3D3D3D" strokeWidth="1.5" />
              {/* cover handle knob */}
              <rect x="73" y="32" width="14" height="8" rx="2" fill="#F59E0B" />
              <line x1="80" y1="40" x2="80" y2="44" stroke="#F59E0B" strokeWidth="2" />
            </svg>

            <div className="space-y-1.5">
              <h3 className="text-base font-serif font-bold text-text-primary">No Matching History Found</h3>
              <p className="text-xs text-text-secondary leading-relaxed max-w-xs mx-auto">
                No plan matches your exact query. Try refining your filters or clear the search keywords.
              </p>
            </div>
            {(searchTerm || selectedCuisine !== "all" || selectedDayType !== "all") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCuisine("all");
                  setSelectedDayType("all");
                }}
                className="bg-bg-elevated hover:bg-border-default border border-border-default text-text-primary text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer transition-all"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredPlans.map(plan => {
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
                  <motion.div
                    key={plan.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => handleOpenPlan(plan)}
                    className="bg-bg-surface border border-border-default hover:border-text-muted p-5 rounded-2xl flex flex-col justify-between transition-all duration-300 shadow-xl cursor-pointer relative group"
                  >
                    <div className="space-y-4">
                      {/* Top labels */}
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="font-bold text-accent-amber bg-accent-amber/5 border border-accent-amber/15 px-2.5 py-0.5 rounded uppercase">
                          {plan.dayType}
                        </span>
                        <span className="text-text-muted">
                          {new Date(plan.createdAt).toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })}
                        </span>
                      </div>

                      {/* Meals list */}
                      <div className="space-y-2">
                        <h4 className="text-base font-serif font-bold text-text-primary group-hover:text-accent-amber transition-colors line-clamp-1">
                          {plan.meals.breakfast.name}
                        </h4>
                        <div className="text-xs text-text-secondary space-y-1 pl-2 border-l border-border-default">
                          <p className="truncate"><span className="text-text-muted font-bold font-mono">L:</span> {plan.meals.lunch.name}</p>
                          <p className="truncate"><span className="text-text-muted font-bold font-mono">D:</span> {plan.meals.dinner.name}</p>
                        </div>
                      </div>

                      {/* Specifications */}
                      <div className="grid grid-cols-2 gap-2 text-[10px] text-text-muted font-mono uppercase bg-bg-base/50 p-2.5 rounded-xl border border-border-subtle">
                        <div className="space-y-0.5">
                          <span>Group Size:</span> <br />
                          <span className="text-text-primary font-bold font-sans">{plan.people} Servings</span>
                        </div>
                        <div className="space-y-0.5">
                          <span>Estimate Cost:</span> <br />
                          <span className="text-accent-green font-bold">₹{plan.budgetBreakdown?.estimatedTotal || plan.budget}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom row actions */}
                    <div className="flex items-center justify-between border-t border-border-subtle pt-3.5 mt-4 text-[11px] font-mono text-text-muted">
                      <span className="flex items-center gap-1.5">
                        <ClipboardCheck className="w-4 h-4 text-accent-green" /> {checkedItems} / {totalItems} Groceries Prepared
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setPlanToDelete(plan.id);
                        }}
                        className="text-text-muted hover:text-accent-coral p-1.5 rounded hover:bg-accent-coral/5 transition-colors cursor-pointer"
                        title="Delete historic record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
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
    </div>
  );
};

export default History;
