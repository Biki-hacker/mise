import React from "react";
import { useApp } from "../context/AppContext";
import { LogOut, Calendar, LayoutDashboard, History, Menu, Sparkles, MessageSquare } from "lucide-react";

export const Navbar: React.FC = () => {
  const { user, logout, activeTab, setActiveTab, setShowAuthModal, chatbotOpen, setChatbotOpen } = useApp();

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border-subtle bg-bg-base/80 backdrop-blur-md px-4 md:px-8 py-4 flex items-center justify-between">
      {/* Brand logo */}
      <div
        onClick={() => setActiveTab(user ? "dashboard" : "landing")}
        className="flex items-center gap-2 cursor-pointer group"
      >
        <span className="text-2xl font-serif font-bold text-accent-amber select-none transition-all duration-300 group-hover:scale-105">
          Mise
        </span>
        <span className="hidden sm:inline bg-border-default h-4 w-[1px] mx-1" />
        <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-widest text-text-muted mt-0.5">
          AI Kitchen Planner
        </span>
      </div>

      {/* Navigation tabs */}
      {user ? (
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all cursor-pointer ${
              activeTab === "dashboard"
                ? "bg-bg-elevated text-text-primary border border-border-default"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-accent-amber" />
            <span className="hidden md:inline">Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all cursor-pointer ${
              activeTab === "history"
                ? "bg-bg-elevated text-text-primary border border-border-default"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <History className="w-4 h-4 text-accent-teal" />
            <span className="hidden md:inline">History</span>
          </button>

          <button
            onClick={() => setChatbotOpen(!chatbotOpen)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all relative cursor-pointer ${
              chatbotOpen
                ? "bg-accent-amber/10 text-accent-amber border border-accent-amber/30"
                : "text-text-secondary hover:text-accent-amber hover:bg-bg-elevated"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden md:inline">Mise Assistant</span>
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent-amber animate-pulse" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowAuthModal(true)}
            className="flex items-center gap-1.5 bg-accent-amber/10 text-accent-amber hover:bg-accent-amber hover:text-bg-base border border-accent-amber/30 px-4 py-1.5 rounded-xl text-xs md:text-sm font-bold transition-all duration-300 cursor-pointer shadow-lg shadow-amber-500/5 hover:shadow-amber-500/15"
          >
            <Sparkles className="w-3.5 h-3.5" /> Sign In / Try Demo
          </button>
        </div>
      )}

      {/* User profile section */}
      {user && (
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-xs font-semibold text-text-primary">
              {user.displayName}
            </span>
            <span className="text-[10px] text-text-muted font-mono leading-none">
              {user.email}
            </span>
          </div>

          <img
            src={user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.displayName}`}
            alt={user.displayName}
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full border border-border-default shadow bg-bg-elevated shrink-0"
          />

          <button
            onClick={logout}
            title="Log Out"
            className="p-1.5 rounded-lg text-text-muted hover:text-accent-coral hover:bg-accent-coral/5 border border-transparent hover:border-accent-coral/10 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
