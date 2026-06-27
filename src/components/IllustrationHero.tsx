import React from "react";
import { motion } from "motion/react";

export const IllustrationHero: React.FC = () => {
  return (
    <div className="w-full max-w-lg mx-auto aspect-[560/380] relative">
      <svg
        viewBox="0 0 560 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Background Decorative Glow */}
        <defs>
          <radialGradient
            id="glow"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0F0F0F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="counterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#242424" />
            <stop offset="100%" stopColor="#1A1A1A" />
          </linearGradient>
        </defs>

        <rect width="560" height="380" fill="url(#glow)" />

        {/* Floating background grids */}
        <g opacity="0.15">
          <line x1="40" y1="20" x2="40" y2="360" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="120" y1="20" x2="120" y2="360" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="200" y1="20" x2="200" y2="360" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="280" y1="20" x2="280" y2="360" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="360" y1="20" x2="360" y2="360" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="440" y1="20" x2="440" y2="360" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="520" y1="20" x2="520" y2="360" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          
          <line x1="20" y1="60" x2="540" y2="60" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="20" y1="140" x2="540" y2="140" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="20" y1="220" x2="540" y2="220" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="20" y1="300" x2="540" y2="300" stroke="#3D3D3D" strokeWidth="1" strokeDasharray="4 4" />
        </g>

        {/* Main Countertop Surface - Chef Prep Board */}
        <motion.rect
          x="80"
          y="60"
          width="400"
          height="260"
          rx="24"
          fill="url(#counterGrad)"
          stroke="#3D3D3D"
          strokeWidth="1.5"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />

        {/* Inner Cutting Board Line (Inlaid Wood styling) */}
        <rect
          x="96"
          y="76"
          width="368"
          height="228"
          rx="16"
          fill="none"
          stroke="#2E2E2E"
          strokeWidth="1"
          strokeDasharray="8 6"
        />

        {/* Central Bowl (Chef's mixing workspace) */}
        <g id="central-bowl">
          <motion.circle
            cx="280"
            cy="190"
            r="70"
            fill="#1E293B"
            stroke="#475569"
            strokeWidth="3"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 80 }}
          />
          <circle cx="280" cy="190" r="64" fill="#0F172A" />
          <circle
            cx="280"
            cy="190"
            r="50"
            fill="none"
            stroke="#334155"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </g>

        {/* Lemon Slice (Geometric accents) */}
        <g id="lemon-slice">
          <motion.circle
            cx="160"
            cy="130"
            r="20"
            fill="#F59E0B"
            initial={{ opacity: 0, x: -20, rotate: -30 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          />
          <circle cx="160" cy="130" r="17" fill="#FBBF24" />
          <circle cx="160" cy="130" r="15" fill="#FFFBEB" />
          {/* Lemon wedges */}
          <path d="M160 115 L160 145" stroke="#FBBF24" strokeWidth="1.5" />
          <path d="M145 130 L175 130" stroke="#FBBF24" strokeWidth="1.5" />
          <path d="M149.4 119.4 L170.6 140.6" stroke="#FBBF24" strokeWidth="1" />
          <path d="M149.4 140.6 L170.6 119.4" stroke="#FBBF24" strokeWidth="1" />
        </g>

        {/* Fresh Herb Leaves (Minimalist foliage) */}
        <g id="herb-leaves">
          <motion.path
            d="M380 115 C380 115, 395 105, 400 115 C405 125, 380 135, 380 135 C380 135, 375 125, 380 115 Z"
            fill="#10B981"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          />
          <motion.path
            d="M395 125 C395 125, 408 120, 412 128 C416 136, 395 142, 395 142 C395 142, 390 134, 395 125 Z"
            fill="#059669"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.4 }}
          />
        </g>

        {/* Tomato slice (geometric concentric shapes) */}
        <g id="tomato-slice">
          <motion.circle
            cx="400"
            cy="240"
            r="24"
            fill="#EF4444"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
          />
          <circle cx="400" cy="240" r="19" fill="#DC2626" />
          {/* Inner segments */}
          <circle cx="393" cy="235" r="4" fill="#B91C1C" />
          <circle cx="407" cy="235" r="4" fill="#B91C1C" />
          <circle cx="393" cy="245" r="4" fill="#B91C1C" />
          <circle cx="407" cy="245" r="4" fill="#B91C1C" />
        </g>

        {/* Smart connecting planner paths (Dashed saffron lines) */}
        <motion.path
          d="M 160 130 Q 210 140 235 160"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          initial={{ strokeDashoffset: 100 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ delay: 0.9, duration: 1.5 }}
        />

        <motion.path
          d="M 390 130 Q 320 120 295 145"
          fill="none"
          stroke="#14B8A6"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          initial={{ strokeDashoffset: 100 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ delay: 1.1, duration: 1.5 }}
        />

        <motion.path
          d="M 400 216 Q 340 220 310 210"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          initial={{ strokeDashoffset: 100 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ delay: 1.2, duration: 1.5 }}
        />

        {/* Small spices sprinkled on board */}
        <circle cx="210" cy="90" r="1.5" fill="#A8A8A0" />
        <circle cx="214" cy="94" r="1" fill="#A8A8A0" />
        <circle cx="218" cy="88" r="2" fill="#A8A8A0" />
        
        <circle cx="320" cy="290" r="1.5" fill="#EF4444" />
        <circle cx="325" cy="286" r="1" fill="#EF4444" />

        {/* Kitchen knife geometric representation */}
        <g id="knife">
          <motion.path
            d="M 120 250 L 230 250 L 210 262 L 120 262 Z"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.5 }}
          />
          {/* Handle */}
          <motion.rect
            x="70"
            y="248"
            width="50"
            height="14"
            rx="4"
            fill="#78350F"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.5 }}
          />
          <circle cx="85" cy="255" r="2" fill="#E2E8F0" />
          <circle cx="105" cy="255" r="2" fill="#E2E8F0" />
        </g>
      </svg>

      {/* Glassmorphic Recipe floating tip badge overlay */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-4 left-6 right-6 p-3 rounded-xl border border-white/5 glass flex items-center justify-between"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-accent-amber animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
            Active Planning Loop
          </span>
        </div>
        <span className="text-xs font-serif italic text-text-primary text-right">
          “Mise en place saves 40 mins/day”
        </span>
      </motion.div>
    </div>
  );
};

export default IllustrationHero;
