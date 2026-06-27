import React, { createContext, useContext, useState, useEffect } from "react";
import { MealPlan, User } from "../types";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
  plan?: MealPlan; // Optional updated plan returned by bot
}

interface AppContextType {
  user: User | null;
  token: string | null;
  plans: MealPlan[];
  activePlan: MealPlan | null;
  stats: { planCount: number; avgBudget: number; favCuisine: string };
  loading: boolean;
  activeTab: "landing" | "dashboard" | "plan" | "history";
  showAuthModal: boolean;
  chatbotOpen: boolean;
  chatbotMessages: ChatMessage[];
  toasts: { id: string; message: string; type: "success" | "error" | "info" }[];
  setActiveTab: (tab: "landing" | "dashboard" | "plan" | "history") => void;
  setStats: React.Dispatch<React.SetStateAction<{ planCount: number; avgBudget: number; favCuisine: string }>>;
  setShowAuthModal: (show: boolean) => void;
  setChatbotOpen: (open: boolean) => void;
  setActivePlan: (plan: MealPlan | null) => void;
  addToast: (message: string, type: "success" | "error" | "info") => void;
  removeToast: (id: string) => void;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, displayName: string) => Promise<boolean>;
  logout: () => void;
  fetchPlans: () => Promise<void>;
  fetchStats: () => Promise<void>;
  generatePlan: (inputs: {
    dayType: string;
    people: number;
    diet: string[];
    budget: number;
    cuisine: string;
    notes: string;
  }) => Promise<string | null>;
  toggleGroceryItem: (planId: string, item: string, checked: boolean) => Promise<void>;
  deletePlan: (planId: string) => Promise<void>;
  sendChatMessage: (message: string) => Promise<void>;
  clearChat: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [plans, setPlans] = useState<MealPlan[]>([]);
  const [activePlan, setActivePlan] = useState<MealPlan | null>(null);
  const [stats, setStats] = useState({ planCount: 0, avgBudget: 0, favCuisine: "Mixed" });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"landing" | "dashboard" | "plan" | "history">("landing");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: string; message: string; type: "success" | "error" | "info" }[]>([]);
  
  // Chatbot history
  const [chatbotMessages, setChatbotMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I am **Mise Assistant** 👨‍🍳. I can guide you through cooking, recommend ingredient replacements, or adapt your meal plans. Ask me anything!",
      timestamp: new Date()
    }
  ]);

  // Load auth session from localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem("mise_token");
    const savedUser = localStorage.getItem("mise_user");
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      setActiveTab("dashboard");
    }
  }, []);

  // Sync plans and stats when auth state changes
  useEffect(() => {
    if (token) {
      fetchPlans();
      fetchStats();
    } else {
      setPlans([]);
      setStats({ planCount: 0, avgBudget: 0, favCuisine: "Mixed" });
    }
  }, [token]);

  const addToast = (message: string, type: "success" | "error" | "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "Login failed", "error");
        return false;
      }
      localStorage.setItem("mise_token", data.token);
      localStorage.setItem("mise_user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      setActiveTab("dashboard");
      addToast(`Welcome back, ${data.user.displayName}!`, "success");
      return true;
    } catch (err) {
      addToast("Network error. Could not connect to authentication server.", "error");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, displayName: string): Promise<boolean> => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, displayName }),
      });
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "Registration failed", "error");
        return false;
      }
      localStorage.setItem("mise_token", data.token);
      localStorage.setItem("mise_user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      setActiveTab("dashboard");
      addToast(`Welcome to Mise, ${displayName}!`, "success");
      return true;
    } catch (err) {
      addToast("Network error during registration.", "error");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("mise_token");
    localStorage.removeItem("mise_user");
    setToken(null);
    setUser(null);
    setActivePlan(null);
    setActiveTab("landing");
    addToast("Logged out successfully.", "info");
  };

  const fetchPlans = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/plans", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setPlans(data);
      }
    } catch (err) {
      console.error("Failed to fetch plans", err);
    }
  };

  const fetchStats = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/user/stats", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error("Failed to fetch stats", err);
    }
  };

  const generatePlan = async (inputs: {
    dayType: string;
    people: number;
    diet: string[];
    budget: number;
    cuisine: string;
    notes: string;
  }): Promise<string | null> => {
    if (!token) return null;
    setLoading(true);
    try {
      const res = await fetch("/api/meal/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(inputs)
      });
      const data = await res.json();
      if (!res.ok) {
        addToast(data.error || "Could not generate meal plan.", "error");
        return null;
      }
      setPlans(prev => [data, ...prev]);
      setActivePlan(data);
      fetchStats();
      addToast("Meal plan generated successfully!", "success");
      return data.id;
    } catch (err) {
      addToast("Failed to communicate with AI generation backend.", "error");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const toggleGroceryItem = async (planId: string, item: string, checked: boolean) => {
    if (!token) return;
    // Optimistic UI update
    setPlans(prev => prev.map(p => {
      if (p.id === planId) {
        return {
          ...p,
          groceryChecked: { ...p.groceryChecked, [item]: checked }
        };
      }
      return p;
    }));
    if (activePlan && activePlan.id === planId) {
      setActivePlan(prev => prev ? {
        ...prev,
        groceryChecked: { ...prev.groceryChecked, [item]: checked }
      } : null);
    }

    try {
      const res = await fetch(`/api/plans/${planId}/grocery/toggle`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ item, checked })
      });
      if (!res.ok) {
        console.error("Failed to persist grocery item state");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deletePlan = async (planId: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/plans/${planId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        setPlans(prev => prev.filter(p => p.id !== planId));
        if (activePlan?.id === planId) {
          setActivePlan(null);
        }
        fetchStats();
        addToast("Meal plan deleted.", "info");
      } else {
        addToast("Failed to delete plan.", "error");
      }
    } catch (err) {
      addToast("Error connecting to server.", "error");
    }
  };

  const sendChatMessage = async (msgText: string) => {
    if (!token) return;
    
    const userMsg: ChatMessage = {
      id: "msg-" + Math.random().toString(36).substring(2, 9),
      sender: "user",
      text: msgText,
      timestamp: new Date()
    };
    
    setChatbotMessages(prev => [...prev, userMsg]);

    // Add immediate typing state
    const typingId = "typing";
    const typingMsg: ChatMessage = {
      id: typingId,
      sender: "bot",
      text: "*Thinking...*",
      timestamp: new Date()
    };
    setChatbotMessages(prev => [...prev, typingMsg]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          message: msgText,
          planId: activePlan?.id || null
        })
      });

      const data = await res.json();
      
      // Remove typing and append real bot message
      setChatbotMessages(prev => prev.filter(m => m.id !== typingId));

      if (!res.ok) {
        setChatbotMessages(prev => [...prev, {
          id: "err-" + Math.random(),
          sender: "bot",
          text: data.error || "Mise is experiencing server issues. Please try again.",
          timestamp: new Date()
        }]);
        return;
      }

      const botMsg: ChatMessage = {
        id: "msg-" + Math.random().toString(36).substring(2, 9),
        sender: "bot",
        text: data.reply,
        timestamp: new Date(),
        plan: data.plan
      };

      setChatbotMessages(prev => [...prev, botMsg]);

      // If the plan got updated by the bot, update activePlan!
      if (data.plan) {
        setActivePlan(data.plan);
        setPlans(prev => prev.map(p => p.id === data.plan.id ? data.plan : p));
        addToast("Plan updated dynamically by Assistant!", "success");
      }
    } catch (err) {
      setChatbotMessages(prev => prev.filter(m => m.id !== typingId).concat([{
        id: "err-" + Math.random(),
        sender: "bot",
        text: "Could not connect to Mise Assistant. Please check connection.",
        timestamp: new Date()
      }]));
    }
  };

  const clearChat = () => {
    setChatbotMessages([
      {
        id: "welcome",
        sender: "bot",
        text: "Hello! I am **Mise Assistant** 👨‍🍳. I can guide you through cooking, recommend ingredient replacements, or adapt your meal plans. Ask me anything!",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <AppContext.Provider value={{
      user,
      token,
      plans,
      activePlan,
      stats,
      loading,
      activeTab,
      showAuthModal,
      chatbotOpen,
      chatbotMessages,
      toasts,
      setActiveTab,
      setStats,
      setShowAuthModal,
      setChatbotOpen,
      setActivePlan,
      addToast,
      removeToast,
      login,
      register,
      logout,
      fetchPlans,
      fetchStats,
      generatePlan,
      toggleGroceryItem,
      deletePlan,
      sendChatMessage,
      clearChat
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
