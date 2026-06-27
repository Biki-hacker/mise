import React, { useState } from "react";
import { Meal } from "../types";
import { Clock, Flame, ShieldAlert, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface MealCardProps {
  type: "breakfast" | "lunch" | "dinner";
  meal: Meal;
}

export const MealCard: React.FC<MealCardProps> = ({ type, meal }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Styling based on meal type
  const labelStyles = {
    breakfast: {
      text: "Breakfast",
      pill: "bg-accent-amber/15 text-accent-amber border-accent-amber/30",
    },
    lunch: {
      text: "Lunch",
      pill: "bg-accent-teal/15 text-accent-teal border-accent-teal/30",
    },
    dinner: {
      text: "Dinner",
      pill: "bg-accent-coral/15 text-accent-coral border-accent-coral/30",
    }
  };

  const getDifficultyColor = (diff: "Easy" | "Medium" | "Hard") => {
    switch (diff) {
      case "Easy":
        return "text-accent-green bg-accent-green/5 border-accent-green/20";
      case "Medium":
        return "text-accent-amber bg-accent-amber/5 border-accent-amber/20";
      case "Hard":
        return "text-accent-coral bg-accent-coral/5 border-accent-coral/20";
    }
  };

  return (
    <motion.div
      layout="position"
      className="bg-bg-surface border border-border-default hover:border-text-muted rounded-2xl overflow-hidden p-6 transition-all duration-300 shadow-xl"
    >
      {/* Upper row: pill + metadata */}
      <div className="flex justify-between items-center mb-4">
        <span
          className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold border ${labelStyles[type].pill}`}
        >
          {labelStyles[type].text}
        </span>
        <div className="flex items-center gap-3 text-xs text-text-muted font-mono">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-accent-amber" /> {meal.prepTime} min
          </span>
          <span className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-accent-coral" /> {meal.calories} kcal
          </span>
        </div>
      </div>

      {/* Dish Name */}
      <h3 className="text-xl font-serif font-bold text-text-primary mb-2 tracking-tight">
        {meal.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed mb-4">
        {meal.description}
      </p>

      {/* Ingredients quick chip list */}
      <div className="mb-4">
        <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-2">
          Key ingredients
        </span>
        <div className="flex flex-wrap gap-1.5">
          {meal.ingredients.slice(0, 3).map((ing, i) => (
            <span
              key={i}
              className="px-2.5 py-0.5 rounded-md bg-bg-elevated border border-border-subtle text-xs text-text-secondary"
            >
              {ing.name}
            </span>
          ))}
          {meal.ingredients.length > 3 && (
            <span className="px-2 py-0.5 rounded-md bg-bg-base border border-transparent text-xs text-text-muted font-bold">
              +{meal.ingredients.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Collapsible details for full ingredient lists with units */}
      <div className="border-t border-border-subtle pt-3 mt-4 flex flex-col">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-text-muted hover:text-text-primary cursor-pointer transition-colors"
        >
          <span>{isOpen ? "Hide full recipe ingredients" : "View ingredients & proportions"}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-3"
            >
              <div className="bg-bg-base rounded-xl p-4 border border-border-subtle space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase text-text-muted tracking-wider border-b border-border-subtle pb-1.5 mb-2">
                  <span>Ingredient Name</span>
                  <span>Quantity</span>
                </div>
                {meal.ingredients.map((ing, i) => (
                  <div key={i} className="flex justify-between items-center text-sm text-text-secondary">
                    <span>{ing.name}</span>
                    <span className="font-mono font-medium text-text-primary text-xs bg-bg-elevated px-2 py-0.5 rounded border border-border-subtle">
                      {ing.quantity} {ing.unit}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between mt-4 border-t border-border-subtle pt-3">
                  <span className="text-[10px] font-mono uppercase text-text-muted tracking-wider">
                    Culinary Complexity:
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${getDifficultyColor(meal.difficulty)}`}>
                    {meal.difficulty}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default MealCard;
