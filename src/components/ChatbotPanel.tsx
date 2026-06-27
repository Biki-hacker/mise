import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { X, Send, Bot, User as UserIcon, ChefHat, MessageSquare, Sparkles, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const ChatbotPanel: React.FC = () => {
  const {
    chatbotOpen,
    setChatbotOpen,
    chatbotMessages,
    sendChatMessage,
    activePlan,
    clearChat
  } = useApp();

  const [input, setInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatbotMessages, chatbotOpen]);

  if (!chatbotOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || submitting) return;

    const textToSend = input;
    setInput("");
    setSubmitting(true);
    await sendChatMessage(textToSend);
    setSubmitting(false);
  };

  // Convert custom bold text markdown helper
  const renderFormattedText = (text: string) => {
    // Simple custom bold/italic parser for assistant replies
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="font-bold text-text-primary">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return <em key={i} className="italic text-accent-amber">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  return (
    <div className="fixed bottom-24 right-4 sm:right-6 w-[92%] sm:w-[420px] h-[520px] rounded-2xl border border-border-default bg-bg-surface flex flex-col shadow-2xl z-40 overflow-hidden glass">
      {/* Header */}
      <div className="p-4 border-b border-border-subtle bg-bg-base/70 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-accent-amber/15 border border-accent-amber/30 flex items-center justify-center">
              <ChefHat className="w-4 h-4 text-accent-amber" />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-accent-green border-2 border-bg-surface" />
          </div>
          <div>
            <h4 className="text-sm font-serif font-bold text-text-primary flex items-center gap-1">
              Mise Assistant <Sparkles className="w-3 h-3 text-accent-amber" />
            </h4>
            <p className="text-[10px] text-text-muted font-mono leading-none">
              Powered by Gemini 3.5 Flash
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={clearChat}
            title="Reset Chat"
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setChatbotOpen(false)}
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Active context panel info */}
      <div className="px-4 py-2 bg-accent-amber/5 border-b border-border-subtle flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-1.5 text-accent-amber">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Active Context:</span>
        </div>
        <span className="text-text-primary truncate max-w-[200px]">
          {activePlan ? activePlan.meals.breakfast.name.substring(0, 24) + "..." : "No plan loaded"}
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatbotMessages.map(msg => {
          const isBot = msg.sender === "bot";
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${isBot ? "self-start" : "self-end ml-auto flex-row-reverse"}`}
            >
              {/* Avatar icon */}
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center border shrink-0 ${
                  isBot
                    ? "bg-accent-amber/10 border-accent-amber/20 text-accent-amber"
                    : "bg-bg-elevated border-border-subtle text-text-secondary"
                }`}
              >
                {isBot ? <Bot className="w-4 h-4" /> : <UserIcon className="w-4 h-4" />}
              </div>

              {/* Speech bubble */}
              <div className="space-y-1.5">
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed border ${
                    isBot
                      ? "bg-bg-base/70 border-border-subtle text-text-secondary rounded-tl-none"
                      : "bg-accent-amber text-bg-base font-medium border-transparent rounded-tr-none shadow-md shadow-amber-500/5"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{renderFormattedText(msg.text)}</p>
                </div>
                
                {/* Custom system triggered note for modified plan */}
                {isBot && msg.plan && (
                  <div className="p-2 border border-accent-teal/20 bg-accent-teal/5 rounded-xl text-[11px] text-accent-teal flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-accent-teal" />
                    <span>Meal plan was dynamically modified!</span>
                  </div>
                )}
                
                <span className="text-[9px] text-text-muted font-mono block px-1 text-right">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input panel */}
      <form onSubmit={handleSend} className="p-3 bg-bg-base/80 border-t border-border-subtle flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={activePlan ? "Ask to swap dish, add garlic, etc..." : "Ask culinary tips or general questions..."}
          disabled={submitting}
          className="flex-1 bg-bg-surface border border-border-default focus:border-accent-amber focus:ring-1 focus:ring-accent-amber rounded-xl px-4 py-2.5 text-xs text-text-primary outline-none transition-all placeholder:text-text-muted"
        />
        <button
          type="submit"
          disabled={!input.trim() || submitting}
          className="w-10 h-10 rounded-xl bg-accent-amber text-bg-base flex items-center justify-center hover:bg-amber-400 active:scale-95 disabled:opacity-40 transition-all cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default ChatbotPanel;
