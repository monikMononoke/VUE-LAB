<script setup lang="ts">
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import MainView from "@/components/MainView.vue";
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <MainView class="flex-1" />
    <AppFooter />
  </div>
</template>

<style scoped></style>
