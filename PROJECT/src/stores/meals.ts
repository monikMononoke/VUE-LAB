import { ref, computed } from "vue";
import { defineStore } from "pinia";
import axios from "axios";
import type { Meal } from "@/types";

const API_URL = "http://localhost:3000/api/meals";

export const useMealsStore = defineStore("meals", () => {
  // State
  const meals = ref<Meal[]>([]);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);
  const searchQuery = ref<string>("");

  // Getters
  const favoriteMeals = computed(() => meals.value.filter((meal) => meal.isFavorite));

  const uniqueFavoriteMeals = computed(() => {
    const map = new Map<string, Meal>();
    for (const meal of meals.value) {
      if (!meal.isFavorite) continue;
      const key = meal.name.trim().toLowerCase();
      const existing = map.get(key);
      if (!existing) {
        map.set(key, meal);
        continue;
      }
      // Prefer canonical favorite entries without an assigned day
      const existingHasDay = Boolean(existing.day && existing.day.trim());
      const currentHasDay = Boolean(meal.day && meal.day.trim());
      if (existingHasDay && !currentHasDay) {
        map.set(key, meal);
      }
    }
    return Array.from(map.values());
  });

  const filteredMeals = computed(() => {
    if (!searchQuery.value) return meals.value;
    return meals.value.filter((meal) =>
      meal.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  });

  const getMealById = computed(() => {
    return (id: number) => meals.value.find((meal) => meal.id === id);
  });

  const getMealsByDayName = computed(() => {
    return (dayName: string) =>
      meals.value.filter((meal) => meal.day?.toLowerCase() === dayName.toLowerCase());
  });

  // Actions
  const fetchAllMeals = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await axios.get(API_URL);
      meals.value = response.data;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to fetch meals";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const toggleFavorite = async (id: number) => {
    // Prevent duplicate favorites by name (case-insensitive)
    const target = meals.value.find((m) => m.id === id);

    const mealName = target?.name.trim().toLowerCase();
    const newFavoriteState = !target?.isFavorite;

    if (newFavoriteState) {
      // Check if any instance with the same name is already a favorite
      const alreadyFavorite = meals.value.some(
        (m) => m.isFavorite && m.name.trim().toLowerCase() === mealName
      );
      if (alreadyFavorite) {
        // Do not toggle; keep state and surface info via error state
        return target;
      }
    }

    // Toggle favorite for the target meal
    const response = await axios.patch(`${API_URL}/${id}/favorite`);
    const updatedMeal = response.data;

    // Update the target meal in the store
    const index = meals.value.findIndex((meal) => meal.id === id);
    if (index !== -1) {
      meals.value[index] = updatedMeal;
    }

    // Update all other instances of the same meal (same name) with the new favorite state
    const otherInstances = meals.value.filter(
      (meal) => meal.name.trim().toLowerCase() === mealName && meal.id !== id
    );

    for (const meal of otherInstances) {
      const updateResponse = await axios.patch(`${API_URL}/${meal.id}/favorite`);
      const mealIndex = meals.value.findIndex((m) => m.id === meal.id);
      if (mealIndex !== -1) {
        meals.value[mealIndex] = updateResponse.data;
      }
    }

    return updatedMeal;
  };

  const createMeal = async (meal: Omit<Meal, "id">) => {
    try {
      const response = await axios.post(API_URL, meal);
      meals.value.push(response.data);
      return response.data;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to create meal";
      throw err;
    }
  };

  const updateMeal = async (id: number, meal: Partial<Meal>) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, meal);
      const index = meals.value.findIndex((m) => m.id === id);
      if (index !== -1) {
        meals.value[index] = response.data;
      }
      return response.data;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to update meal";
      throw err;
    }
  };

  const deleteMeal = async (id: number) => {
    try {
      // If the meal is a favorite, do not delete it; remove only its day assignment
      const existing = meals.value.find((meal) => meal.id === id);
      if (existing && existing.isFavorite) {
        const response = await axios.put(`${API_URL}/${id}`, { day: "" });
        const index = meals.value.findIndex((m) => m.id === id);
        if (index !== -1) {
          meals.value[index] = response.data;
        }
      } else {
        await axios.delete(`${API_URL}/${id}`);
        meals.value = meals.value.filter((meal) => meal.id !== id);
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to delete meal";
      throw err;
    }
  };

  const addFavoriteToDay = async (mealId: number, day: string) => {
    try {
      const sourceMeal = meals.value.find((meal) => meal.id === mealId);
      if (!sourceMeal) {
        throw new Error("Meal not found");
      }

      const newMeal: Omit<Meal, "id"> = {
        name: sourceMeal.name,
        day: day,
        // Mirror favorite status from the source so it shows accordingly
        isFavorite: sourceMeal.isFavorite,
      };

      const response = await axios.post(API_URL, newMeal);
      meals.value.push(response.data);
      return response.data;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to add favorite to day";
      throw err;
    }
  };

  const setSearchQuery = (query: string) => {
    searchQuery.value = query;
  };

  const deleteAllMeals = async () => {
    try {
      await axios.delete(API_URL);
      // Keep only favorite meals and remove their day assignment
      meals.value = meals.value
        .filter((meal) => meal.isFavorite)
        .map((meal) => ({ ...meal, day: "" }));
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Failed to delete all meals";
      throw err;
    }
  };

  return {
    // State
    meals,
    loading,
    error,
    searchQuery,
    // Getters
    favoriteMeals,
    uniqueFavoriteMeals,
    filteredMeals,
    getMealById,
    getMealsByDayName,
    // Actions
    fetchAllMeals,
    toggleFavorite,
    createMeal,
    updateMeal,
    deleteMeal,
    addFavoriteToDay,
    setSearchQuery,
    deleteAllMeals,
  };
});
