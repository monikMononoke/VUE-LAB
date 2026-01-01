<script setup lang="ts">
const searchInput = defineModel<string>("searchInput", { required: true });

const props = defineProps<{
  updateSearch: () => void;
  clearSearch: () => void;
  filteredMeals: { name: string; days: string[] }[];
}>();
</script>

<template>
  <div class="p-4 bg-white rounded-lg shadow-md w-full mt-4 max-h-44 overflow-hidden flex flex-col">
    <div class="flex items-center gap-2 w-full shrink-0">
      <input
        v-model="searchInput"
        @input="props.updateSearch"
        type="text"
        placeholder="Search meals..."
        class="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
      />
      <button
        v-if="searchInput"
        @click="props.clearSearch"
        class="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition-colors whitespace-nowrap"
      >
        Clear
      </button>
    </div>
    <div
      v-if="searchInput && props.filteredMeals.length > 0"
      class="mt-4 space-y-2 overflow-y-auto flex-1"
    >
      <div
        v-for="result in props.filteredMeals"
        :key="result.name"
        class="p-3 bg-gray-50 rounded-md border border-gray-200"
      >
        <p class="font-semibold text-gray-800">{{ result.name }}</p>
        <p class="text-sm text-gray-600 mt-1">
          Days: <span class="font-medium">{{ result.days.join(", ") }}</span>
        </p>
      </div>
    </div>
    <div
      v-else-if="searchInput && props.filteredMeals.length === 0"
      class="mt-4 text-gray-500 text-center"
    >
      No meals found
    </div>
  </div>
</template>
