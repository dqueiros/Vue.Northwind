<template>
  <AppNavbar />

  <main class="p-10">
    <RouterView />
  </main>
</template>

<script setup lang="ts">
import AppNavbar from './layout/navbar/AppNavbar.vue'
import { RouterView } from 'vue-router'
</script>
