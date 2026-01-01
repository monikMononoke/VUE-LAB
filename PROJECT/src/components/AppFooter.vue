<script setup lang="ts">
import { useMealsStore } from "@/stores/meals";

const mealsStore = useMealsStore();
</script>

<template>
  <footer>
    <div
      class="flex sm:flex-row justify-between items-center text-left bg-gray-200 text-zinc-600 p-2"
    >
      <span>&copy; 2025 Meal Planner App</span>
      <span
        ><button
          class="text-zinc-800 font-semibold mt-3 p-3 rounded flex items-center"
          @click="mealsStore.deleteAllMeals"
        >
          Delete All Meals
        </button></span
      >
    </div>
  </footer>
</template>

<style scoped>
button {
  background-color: #bc91ef;
  &:hover {
    background-color: #d6b9f0;
  }
}
</style>
