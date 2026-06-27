import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Lock, Mail, User as UserIcon, Sparkles } from "lucide-react";
import { useApp } from "../context/AppContext";

export const AuthModal: React.FC = () => {
  const { showAuthModal, setShowAuthModal, login, register, loading } = useApp();
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");

  if (!showAuthModal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoginTab) {
      const success = await login(email, password);
      if (success) setShowAuthModal(false);
    } else {
      const success = await register(email, password, displayName);
      if (success) setShowAuthModal(false);
    }
  };

  const handleUseDemo = async () => {
    setEmail("demo@mise.app");
    setPassword("MiseDemo2024!");
    const success = await login("demo@mise.app", "MiseDemo2024!");
    if (success) setShowAuthModal(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowAuthModal(false)}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border-default bg-bg-surface p-6 md:p-8 shadow-2xl z-10"
        >
          {/* Close button */}
          <button
            onClick={() => setShowAuthModal(false)}
            className="absolute top-4 right-4 text-text-muted hover:text-text-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Logo / Header */}
          <div className="text-center mb-6">
            <span className="text-3xl font-serif text-accent-amber font-semibold block mb-1">
              Mise
            </span>
            <p className="text-xs text-text-secondary tracking-widest uppercase">
              Mise en place for your kitchen
            </p>
          </div>

          {/* Demo Access Card */}
          <div className="mb-6 p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-accent-amber/10 text-accent-amber text-[10px] font-semibold px-2 py-0.5 rounded-bl">
              DEMO ACCESS
            </div>
            <h4 className="text-xs font-semibold text-text-primary mb-1 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-accent-amber" /> Evaluators & Guests
            </h4>
            <p className="text-[11px] text-text-secondary mb-3 leading-normal">
              Click the button below to log in instantly with our pre-seeded, plan-history-equipped tester account.
            </p>
            <div className="flex items-center justify-between gap-2">
              <div className="text-[10px] font-mono text-text-muted">
                <span className="text-text-secondary">Email:</span> demo@mise.app <br />
                <span className="text-text-secondary">Pass:</span> MiseDemo2024!
              </div>
              <button
                type="button"
                onClick={handleUseDemo}
                className="bg-accent-amber text-bg-base text-xs font-bold py-1.5 px-3.5 rounded-lg hover:bg-amber-400 active:scale-95 transition-all cursor-pointer shadow-lg shadow-amber-500/10 shrink-0"
              >
                Use Demo Account
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border-subtle mb-6">
            <button
              onClick={() => setIsLoginTab(true)}
              className={`flex-1 pb-3 text-sm font-semibold transition-colors cursor-pointer ${
                isLoginTab
                  ? "border-b-2 border-accent-amber text-text-primary"
                  : "text-text-muted hover:text-text-secondary"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLoginTab(false)}
              className={`flex-1 pb-3 text-sm font-semibold transition-colors cursor-pointer ${
                !isLoginTab
                  ? "border-b-2 border-accent-amber text-text-primary"
                  : "text-text-muted hover:text-text-secondary"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginTab && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-3.5 w-4 h-4 text-text-muted" />
                  <input
                    type="text"
                    required
                    placeholder="Chef Auguste Escoffier"
                    value={displayName}
                    onChange={e => setDisplayName(e.target.value)}
                    className="w-full bg-bg-base border border-border-default focus:border-accent-amber focus:ring-1 focus:ring-accent-amber rounded-xl py-3 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-text-muted" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-bg-base border border-border-default focus:border-accent-amber focus:ring-1 focus:ring-accent-amber rounded-xl py-3 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-text-muted" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-bg-base border border-border-default focus:border-accent-amber focus:ring-1 focus:ring-accent-amber rounded-xl py-3 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent-amber text-bg-base font-bold py-3 px-4 rounded-xl hover:bg-amber-400 active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-amber-500/10 mt-6"
            >
              {loading ? "Authenticating..." : isLoginTab ? "Sign In" : "Create Account"}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AuthModal;
