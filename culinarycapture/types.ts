export interface Ingredient {
  id: string;
  quantity: string;
  unit: string;
  name: string;
  recipeTitle: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  ingredients: Omit<Ingredient, 'id' | 'recipeTitle'>[];
  instructions: string[];
  imageUrl: string;
  category: string;
}