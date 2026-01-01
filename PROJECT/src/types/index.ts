export interface Meals {
  meals: Meal[];
}

export interface Meal {
  id: number;
  name: string;
  day: string;
  isFavorite: boolean;
}
