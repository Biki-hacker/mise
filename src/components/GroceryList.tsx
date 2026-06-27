import React, { useState, useEffect } from "react";
import { GroceryList as GroceryListType } from "../types";
import { useApp } from "../context/AppContext";
import { CheckSquare, Square, ClipboardCheck, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GroceryListProps {
  planId: string;
  list: GroceryListType;
  checkedState: { [item: string]: boolean };
}

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

export const GroceryList: React.FC<GroceryListProps> = ({ planId, list, checkedState }) => {
  const { toggleGroceryItem, addToast } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [particles, setParticles] = useState<Particle[]>([]);

  const categories = {
    all: "All Items",
    produce: "🥬 Produce",
    dairy: "🥛 Dairy",
    pantry: "🫙 Pantry",
    spices: "🌶 Spices & Herbs",
    other: "📦 Other"
  };

  // Compute stats
  const allItems: { name: string; category: string }[] = [];
  Object.entries(list).forEach(([category, items]) => {
    if (items && Array.isArray(items)) {
      items.forEach((item: string) => {
        allItems.push({ name: item, category });
      });
    }
  });

  const totalCount = allItems.length;
  const checkedCount = allItems.filter(item => checkedState && checkedState[item.name]).length;
  const allDone = totalCount > 0 && checkedCount === totalCount;

  // Trigger celebration particle effect when all items are checked
  useEffect(() => {
    if (allDone) {
      addToast("A perfect Mise! All groceries checked and prepared! 🍳🎉", "success");
      
      const colors = ["#F59E0B", "#14B8A6", "#10B981", "#F97316", "#3B82F6"];
      const newParticles = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100 - 50, // center offset
        y: Math.random() * 100 - 50,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 4
      }));
      setParticles(newParticles);
      
      // Clear particles after 3s
      const timer = setTimeout(() => setParticles([]), 3000);
      return () => clearTimeout(timer);
    }
  }, [allDone]);

  // Filtered items
  const filteredItems = allItems.filter(item => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  return (
    <div className="bg-bg-surface border border-border-default rounded-2xl p-6 shadow-xl relative overflow-hidden">
      {/* Celebration animation layout */}
      <AnimatePresence>
        {particles.length > 0 && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
            {particles.map(p => (
              <motion.div
                key={p.id}
                initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: 0,
                  scale: 1.5,
                  x: p.x * 4,
                  y: p.y * 4,
                  rotate: Math.random() * 360
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
                className="absolute rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-border-subtle pb-4 mb-5">
        <div>
          <h3 className="text-lg font-serif font-bold text-text-primary flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-accent-amber" /> Categorised Grocery List
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            Mark ingredients as you check them off in your kitchen
          </p>
        </div>

        {/* Progress bar info */}
        <div className="flex flex-col items-end shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono mb-1.5">
            <span className="text-text-muted">Checked:</span>
            <span className="font-bold text-text-primary bg-bg-elevated border border-border-subtle px-2 py-0.5 rounded-lg text-xs">
              {checkedCount} / {totalCount}
            </span>
          </div>
          <div className="w-full sm:w-36 h-2 bg-bg-base border border-border-subtle rounded-full overflow-hidden">
            <div
              className="h-full bg-accent-amber rounded-full transition-all duration-500 ease-out"
              style={{ width: `${totalCount > 0 ? (checkedCount / totalCount) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category pill group tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-3 mb-4 scrollbar-thin">
        {Object.entries(categories).map(([key, name]) => {
          // Calculate item counts for each category
          const count = key === "all"
            ? totalCount
            : allItems.filter(item => item.category === key).length;
          
          if (count === 0 && key !== "all") return null;

          return (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all shrink-0 ${
                activeCategory === key
                  ? "bg-bg-elevated text-text-primary border border-border-default"
                  : "text-text-muted hover:text-text-secondary border border-transparent"
              }`}
            >
              {name} <span className="text-[10px] opacity-70 ml-0.5">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Groceries grid items */}
      <div className="space-y-2 mt-4 max-h-[360px] overflow-y-auto pr-1">
        {filteredItems.length === 0 ? (
          <div className="text-center py-8 bg-bg-base border border-dashed border-border-default rounded-xl">
            <p className="text-xs text-text-muted font-mono uppercase tracking-wider">
              No grocery items in this category
            </p>
          </div>
        ) : (
          filteredItems.map(item => {
            const isChecked = checkedState && !!checkedState[item.name];
            return (
              <motion.div
                key={item.name}
                layout
                onClick={() => toggleGroceryItem(planId, item.name, !isChecked)}
                className={`flex items-center gap-3.5 p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isChecked
                    ? "bg-accent-green/5 border-accent-green/15 opacity-65"
                    : "bg-bg-base border-border-subtle hover:border-text-muted"
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="w-4 h-4 text-accent-green shrink-0" />
                ) : (
                  <Square className="w-4 h-4 text-text-muted shrink-0" />
                )}
                
                <div className="flex-1 min-w-0">
                  <p className={`text-sm text-text-primary truncate ${isChecked ? "line-through text-text-muted" : ""}`}>
                    {item.name}
                  </p>
                </div>

                <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted bg-bg-elevated px-2 py-0.5 rounded border border-border-subtle select-none">
                  {categories[item.category as keyof typeof categories]?.substring(2) || item.category}
                </span>
              </motion.div>
            );
          })
        )}
      </div>

      {/* All Done celebration banner */}
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 p-4 border border-accent-green/20 bg-accent-green/5 rounded-xl flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent-green animate-bounce" />
              <div>
                <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">
                  Mise En Place Complete!
                </h4>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  Everything is chopped, measured, and ready to go. Let's cook!
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GroceryList;
