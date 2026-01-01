<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useMealsStore } from "@/stores/meals";
import MealForm from "./MealForm.vue";
import FilterInput from "./FilterInput.vue";
import IconClose from "./IconClose.vue";

const router = useRouter();
const route = useRoute();
const mealsStore = useMealsStore();

const homeRoute = "/";
const favouriteMealsRoute = "/favourite-meals";

const isOnFavouritesPage = computed(() => route.path === favouriteMealsRoute);

const handleRouteChange = (routeName: string) => {
  router.push(`${routeName}`);
};

const isActive = ref(false);
const isFilterActive = ref(false);
const searchInput = ref("");

const searchResults = computed(() => {
  if (!searchInput.value) return [];

  return mealsStore.filteredMeals.filter((meal) =>
    meal.name.toLowerCase().includes(searchInput.value.toLowerCase())
  );
});

const filteredMeals = computed(() => {
  const grouped = new Map<string, string[]>();

  searchResults.value.forEach((meal) => {
    const allMealsWithSameName = mealsStore.meals.filter((m) => m.name === meal.name);
    const days = allMealsWithSameName
      .map((m) => m.day)
      .filter((d): d is string => Boolean(d && d.trim()))
      .map((d) => d.trim());

    // Remove duplicates preserving order
    const uniqueDays: string[] = [];
    for (const d of days) {
      if (!uniqueDays.includes(d)) uniqueDays.push(d);
    }

    grouped.set(meal.name, uniqueDays);
  });

  return Array.from(grouped.entries()).map(([name, days]) => ({
    name,
    days,
  }));
});

const toggleMealForm = () => {
  if (isActive.value) {
    isActive.value = false;
    return;
  }
  isActive.value = true;
};

const handleFilter = () => {
  if (isFilterActive.value) {
    isFilterActive.value = false;
    searchInput.value = "";
    mealsStore.setSearchQuery("");
    return;
  }
  isFilterActive.value = true;
};

const updateSearch = () => {
  mealsStore.setSearchQuery(searchInput.value);
};

const clearSearch = () => {
  searchInput.value = "";
  mealsStore.setSearchQuery("");
};
</script>

<template>
  <header class="header">
    <div class="header-container">
      <div class="header-title">
        <h1 @click="handleRouteChange(homeRoute)" class="p-2 text-zinc-800 text-3xl font-bold">
          Meal planner
        </h1>
        <div class="flex flex-row gap-4 justify-end">
          <button @click="handleFilter" class="text-zinc-800 font-semibold mt-3 p-3 rounded">
            Filter
          </button>
          <button
            @click="handleRouteChange(favouriteMealsRoute)"
            :class="isOnFavouritesPage ? 'bg-[#FFE5CC]' : 'bg-[#FF9101]'"
            class="text-zinc-800 font-semibold mt-3 p-3 rounded"
          >
            Favorite
          </button>
          <button
            @click="toggleMealForm"
            :class="[isActive ? 'hidden' : 'block']"
            class="text-zinc-800 font-semibold mt-3 p-3 rounded"
          >
            Add meal
          </button>
          <button
            @click="toggleMealForm"
            :class="[isActive ? 'flex' : 'hidden']"
            class="text-zinc-800 font-semibold mt-3 p-3 rounded items-center gap-2"
            title="Close form"
          >
            <span>Close</span>
            <IconClose />
          </button>
        </div>
      </div>
      <Transition name="slide">
        <div v-if="isActive" class="header-form">
          <MealForm />
        </div>
      </Transition>
      <Transition name="slide">
        <div v-if="isFilterActive" class="header-form">
          <FilterInput
            v-model:searchInput="searchInput"
            :updateSearch="updateSearch"
            :clearSearch="clearSearch"
            :filteredMeals="filteredMeals"
          />
        </div>
      </Transition>
    </div>
  </header>
</template>

<style scoped>
button {
  width: 100px;
  background-color: #ff8a00;
  &:hover {
    background-color: #ffe5cc;
  }
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.7s ease;
  max-height: 500px;
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
