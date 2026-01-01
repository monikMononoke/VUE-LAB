<script setup lang="ts">
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import MealListModal from "./MealListModal.vue";
import { DAYS_LIST } from "@/constants/days";
import { useMealsStore } from "@/stores/meals";
import { useWeeklyPlanExport } from "@/composables/useWeeklyPlanExport";

const router = useRouter();
const mealsStore = useMealsStore();

const { copyToClipboard, isCopying, copySuccess, copyError } = useWeeklyPlanExport({
  getMeals: () => mealsStore.meals,
  daysOrder: DAYS_LIST.map((day) => day.name),
});

const handleClick = (name: string) => {
  if ("startViewTransition" in document) {
    document.startViewTransition(() => router.push(`/daily-meal/${name}`));
  } else {
    router.push(`/daily-meal/${name}`);
  }
};

onMounted(() => {
  mealsStore.fetchAllMeals();
});
</script>

<template>
  <main class="px-4 py-6 space-y-4">
    <div class="flex flex-row items-center justify-end gap-4 w-full max-w-10/12 mx-auto">
      <button
        class="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded shadow-sm transition disabled:opacity-60 disabled:cursor-not-allowed"
        @click="copyToClipboard"
        :disabled="isCopying"
      >
        {{ isCopying ? "Copiando..." : copySuccess ? "✓ Copiado" : "Copiar plan semanal" }}
      </button>
      <span v-if="copyError" class="text-sm text-red-600">
        {{ copyError }}
      </span>
    </div>

    <MealListModal :daysList="DAYS_LIST" :handle-click="handleClick" />
  </main>
</template>
