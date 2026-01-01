<script setup lang="ts">
import { ref } from "vue";
import type { Meal } from "@/types";
import IconFavorite from "@/components/IconFavorite.vue";
import { DAYS_OPTIONS } from "@/constants/days";

const props = defineProps<{
  meal: Meal;
  toggleFavorite: (id: number) => void;
  addFavoriteToDay: (id: number, day: string) => void;
}>();

const selectedDay = ref<string>("Monday");
const showSuccessMessage = ref<boolean>(false);

const handleAddToDay = () => {
  props.addFavoriteToDay(props.meal.id, selectedDay.value);
  showSuccessMessage.value = true;

  setTimeout(() => {
    showSuccessMessage.value = false;
  }, 2000);
};
</script>

<template>
  <div
    v-if="meal.name"
    :key="meal.id"
    class="flex flex-col bg-[#EECFD4] rounded-lg shadow-md p-4 mb-4 hover:bg-[#eab0c0]"
  >
    <div class="flex justify-center items-center gap-4">
      <div class="flex-1">
        <h3 class="text-lg font-semibold text-gray-800">{{ meal.name }}</h3>
      </div>
      <button
        @click="toggleFavorite(meal.id)"
        class="ml-4 p-2 text-red-500 hover:text-zinc-500 transition-colors"
        title="Remove from favorites"
      >
        <IconFavorite :is-favorite="meal.isFavorite" />
      </button>
    </div>

    <div class="mt-4 flex items-center gap-2">
      <select
        id="day-select"
        v-model="selectedDay"
        class="flex-1 px-3 py-2 rounded-md bg-[#f2e8ed] focus:outline-none focus:bg-[#f9f3f5]"
      >
        <option v-for="day in DAYS_OPTIONS" :key="day.value" :value="day.value">
          {{ day.label }}
        </option>
      </select>
      <button
        @click="handleAddToDay"
        class="px-4 py-2 bg-[#C287E8] text-white rounded-md hover:bg-[#e26d8c] transition-colors"
      >
        Add
      </button>
    </div>

    <Transition name="fade">
      <div v-if="showSuccessMessage" class="mt-2 text-sm text-green-700 font-semibold">
        ✓ Added to {{ selectedDay }}!
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
