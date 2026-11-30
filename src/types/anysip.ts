export type ScreenId =
  | 'inicio'
  | 'seletor'
  | 'resultados'
  | 'receitas'
  | 'detalhe'
  | 'sobre';

export type DrinkCategory = 'Smoothies' | 'Matcha' | 'Cafés' | 'Cocktails';

export type IngredientCategory =
  | 'Fruta & Verde'
  | 'Café & Chá'
  | 'Bases & Lácteos'
  | 'Extras & Destilados';

export type ResultViewState = 'auto' | 'vazio' | 'sem-resultados' | 'erro' | 'sucesso';

export interface PhotoCredit {
  author: string;
  source: string;
  license: string;
  isExample: boolean;
}

export interface MediaAsset {
  src: string | null;
  alt: string;
  objectPosition?: string;
  zoomScale?: number;
  blendMultiply?: boolean;
  motif:
    | 'matcha'
    | 'citrus'
    | 'mint'
    | 'berries'
    | 'coffee'
    | 'oats'
    | 'milk'
    | 'tonic'
    | 'cucumber'
    | 'basil'
    | 'honey'
    | 'ice'
    | 'banana'
    | 'spinach'
    | 'ginger'
    | 'gin'
    | 'rum'
    | 'cocoa'
    | 'glass-tall'
    | 'glass-short'
    | 'glass-coupe';
  credit: PhotoCredit;
}

export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  featuredOnHome?: boolean;
  media: MediaAsset;
}

export interface RecipeIngredient {
  ingredientId: string;
  amount: number;
  unit: 'ml' | 'g';
  note?: string;
  side: 'left' | 'right';
  glassAnchor: {
    x: number;
    y: number;
  };
}

export interface DrinkRecipe {
  id: string;
  name: string;
  subtitle: string;
  category: DrinkCategory;
  prepMinutes: number;
  servings: number;
  hasAlcohol: boolean;
  alcoholLabel: string;
  allergens: string;
  surfaceColor?: 'canvas' | 'lime' | 'blush';
  media: MediaAsset;
  ingredients: RecipeIngredient[];
  steps: string[];
}
