# Mise — AI Daily Kitchen Planner 👨‍🍳

**Mise** (short for *Mise en Place*, meaning "everything in its place") is an intelligent, full-stack kitchen orchestrator that helps users plan, shop, and budget their daily culinary cycle. Powered by **Gemini 3.5 Flash**, Mise aligns your cooking with your daily schedule, active calorie requirements, local INR (₹) costs, and ingredient leftovers.

---

## ✦ Key Features

1. **Schedule-Tailored Meal Planning**: Instantly constructs Breakfast, Lunch, and Dinner plans adjusted for specific daily schedules (e.g., *Work from Home*, *Gym / Active*, *Office Days*).
2. **Interactive Mise Assistant Chatbot**: A virtual chef that guides you through recipes, handles ingredient swaps, and lets you modify your active meal plan dynamically (e.g., *"Change dinner to high-protein soup"* or *"Add garlic to lunch"*).
3. **Checkable Grocery List**: Automatically categories lists into *Produce, Dairy, Pantry, Spices, and Other*. Checked items are synchronized to the server in real time.
4. **INR Budget Feasibility Meter**: Estimates costs in ₹ and checks feasibility against your day's budget cap with dynamic savings tips.
5. **Smart Ingredient Substitutions**: Outlines immediate substitutions for missing ingredients, leftovers reuse, or custom diets.
6. **Chronological History Logs**: Browse, search, filter, and review previous days' culinary plans.

---

## 🛠 Tech Stack & Architecture

- **Frontend**: React 19, TypeScript, Tailwind CSS, Vite, Framer Motion
- **Backend**: Express (Node.js), TypeScript (`tsx`)
- **AI Orchestration**: Google GenAI SDK (`@google/genai` utilizing the ultra-fast `gemini-2.5-flash` model with rich structured JSON schema responses)
- **Bundler**: `esbuild` for compiling high-performance bundled commonJS server assets
- **Persistence**: File-based JSON data stores representing authenticated users and customized plans.

---

## 🚀 Local Installation & Setup

### 1. Clone the repository
Extract the contents or clone from your Git repository:
```bash
git clone <your-git-repo-url>
cd mise-kitchen-planner
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root and add your Google Gemini API key:
```env
GEMINI_API_KEY="your-actual-api-key"
```

### 4. Run Development Server
Boot the Express and Vite dev servers concurrently on Port 3000:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 5. Production Build
Compile frontend static files and bundle backend server into a production-ready file:
```bash
npm run build
npm start
```

---

## 👩‍💻 Guest Demo Access
When launching the application, click **"Use Demo Account"** inside the authentication dialog to instantly sign in with a pre-seeded, history-filled testing profile (`demo@mise.app`).
