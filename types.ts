export interface GeneratedProduct {
  name: string;
  description: string;
  flavorProfile: string;
  magicEffect: string;
  nutritionFacts: {
    label: string;
    value: string;
  }[];
  imageUrl?: string;
}

export interface GeneratorState {
  isLoading: boolean;
  step: 'idle' | 'generating_text' | 'generating_image' | 'complete' | 'error';
  error: string | null;
  product: GeneratedProduct | null;
}

export interface UserInput {
  baseItem: string;
  vibe: string;
  colorPalette: string;
}