<script setup lang="ts">
import { ref } from "vue";
import { useMealsStore } from "@/stores/meals";
import { DAYS_OPTIONS } from "@/constants/days";

const { createMeal } = useMealsStore();

const mealName = ref("");
const selectedDay = ref("Monday");
const mealSubmitted = ref(false);

const handleSubmit = async (event: Event) => {
  event.preventDefault();

  try {
    await createMeal({
      day: selectedDay.value,
      name: mealName.value,
      isFavorite: false,
    });

    // Reset form
    mealName.value = "";
    selectedDay.value = "Monday";
    mealSubmitted.value = true;

    // Hide message after 3 seconds
    setTimeout(() => {
      mealSubmitted.value = false;
    }, 3000);
  } catch (error) {
    console.error("Error creating meal:", error);
  }
};
</script>

<template>
  <form @submit="handleSubmit">
    <div>
      <label for="meal-name">Meal Name:</label>
      <input v-model="mealName" type="text" id="meal-name" name="meal-name" required />
    </div>
    <div>
      <label for="day-select" class="text-sm text-gray-600">Add to:</label>
      <select
        id="day-select"
        v-model="selectedDay"
        class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option v-for="day in DAYS_OPTIONS" :key="day.value" :value="day.value">
          {{ day.label }}
        </option>
      </select>
    </div>
    <button type="submit" class="bg-[#FF9101] text-zinc-700 font-semibold mt-3 p-3 rounded">
      Add Meal
    </button>
    <Transition name="fade">
      <p v-if="mealSubmitted" class="text-[#648307] font-semibold mt-2">
        ✓ Meal added successfully!
      </p>
    </Transition>
  </form>
</template>

<style scoped>
button {
  background-color: #ff8a00;
  &:hover {
    background-color: #ffe5cc;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
