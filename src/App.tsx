import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import AuthModal from "./components/AuthModal";
import ChatbotPanel from "./components/ChatbotPanel";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Plan from "./pages/Plan";
import History from "./pages/History";
import { motion, AnimatePresence } from "motion/react";

const AppContent: React.FC = () => {
  const { activeTab, user } = useApp();

  const renderActiveTab = () => {
    // Force landing tab if not logged in
    const tab = user ? activeTab : "landing";

    switch (tab) {
      case "dashboard":
        return <Dashboard />;
      case "plan":
        return <Plan />;
      case "history":
        return <History />;
      case "landing":
      default:
        return <Landing />;
    }
  };

  return (
    <div className="min-h-screen bg-bg-base flex flex-col justify-between">
      <div>
        <Navbar />
        
        {/* Page content with smooth route transition animations */}
        <main className="flex-1 w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={user ? activeTab : "landing-unauth"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="w-full"
            >
              {renderActiveTab()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Persistent Footer */}
      <footer className="border-t border-border-subtle py-8 px-4 md:px-8 mt-16 text-center text-xs text-text-muted font-mono uppercase tracking-wider">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} MISE EN PLACE — ALL RIGHTS RESERVED</span>
          <div className="flex gap-4">
            <a href="#features" className="hover:text-text-secondary transition-colors">Architecture</a>
          </div>
        </div>
      </footer>

      {/* Floating Panel utilities */}
      <ChatbotPanel />
      <AuthModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
