<template>
  <nav class="bg-gray-900 text-white shadow-md">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex justify-between h-16 items-center">
        <h1 class="text-xl font-bold">Northwind</h1>

        <div class="space-x-6">
          <RouterLink to="/" class="hover:text-blue-400"> Home </RouterLink>

          <RouterLink to="/categories" class="hover:text-blue-400"> Categories </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
