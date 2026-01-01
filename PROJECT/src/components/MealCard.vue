<script setup lang="ts">
import type { Meal } from "@/types";
import { useInlineEdit } from "@/composables/useInlineEdit";
import IconFavorite from "./IconFavorite.vue";
import IconDelete from "./IconDelete.vue";

const props = defineProps<{
  dailyMeal: Meal | null;
  toggleFavorite: () => void;
  handleDelete: () => void;
  updateMealName?: (id: number, name: string) => void;
}>();

const { isEditing, handleBlur, handleKeydown, handleFocus } = useInlineEdit(
  (newName: string) => {
    if (props.dailyMeal && props.updateMealName) {
      props.updateMealName(props.dailyMeal.id, newName);
    }
  },
  () => props.dailyMeal?.name || ""
);
</script>

<template>
  <div
    v-if="props.dailyMeal"
    class="mb-2 p-4 rounded border-2 bg-[#f6fcf6] border-zinc-400 shadow-sm hover:bg-white transition-colors focus:bg-[#f9f9f9]"
  >
    <div class="flex items-center justify-between">
      <h3
        contenteditable
        spellcheck="false"
        @blur="handleBlur"
        @keydown="handleKeydown"
        @focus="handleFocus"
        class="text-lg font-semibold cursor-text transition-colors outline-none"
        :class="isEditing ? 'text-gray-500' : 'text-gray-800'"
      >
        {{ props.dailyMeal.name }}
      </h3>
      <div class="flex items-center gap-4">
        <span
          @click="toggleFavorite"
          :class="props.dailyMeal.isFavorite ? 'text-red-500' : 'text-zinc-500'"
          class="text-xl cursor-pointer"
          ><IconFavorite
        /></span>

        <span @click="handleDelete" class="cursor-pointer"><IconDelete /></span>
      </div>
    </div>
  </div>
  <div v-else>
    <p>No meal data available.</p>
  </div>
</template>
