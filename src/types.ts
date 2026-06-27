export interface Ingredient {
  name: string;
  quantity: string;
  unit: string;
}

export interface Meal {
  name: string;
  description: string;
  prepTime: number; // minutes
  calories: number; // kcal
  difficulty: "Easy" | "Medium" | "Hard";
  ingredients: Ingredient[];
}

export interface Meals {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
}

export interface GroceryList {
  produce: string[];
  dairy: string[];
  pantry: string[];
  spices: string[];
  other: string[];
}

export interface Substitution {
  original: string;
  substitute: string;
  reason: string;
  meal: "breakfast" | "lunch" | "dinner";
  catersTo: string;
}

export interface BudgetBreakdown {
  estimatedTotal: number;
  breakdown: {
    breakfast: number;
    lunch: number;
    dinner: number;
  };
  feasibility: "Well within budget" | "On budget" | "Slightly over" | "Over budget";
  savingTip: string;
}

export interface MealPlan {
  id: string;
  createdAt: string;
  dayType: string;
  people: number;
  diet: string[];
  budget: number; // user specified budget limit
  cuisine: string;
  notes: string;
  status: "generating" | "complete" | "error";
  meals: Meals;
  groceryList: GroceryList;
  groceryChecked: { [item: string]: boolean };
  substitutions: Substitution[];
  budgetBreakdown: BudgetBreakdown;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  createdAt: string;
  planCount: number;
}
