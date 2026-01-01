<script setup lang="ts">
import { onMounted } from "vue";
import { useMealsStore } from "@/stores/meals";
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import FavoriteCard from "@/components/FavoriteCard.vue";

const mealsStore = useMealsStore();

const toggleFavorite = (mealId: number) => {
  mealsStore.toggleFavorite(mealId);
};

const addFavoriteToDay = async (mealId: number, day: string) => {
  await mealsStore.addFavoriteToDay(mealId, day);
};

onMounted(() => {
  mealsStore.fetchAllMeals();
});
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <main class="flex-1">
      <div
        v-if="mealsStore.uniqueFavoriteMeals.length > 0"
        class="p-8 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 max-w-10/12 mx-auto"
      >
        <div v-for="meal in mealsStore.uniqueFavoriteMeals" :key="meal.id">
          <FavoriteCard
            :meal="meal"
            :toggle-favorite="toggleFavorite"
            :add-favorite-to-day="addFavoriteToDay"
          />
        </div>
      </div>
      <div v-else class="p-6">Your list is empty</div>
    </main>
    <AppFooter />
  </div>
</template>
