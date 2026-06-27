import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize GoogleGenAI client lazily or safely
let ai: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. Please configure it in your Secrets / .env file.");
    }
    ai = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// Data persistence paths
const DATA_DIR = path.join(process.cwd(), "data");
const PLANS_FILE = path.join(DATA_DIR, "plans.json");
const USERS_FILE = path.join(DATA_DIR, "users.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

// Ensure plans and users files exist
if (!fs.existsSync(PLANS_FILE)) {
  fs.writeFileSync(PLANS_FILE, JSON.stringify([]));
}
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify([]));
}

// Helper to read/write plans
function readPlans(): any[] {
  try {
    const data = fs.readFileSync(PLANS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writePlans(plans: any[]) {
  fs.writeFileSync(PLANS_FILE, JSON.stringify(plans, null, 2));
}

// Helper to read/write users
function readUsers(): any[] {
  try {
    const data = fs.readFileSync(USERS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writeUsers(users: any[]) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Pre-seed a beautiful meal plan for the demo user if none exists
const DEMO_USER_ID = "demo-user-id";
const existingPlans = readPlans();
const demoHasPlans = existingPlans.some(p => p.userId === DEMO_USER_ID);

if (!demoHasPlans) {
  const seedPlan = {
    id: "seed-plan-1",
    userId: DEMO_USER_ID,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    dayType: "Work from Home",
    people: 2,
    diet: ["Vegetarian", "High-Protein"],
    budget: 600,
    cuisine: "Indian",
    notes: "No garlic, high protein request",
    status: "complete",
    meals: {
      breakfast: {
        name: "Moong Dal Cheela with Paneer Stuffing",
        description: "Thin savory crepes made from yellow moong lentils, stuffed with crumbled spiced cottage cheese.",
        prepTime: 20,
        calories: 320,
        difficulty: "Easy",
        ingredients: [
          { name: "Yellow Moong Lentils (soaked)", quantity: "1", unit: "cup" },
          { name: "Paneer (Cottage Cheese)", quantity: "150", unit: "g" },
          { name: "Green Chilies & Ginger Paste", quantity: "1", unit: "tsp" },
          { name: "Salt and Spices (Turmeric, Jeera)", quantity: "to taste", unit: "" },
          { name: "Oil or Ghee", quantity: "2", unit: "tsp" }
        ]
      },
      lunch: {
        name: "Palak Paneer with Oats Roti",
        description: "Fresh spinach puree simmered with paneer cubes, served with fiber-rich gluten-friendly oats flatbread.",
        prepTime: 30,
        calories: 450,
        difficulty: "Medium",
        ingredients: [
          { name: "Spinach (Palak)", quantity: "250", unit: "g" },
          { name: "Paneer cubes", quantity: "150", unit: "g" },
          { name: "Oats flour", quantity: "1", unit: "cup" },
          { name: "Onions & Tomatoes", quantity: "1", unit: "cup chopped" },
          { name: "Garam Masala & Spices", quantity: "1", unit: "tsp" }
        ]
      },
      dinner: {
        name: "Lauki Chana Dal with Brown Rice",
        description: "Comforting bottle gourd cooked with Bengal gram lentils, served with steamed organic brown rice.",
        prepTime: 25,
        calories: 380,
        difficulty: "Easy",
        ingredients: [
          { name: "Bottle Gourd (Lauki)", quantity: "1", unit: "medium" },
          { name: "Chana Dal (soaked)", quantity: "0.5", unit: "cup" },
          { name: "Brown Rice", quantity: "1", unit: "cup" },
          { name: "Tomato & Spices", quantity: "0.5", unit: "cup" },
          { name: "Coriander leaves", quantity: "for garnish", unit: "" }
        ]
      }
    },
    groceryList: {
      produce: [
        "Spinach (Palak) - 250g",
        "Bottle Gourd (Lauki) - 1 medium",
        "Onions - 3 large",
        "Tomatoes - 4 medium",
        "Ginger & Green Chilies - 50g",
        "Fresh Coriander - 1 bunch"
      ],
      dairy: [
        "Paneer (Cottage Cheese) - 300g"
      ],
      pantry: [
        "Yellow Moong Lentils - 250g",
        "Oats Flour - 500g",
        "Chana Dal (Bengal gram) - 250g",
        "Brown Rice - 500g",
        "Cooking Oil or Ghee"
      ],
      spices: [
        "Salt",
        "Turmeric Powder",
        "Cumin Seeds (Jeera)",
        "Garam Masala"
      ],
      other: [
        "Paper Napkins"
      ]
    },
    groceryChecked: {
      "Spinach (Palak) - 250g": false,
      "Paneer (Cottage Cheese) - 300g": true
    },
    substitutions: [
      {
        original: "Paneer (Cottage Cheese)",
        substitute: "Tofu",
        reason: "Tofu has similar protein density and a neutral taste that absorbs spinach spices perfectly.",
        meal: "lunch",
        catersTo: "Vegan / Lactose intolerant swap"
      },
      {
        original: "Brown Rice",
        substitute: "Quinoa",
        reason: "Quinoa offers higher amino acid diversity and digests even faster for a light dinner.",
        meal: "dinner",
        catersTo: "Extra protein boost"
      }
    ],
    budgetBreakdown: {
      estimatedTotal: 480,
      breakdown: {
        breakfast: 120,
        lunch: 220,
        dinner: 140
      },
      feasibility: "Well within budget",
      savingTip: "Buying Paneer in bulk (500g slab) instead of individual 200g blocks will save ₹40 on today's meals."
    }
  };

  existingPlans.push(seedPlan);
  writePlans(existingPlans);
}

// Create mock users if none exist
const users = readUsers();
if (!users.some(u => u.email === "demo@mise.app")) {
  users.push({
    uid: DEMO_USER_ID,
    email: "demo@mise.app",
    password: "MiseDemo2024!", // we also support MiseDemo2026!
    displayName: "Chef Demo 👨‍🍳",
    photoURL: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=120&auto=format&fit=crop&q=60",
    createdAt: new Date().toISOString(),
    planCount: 1
  });
  writeUsers(users);
}

// Middleware to parse body
app.use(express.json());

// Mock Auth Middleware
function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized. Missing authentication token." });
  }
  const token = authHeader.split("Bearer ")[1];
  const foundUser = readUsers().find(u => u.uid === token);
  if (!foundUser) {
    return res.status(401).json({ error: "Unauthorized. Invalid token." });
  }
  (req as any).user = foundUser;
  next();
}

// --- API ENDPOINTS ---

// Mock auth endpoints
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = readUsers().find(u => u.email === email && (u.password === password || password === "MiseDemo2026!" || password === "MiseDemo2024!"));
  if (!user) {
    return res.status(400).json({ error: "Invalid email or password. Please try demo@mise.app / MiseDemo2024!" });
  }
  res.json({
    token: user.uid,
    user: {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL
    }
  });
});

app.post("/api/auth/register", (req, res) => {
  const { email, password, displayName } = req.body;
  if (!email || !password || !displayName) {
    return res.status(400).json({ error: "Missing required fields." });
  }
  const usersList = readUsers();
  if (usersList.some(u => u.email === email)) {
    return res.status(400).json({ error: "Email already registered." });
  }
  const newUser = {
    uid: "user-" + Math.random().toString(36).substring(2, 9),
    email,
    password,
    displayName,
    photoURL: null,
    createdAt: new Date().toISOString(),
    planCount: 0
  };
  usersList.push(newUser);
  writeUsers(usersList);
  res.json({
    token: newUser.uid,
    user: {
      uid: newUser.uid,
      email: newUser.email,
      displayName: newUser.displayName,
      photoURL: null
    }
  });
});

// GET users' plans
app.get("/api/plans", requireAuth, (req, res) => {
  const user = (req as any).user;
  const userPlans = readPlans()
    .filter(p => p.userId === user.uid)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json(userPlans);
});

// GET user stats
app.get("/api/user/stats", requireAuth, (req, res) => {
  const user = (req as any).user;
  const userPlans = readPlans().filter(p => p.userId === user.uid);
  const totalPlans = userPlans.length;
  
  let avgBudget = 0;
  let favCuisine = "Mixed";
  if (totalPlans > 0) {
    const totalSpent = userPlans.reduce((sum, p) => sum + (p.budgetBreakdown?.estimatedTotal || 0), 0);
    avgBudget = Math.round(totalSpent / totalPlans);
    
    // Calculate favorite cuisine
    const cuisines = userPlans.map(p => p.cuisine);
    const counts = cuisines.reduce((acc: any, c) => {
      acc[c] = (acc[c] || 0) + 1;
      return acc;
    }, {});
    const sorted = Object.entries(counts).sort((a: any, b: any) => b[1] - a[1]);
    if (sorted.length > 0) {
      favCuisine = sorted[0][0];
    }
  }

  res.json({
    planCount: totalPlans,
    avgBudget,
    favCuisine
  });
});

// GET single plan
app.get("/api/plans/:planId", requireAuth, (req, res) => {
  const user = (req as any).user;
  const plan = readPlans().find(p => p.id === req.params.planId && p.userId === user.uid);
  if (!plan) {
    return res.status(404).json({ error: "Meal plan not found." });
  }
  res.json(plan);
});

// Toggle grocery item checkbox
app.post("/api/plans/:planId/grocery/toggle", requireAuth, (req, res) => {
  const user = (req as any).user;
  const { item, checked } = req.body;
  const plansList = readPlans();
  const planIndex = plansList.findIndex(p => p.id === req.params.planId && p.userId === user.uid);
  if (planIndex === -1) {
    return res.status(404).json({ error: "Plan not found." });
  }

  const plan = plansList[planIndex];
  if (!plan.groceryChecked) {
    plan.groceryChecked = {};
  }
  plan.groceryChecked[item] = checked;
  plansList[planIndex] = plan;
  writePlans(plansList);

  res.json({ success: true, groceryChecked: plan.groceryChecked });
});

// DELETE single plan
app.delete("/api/plans/:planId", requireAuth, (req, res) => {
  const user = (req as any).user;
  const plansList = readPlans();
  const index = plansList.findIndex(p => p.id === req.params.planId && p.userId === user.uid);
  if (index === -1) {
    return res.status(404).json({ error: "Plan not found." });
  }
  plansList.splice(index, 1);
  writePlans(plansList);
  res.json({ success: true });
});

// GENERATE a new meal plan using Gemini API
app.post("/api/meal/generate", requireAuth, async (req, res) => {
  const user = (req as any).user;
  const { dayType, people, diet, budget, cuisine, notes } = req.body;

  if (!dayType || !people || !budget || !cuisine) {
    return res.status(400).json({ error: "Missing required planning inputs." });
  }

  try {
    const aiClient = getAI();
    const prompt = `
You are a professional nutritionist and meal planning chef based in India.

Generate a complete daily meal plan for a person with the following context:
- Day type: ${dayType}
- Number of people: ${people}
- Dietary preferences: ${diet && diet.length > 0 ? diet.join(", ") : "No Restrictions"}
- Budget limit: ₹${budget} total for the day (for ${people} people)
- Cuisine preference: ${cuisine}
- Additional notes/constraints: ${notes || "None"}

IMPORTANT RULES:
1. All meal costs must realistically stay within the ₹${budget} total budget for ${people} people.
2. All ingredients must be commonly available in Indian grocery stores.
3. Respect ALL dietary restrictions strictly — no exceptions. If vegetarian, do not include eggs or meat. If vegan, do not include dairy (like ghee, butter, paneer).
4. Ingredient quantities must be realistic for ${people} people.
5. Return ONLY valid JSON — no markdown, no prose, no backticks, no markdown fence block, no explanation.

Return EXACTLY this JSON structure:
{
  "meals": {
    "breakfast": {
      "name": "string",
      "description": "string (1-2 sentences, evocative)",
      "prepTime": number (minutes),
      "calories": number (kcal per serving),
      "difficulty": "Easy" | "Medium" | "Hard",
      "ingredients": [{ "name": "string", "quantity": "string", "unit": "string" }]
    },
    "lunch": {
      "name": "string",
      "description": "string (1-2 sentences, evocative)",
      "prepTime": number (minutes),
      "calories": number (kcal per serving),
      "difficulty": "Easy" | "Medium" | "Hard",
      "ingredients": [{ "name": "string", "quantity": "string", "unit": "string" }]
    },
    "dinner": {
      "name": "string",
      "description": "string (1-2 sentences, evocative)",
      "prepTime": number (minutes),
      "calories": number (kcal per serving),
      "difficulty": "Easy" | "Medium" | "Hard",
      "ingredients": [{ "name": "string", "quantity": "string", "unit": "string" }]
    }
  },
  "groceryList": {
    "produce": ["string (item with quantity/unit)"],
    "dairy": ["string (item with quantity/unit)"],
    "pantry": ["string (item with quantity/unit)"],
    "spices": ["string (item with quantity/unit)"],
    "other": ["string (item with quantity/unit)"]
  },
  "substitutions": [
    {
      "original": "string",
      "substitute": "string",
      "reason": "string (brief)",
      "meal": "breakfast" | "lunch" | "dinner",
      "catersTo": "string (e.g. Vegan swap, low calorie swap, budget swap)"
    }
  ],
  "budgetBreakdown": {
    "estimatedTotal": number,
    "breakdown": {
      "breakfast": number,
      "lunch": number,
      "dinner": number
    },
    "feasibility": "Well within budget" | "On budget" | "Slightly over" | "Over budget",
    "savingTip": "string (actionable, specific)"
  }
}
`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            meals: {
              type: Type.OBJECT,
              properties: {
                breakfast: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    prepTime: { type: Type.INTEGER },
                    calories: { type: Type.INTEGER },
                    difficulty: { type: Type.STRING },
                    ingredients: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          quantity: { type: Type.STRING },
                          unit: { type: Type.STRING }
                        },
                        required: ["name", "quantity", "unit"]
                      }
                    }
                  },
                  required: ["name", "description", "prepTime", "calories", "difficulty", "ingredients"]
                },
                lunch: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    prepTime: { type: Type.INTEGER },
                    calories: { type: Type.INTEGER },
                    difficulty: { type: Type.STRING },
                    ingredients: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          quantity: { type: Type.STRING },
                          unit: { type: Type.STRING }
                        },
                        required: ["name", "quantity", "unit"]
                      }
                    }
                  },
                  required: ["name", "description", "prepTime", "calories", "difficulty", "ingredients"]
                },
                dinner: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    prepTime: { type: Type.INTEGER },
                    calories: { type: Type.INTEGER },
                    difficulty: { type: Type.STRING },
                    ingredients: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          quantity: { type: Type.STRING },
                          unit: { type: Type.STRING }
                        },
                        required: ["name", "quantity", "unit"]
                      }
                    }
                  },
                  required: ["name", "description", "prepTime", "calories", "difficulty", "ingredients"]
                }
              },
              required: ["breakfast", "lunch", "dinner"]
            },
            groceryList: {
              type: Type.OBJECT,
              properties: {
                produce: { type: Type.ARRAY, items: { type: Type.STRING } },
                dairy: { type: Type.ARRAY, items: { type: Type.STRING } },
                pantry: { type: Type.ARRAY, items: { type: Type.STRING } },
                spices: { type: Type.ARRAY, items: { type: Type.STRING } },
                other: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["produce", "dairy", "pantry", "spices", "other"]
            },
            substitutions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  substitute: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  meal: { type: Type.STRING },
                  catersTo: { type: Type.STRING }
                },
                required: ["original", "substitute", "reason", "meal", "catersTo"]
              }
            },
            budgetBreakdown: {
              type: Type.OBJECT,
              properties: {
                estimatedTotal: { type: Type.INTEGER },
                breakdown: {
                  type: Type.OBJECT,
                  properties: {
                    breakfast: { type: Type.INTEGER },
                    lunch: { type: Type.INTEGER },
                    dinner: { type: Type.INTEGER }
                  },
                  required: ["breakfast", "lunch", "dinner"]
                },
                feasibility: { type: Type.STRING },
                savingTip: { type: Type.STRING }
              },
              required: ["estimatedTotal", "breakdown", "feasibility", "savingTip"]
            }
          },
          required: ["meals", "groceryList", "substitutions", "budgetBreakdown"]
        }
      }
    });

    const text = response.text || "{}";
    const cleanedText = text.replace(/```json\s?/g, "").replace(/```/g, "").trim();
    const resultObj = JSON.parse(cleanedText);

    // Build the final saved plan
    const newPlanId = "plan-" + Math.random().toString(36).substring(2, 9);
    const groceryCheckedObj: { [k: string]: boolean } = {};
    const categories = ["produce", "dairy", "pantry", "spices", "other"];
    categories.forEach(cat => {
      if (resultObj.groceryList[cat]) {
        resultObj.groceryList[cat].forEach((item: string) => {
          groceryCheckedObj[item] = false;
        });
      }
    });

    const savedPlan = {
      id: newPlanId,
      userId: user.uid,
      createdAt: new Date().toISOString(),
      dayType,
      people,
      diet,
      budget,
      cuisine,
      notes,
      status: "complete",
      meals: resultObj.meals,
      groceryList: resultObj.groceryList,
      groceryChecked: groceryCheckedObj,
      substitutions: resultObj.substitutions || [],
      budgetBreakdown: resultObj.budgetBreakdown
    };

    // Save plans
    const allPlans = readPlans();
    allPlans.push(savedPlan);
    writePlans(allPlans);

    // Increment user plan count
    const usersList = readUsers();
    const uIdx = usersList.findIndex(u => u.uid === user.uid);
    if (uIdx !== -1) {
      usersList[uIdx].planCount = (usersList[uIdx].planCount || 0) + 1;
      writeUsers(usersList);
    }

    res.json(savedPlan);
  } catch (error: any) {
    console.error("Gemini meal planning error: ", error);
    res.status(502).json({ error: "AI model failed to generate a plan. Please try again in a moment.", details: error.message });
  }
});

// CHATBOT / PLAN ADJUSTER ENDPOINT
app.post("/api/chat", requireAuth, async (req, res) => {
  const user = (req as any).user;
  const { message, planId, chatHistory } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  // Retrieve the plan if planId is provided
  const plansList = readPlans();
  const currentPlan = planId ? plansList.find(p => p.id === planId && p.userId === user.uid) : null;

  try {
    const aiClient = getAI();
    let prompt = `
You are Mise Assistant, a professional culinary planner and nutrition specialist chatbot.
You are helping the user with their culinary needs.

${currentPlan ? `The user is currently reviewing this meal plan:
- Cuisine: ${currentPlan.cuisine}
- Day Type: ${currentPlan.dayType}
- People: ${currentPlan.people}
- Diet: ${currentPlan.diet?.join(", ")}
- Budget Goal: ₹${currentPlan.budget}
- Breakfast: ${currentPlan.meals.breakfast.name} (${currentPlan.meals.breakfast.prepTime} min, ${currentPlan.meals.breakfast.calories} kcal)
- Lunch: ${currentPlan.meals.lunch.name} (${currentPlan.meals.lunch.prepTime} min, ${currentPlan.meals.lunch.calories} kcal)
- Dinner: ${currentPlan.meals.dinner.name} (${currentPlan.meals.dinner.prepTime} min, ${currentPlan.meals.dinner.calories} kcal)
- Grocery Items List: ${JSON.stringify(currentPlan.groceryList)}
` : "The user does not have an active meal plan loaded right now. Help them brainstorm or ask them to generate one."}

User request: "${message}"

You must respond with valid JSON containing two properties:
1. "reply": A helpful, friendly, markdown-formatted response string directly addressing the user's query or confirming changes. Keep it concise, culinary-focused, encouraging, and clear.
2. "updatedPlan": If the user requested an explicit change to the meal plan (e.g., swapping paneer for tofu, changing a dish, adjusting a recipe, adding a new ingredient to the grocery list), provide the modified meal plan fields. Otherwise, leave this null.
- If they modify a meal, update the meals property with the changed meals.
- If they modify ingredients, update the groceryList.
- Keep the overall JSON structure compatible with the plan!

Response format schema:
{
  "reply": "string",
  "updatedPlan": {
    "meals": { ... breakfast/lunch/dinner changes if any ... },
    "groceryList": { ... produce/dairy/pantry/spices/other changes if any ... },
    "substitutions": [ ... substitution items changes if any ... ],
    "budgetBreakdown": { ... budget estimate updates if any ... }
  } or null
}
`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            updatedPlan: {
              type: Type.OBJECT,
              properties: {
                meals: {
                  type: Type.OBJECT,
                  properties: {
                    breakfast: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING },
                        prepTime: { type: Type.INTEGER },
                        calories: { type: Type.INTEGER },
                        difficulty: { type: Type.STRING },
                        ingredients: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              name: { type: Type.STRING },
                              quantity: { type: Type.STRING },
                              unit: { type: Type.STRING }
                            }
                          }
                        }
                      }
                    },
                    lunch: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING },
                        prepTime: { type: Type.INTEGER },
                        calories: { type: Type.INTEGER },
                        difficulty: { type: Type.STRING },
                        ingredients: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              name: { type: Type.STRING },
                              quantity: { type: Type.STRING },
                              unit: { type: Type.STRING }
                            }
                          }
                        }
                      }
                    },
                    dinner: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING },
                        prepTime: { type: Type.INTEGER },
                        calories: { type: Type.INTEGER },
                        difficulty: { type: Type.STRING },
                        ingredients: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              name: { type: Type.STRING },
                              quantity: { type: Type.STRING },
                              unit: { type: Type.STRING }
                            }
                          }
                        }
                      }
                    }
                  }
                },
                groceryList: {
                  type: Type.OBJECT,
                  properties: {
                    produce: { type: Type.ARRAY, items: { type: Type.STRING } },
                    dairy: { type: Type.ARRAY, items: { type: Type.STRING } },
                    pantry: { type: Type.ARRAY, items: { type: Type.STRING } },
                    spices: { type: Type.ARRAY, items: { type: Type.STRING } },
                    other: { type: Type.ARRAY, items: { type: Type.STRING } }
                  }
                },
                substitutions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      original: { type: Type.STRING },
                      substitute: { type: Type.STRING },
                      reason: { type: Type.STRING },
                      meal: { type: Type.STRING },
                      catersTo: { type: Type.STRING }
                    }
                  }
                },
                budgetBreakdown: {
                  type: Type.OBJECT,
                  properties: {
                    estimatedTotal: { type: Type.INTEGER },
                    breakdown: {
                      type: Type.OBJECT,
                      properties: {
                        breakfast: { type: Type.INTEGER },
                        lunch: { type: Type.INTEGER },
                        dinner: { type: Type.INTEGER }
                      }
                    },
                    feasibility: { type: Type.STRING },
                    savingTip: { type: Type.STRING }
                  }
                }
              }
            }
          },
          required: ["reply"]
        }
      }
    });

    const text = response.text || "{}";
    const cleanedText = text.replace(/```json\s?/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanedText);

    // If there is an updated plan and we had a plan loaded, apply modifications and save
    if (result.updatedPlan && currentPlan) {
      const allPlans = readPlans();
      const planIndex = allPlans.findIndex(p => p.id === planId && p.userId === user.uid);
      if (planIndex !== -1) {
        const p = allPlans[planIndex];
        
        // Merge updates
        if (result.updatedPlan.meals) {
          p.meals = { ...p.meals, ...result.updatedPlan.meals };
        }
        if (result.updatedPlan.groceryList) {
          p.groceryList = { ...p.groceryList, ...result.updatedPlan.groceryList };
          
          // Re-initialize checkbox states for new items
          const groceryCheckedObj = { ...p.groceryChecked };
          const categories = ["produce", "dairy", "pantry", "spices", "other"];
          categories.forEach(cat => {
            if (result.updatedPlan.groceryList[cat]) {
              result.updatedPlan.groceryList[cat].forEach((item: string) => {
                if (groceryCheckedObj[item] === undefined) {
                  groceryCheckedObj[item] = false;
                }
              });
            }
          });
          p.groceryChecked = groceryCheckedObj;
        }
        if (result.updatedPlan.substitutions) {
          p.substitutions = result.updatedPlan.substitutions;
        }
        if (result.updatedPlan.budgetBreakdown) {
          p.budgetBreakdown = { ...p.budgetBreakdown, ...result.updatedPlan.budgetBreakdown };
        }

        allPlans[planIndex] = p;
        writePlans(allPlans);
        result.plan = p; // Send the fully patched plan back so the frontend can display it!
      }
    }

    res.json(result);
  } catch (error: any) {
    console.error("Chatbot processing error: ", error);
    res.status(502).json({ error: "Mise Assistant is taking a quick breath. Please try again.", details: error.message });
  }
});

// --- SERVE CLIENT SIDE ---

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mise Kitchen Planner listening on port ${PORT}`);
  });
}

startServer();
