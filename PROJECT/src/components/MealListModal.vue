<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useMealsStore } from "@/stores/meals";
import MealCard from "./MealCard.vue";

defineProps<{
  daysList: { name: string }[];
  handleClick: (name: string) => void;
}>();

const router = useRouter();
const route = useRoute();

const mealsStore = useMealsStore();

const selectedDayName = computed(() => (route.params.dayName as string) || null);
const selectedDayMeals = computed(() => {
  const dayName = selectedDayName.value;
  if (!dayName) return [];

  const mealsByDay = mealsStore.getMealsByDayName(dayName);
  return mealsByDay;
});

const closeModal = () => {
  if ("startViewTransition" in document) {
    document.startViewTransition(() => router.push("/"));
  } else {
    router.push("/");
  }
};

const toggleFavorite = (id: number) => {
  return async () => {
    await mealsStore.toggleFavorite(id);
  };
};

const handleDeleteMeal = (id: number) => {
  return async () => {
    await mealsStore.deleteMeal(id);
  };
};

const handleCreateMeal = async () => {
  await mealsStore.createMeal({
    day: selectedDayName.value || "Monday",
    name: "New Meal",
    isFavorite: false,
  });
};

const updateMealName = async (id: number, name: string) => {
  await mealsStore.updateMeal(id, { name });
};

const getMealsForDay = (dayName: string) => {
  return mealsStore.getMealsByDayName(dayName);
};

onMounted(() => {
  mealsStore.fetchAllMeals();
});
</script>

<template>
  <div class="grid grid-cols-2 gap-4 w-full max-w-10/12 mx-auto">
    <div
      class="dayContainer"
      @click="handleClick(day.name)"
      v-for="day in daysList"
      :key="day.name"
    >
      <div class="flex flex-col justify-between items-start w-full h-full">
        <div class="w-full">
          <h3 class="text-xl font-semibold mb-2">{{ day.name }}</h3>
          <div v-for="meal in getMealsForDay(day.name).slice(0, 2)" :key="meal.id">
            <p class="font-normal text-sm">{{ meal.name }}</p>
          </div>
        </div>
        <div class="mt-2 text-xs text-gray-600">
          {{ Math.min(2, getMealsForDay(day.name).length) }}/{{ getMealsForDay(day.name).length }}
        </div>
      </div>
    </div>
  </div>

  <Transition name="modal">
    <div
      v-if="selectedDayName"
      @click="closeModal"
      class="fixed inset-0 bg-zinc-800 bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div
        @click.stop
        class="bg-[#E8F5E9] rounded-lg p-6 max-w-2xl w-full mx-4 relative max-h-[90vh] flex flex-col"
      >
        <button
          @click="closeModal"
          class="absolute top-4 right-4 text-zinc-500 hover:text-zinc-700 text-2xl font-bold z-10"
          type="button"
        >
          ×
        </button>
        <h2 class="text-2xl font-bold mb-4 pr-8">{{ selectedDayName }}</h2>
        <div class="overflow-y-auto flex-1">
          <div v-if="selectedDayMeals.length > 0" class="space-y-4 pr-2">
            <MealCard
              v-for="meal in selectedDayMeals"
              :key="meal.id"
              :daily-meal="meal"
              :toggleFavorite="toggleFavorite(meal.id)"
              :handleDelete="handleDeleteMeal(meal.id)"
              :updateMealName="updateMealName"
            />
          </div>
        </div>
        <button
          class="mt-4 bg-[#4CAF50] hover:bg-[#45a049] text-white font-bold py-2 px-4 rounded shadow-md hover:shadow-lg transition-all"
          @click="handleCreateMeal"
        >
          Add meal
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.dayContainer {
  display: flex;
  justify-content: center;
  align-items: start;
  background-color: #c8e6c9;
  padding: 1rem;
  border-radius: 0.5rem;
  width: 100%;
  height: auto;
  margin-bottom: 0.5rem;
  cursor: pointer;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  transition: all 0.3s ease;

  &:hover {
    background-color: #a5d6a7;
    box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  }
}
</style>
