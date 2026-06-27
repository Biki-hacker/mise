import React from "react";
import { useApp } from "../context/AppContext";
import { IllustrationHero } from "../components/IllustrationHero";
import { Sparkles, ArrowRight, Play, Utensils, ClipboardList, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export const Landing: React.FC = () => {
  const { setShowAuthModal } = useApp();

  return (
    <div className="relative min-h-[calc(100vh-80px)] flex flex-col justify-between py-12 md:py-20 px-4 md:px-8">
      {/* Background radial soft glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-amber/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Hero Body Layout */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left text column */}
        <div className="space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-amber/10 border border-accent-amber/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent-amber" />
            <span className="text-[10px] md:text-xs font-semibold text-accent-amber uppercase tracking-wider">
              Gemini AI-Powered Culinary Orchestrator
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-text-primary tracking-tight leading-[1.1]"
          >
            Your AI-Powered <br />
            <span className="text-accent-amber">Daily Kitchen</span> Planner.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-text-secondary max-w-lg leading-relaxed font-sans"
          >
            Tell us about your day. We'll instantly plan your breakfast, lunch, and dinner, build a categorised grocery checklist, suggest smart substitutions, and run a budget feasibility check.
          </motion.p>

          {/* Quick CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <button
              onClick={() => setShowAuthModal(true)}
              className="glow-btn bg-accent-amber text-bg-base font-bold py-3.5 px-7 rounded-xl hover:bg-amber-400 active:scale-95 transition-all shadow-xl shadow-amber-500/10 flex items-center justify-center gap-2 cursor-pointer"
            >
              Start Planning Now <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                const el = document.getElementById("features");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-border-default hover:border-text-muted text-text-primary font-semibold py-3.5 px-6 rounded-xl transition-all hover:bg-bg-elevated flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 text-accent-amber" /> See How It Works
            </button>
          </motion.div>
        </div>

        {/* Right Illustration Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          <IllustrationHero />
        </motion.div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-7xl mx-auto w-full mt-24 md:mt-36 border-t border-border-subtle pt-16">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-text-primary">
            Prepare everything in place.
          </h2>
          <p className="text-sm text-text-muted mt-1.5">
            Philosophy of Mise en place — getting items prepared before cooking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-accent-amber/10 border border-accent-amber/20 flex items-center justify-center text-accent-amber">
              <Utensils className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-semibold text-text-primary">Personalized Meals</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Breakfast, Lunch, and Dinner recommendations tailored entirely to your active schedule, calorie requirements, and culinary note cues.
            </p>
          </div>

          <div className="bg-bg-surface border border-border-default rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center text-accent-teal">
              <ClipboardList className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-semibold text-text-primary">Checkable Groceries</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              A dynamic, grouped shopping list separated by categories. Click checkboxes to track completed pantry shopping instantly.
            </p>
          </div>

          <div className="bg-bg-surface border border-border-default rounded-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-accent-green/10 border border-accent-green/20 flex items-center justify-center text-accent-green">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-semibold text-text-primary">Budget fealty</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Cost checks whittled down to a Horizontal Progress Meter. Compare estimated local INR costs against your strict personal budget goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
