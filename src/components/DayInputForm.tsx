import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { X, Sparkles, ChefHat, Users, Wallet, ListFilter, MessageSquareCode } from "lucide-react";

interface DayInputFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const DAY_TYPES = [
  "Work from Home",
  "Office Day",
  "Rest Day",
  "Active / Gym Day",
  "Social Day"
];

const DIETARY_OPTIONS = [
  "No Restrictions",
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Dairy-Free",
  "High-Protein",
  "Low-Carb"
];

const CUISINES = [
  "Indian",
  "Mediterranean",
  "Continental",
  "Asian",
  "Mixed"
];

export const DayInputForm: React.FC<DayInputFormProps> = ({ isOpen, onClose }) => {
  const { generatePlan, loading } = useApp();
  const [dayType, setDayType] = useState("Work from Home");
  const [people, setPeople] = useState(2);
  const [selectedDiets, setSelectedDiets] = useState<string[]>(["No Restrictions"]);
  const [budget, setBudget] = useState(600);
  const [cuisine, setCuisine] = useState("Indian");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleDietToggle = (diet: string) => {
    if (diet === "No Restrictions") {
      setSelectedDiets(["No Restrictions"]);
      return;
    }

    setSelectedDiets(prev => {
      const filtered = prev.filter(d => d !== "No Restrictions");
      if (filtered.includes(diet)) {
        const next = filtered.filter(d => d !== diet);
        return next.length === 0 ? ["No Restrictions"] : next;
      } else {
        return [...filtered, diet];
      }
    });
  };

  const handleIncrement = () => setPeople(p => Math.min(p + 1, 10));
  const handleDecrement = () => setPeople(p => Math.max(p - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const planId = await generatePlan({
      dayType,
      people,
      diet: selectedDiets,
      budget,
      cuisine,
      notes
    });
    if (planId) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/85 backdrop-blur-md" />

      {/* Content card */}
      <div className="relative w-full max-w-lg bg-bg-surface border border-border-default rounded-2xl overflow-hidden p-6 md:p-8 shadow-2xl z-10 my-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 border-b border-border-subtle pb-4">
          <div className="flex items-center gap-2.5">
            <ChefHat className="w-5 h-5 text-accent-amber" />
            <h3 className="text-lg font-serif font-bold text-text-primary">
              Mise Planner Engine
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Day type single-select pill group */}
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-1.5 mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-accent-amber" /> What's your day like?
            </label>
            <div className="flex flex-wrap gap-2">
              {DAY_TYPES.map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setDayType(type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all border ${
                    dayType === type
                      ? "bg-accent-amber/15 text-accent-amber border-accent-amber/30"
                      : "bg-bg-base border-border-default text-text-secondary hover:border-text-muted"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Stepper + slider flex columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Number of people stepper */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-1.5 mb-2.5">
                <Users className="w-3.5 h-3.5 text-accent-teal" /> Group size
              </label>
              <div className="flex items-center gap-3 bg-bg-base border border-border-default rounded-xl p-2.5 max-w-[150px]">
                <button
                  type="button"
                  onClick={handleDecrement}
                  disabled={people <= 1}
                  className="w-8 h-8 rounded-lg bg-bg-elevated flex items-center justify-center text-text-primary hover:bg-border-default disabled:opacity-30 cursor-pointer"
                >
                  -
                </button>
                <span className="flex-1 text-center font-bold text-text-primary font-mono">
                  {people}
                </span>
                <button
                  type="button"
                  onClick={handleIncrement}
                  disabled={people >= 10}
                  className="w-8 h-8 rounded-lg bg-bg-elevated flex items-center justify-center text-text-primary hover:bg-border-default disabled:opacity-30 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Cuisine type single select */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-1.5 mb-2.5">
                <ListFilter className="w-3.5 h-3.5 text-accent-coral" /> Cuisine type
              </label>
              <select
                value={cuisine}
                onChange={e => setCuisine(e.target.value)}
                className="w-full bg-bg-base border border-border-default text-text-primary rounded-xl p-3 text-sm outline-none focus:border-accent-amber"
              >
                {CUISINES.map(c => (
                  <option key={c} value={c} className="bg-bg-surface">
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dietary preference chips multiple selection */}
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-1.5 mb-2.5">
              <ChefHat className="w-3.5 h-3.5 text-accent-amber" /> Dietary preferences
            </label>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map(diet => {
                const isSelected = selectedDiets.includes(diet);
                return (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => handleDietToggle(diet)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all border ${
                      isSelected
                        ? "bg-accent-teal/15 text-accent-teal border-accent-teal/30"
                        : "bg-bg-base border-border-default text-text-secondary hover:border-text-muted"
                    }`}
                  >
                    {diet}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget limit range slider */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5 text-accent-green" /> Day's Budget Limit
              </label>
              <span className="text-sm font-mono font-bold text-accent-green bg-accent-green/5 border border-accent-green/20 px-2.5 py-0.5 rounded-lg">
                ₹{budget}
              </span>
            </div>
            <input
              type="range"
              min="200"
              max="2000"
              step="50"
              value={budget}
              onChange={e => setBudget(Number(e.target.value))}
              className="w-full accent-accent-green bg-bg-base h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-text-muted font-mono mt-1">
              <span>Min: ₹200</span>
              <span>Max: ₹2000</span>
            </div>
          </div>

          {/* Additional text note */}
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-1.5 mb-1.5">
              <MessageSquareCode className="w-3.5 h-3.5 text-text-muted" /> Dietary Notes / Leftovers
            </label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="e.g. Have leftover cooked rice in the fridge to consume, keep lunch low-fat, avoid mushrooms"
              rows={2}
              maxLength={250}
              className="w-full bg-bg-base border border-border-default focus:border-accent-amber focus:ring-1 focus:ring-accent-amber rounded-xl py-3 px-4 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all resize-none"
            />
          </div>

          {/* CTA Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent-amber text-bg-base font-bold py-3.5 px-4 rounded-xl hover:bg-amber-400 active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-amber-500/15 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-bg-base"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                AI Model Planning...
              </>
            ) : (
              <>
                Generate My Meal Plan ✦
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DayInputForm;
