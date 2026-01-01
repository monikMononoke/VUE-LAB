import FavouriteMeals from "@/views/FavoriteMeals.vue";
import WeeklyMeal from "@/views/WeeklyMeal.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: WeeklyMeal,
    },
    {
      path: "/daily-meal/:dayName",
      name: "daily-meal",
      component: WeeklyMeal,
    },
    {
      path: "/favourite-meals",
      name: "favourite-meals",
      component: FavouriteMeals,
    },
  ],
});

export default router;
