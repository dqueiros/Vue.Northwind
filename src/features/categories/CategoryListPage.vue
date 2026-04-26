<template>
  <div>
    <div class="flex justify-between mb-6">
      <h1 class="text-2xl font-bold">Categories</h1>

      <RouterLink to="/categories/create" class="bg-blue-600 text-white px-4 py-2 rounded">
        Nova Categoria
      </RouterLink>
    </div>

    <table class="w-full border">
      <thead class="bg-gray-100">
        <tr>
          <th class="p-2">ID</th>
          <th class="p-2">Nome</th>
          <th class="p-2">Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="item in categories" :key="item.categoryID">
          <td class="p-2">{{ item.categoryID }}</td>
          <td class="p-2">{{ item.categoryName }}</td>

          <td class="p-2 space-x-2">
            <RouterLink :to="`/categories/edit/${item.categoryID}`"> Editar </RouterLink>

            <button class="text-red-600" @click="remove(item.categoryID)">Excluir</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { CategoryService } from '../../services/category.service'
import type { Category } from '../../models/category.model'

const categories = ref<Category[]>([])

async function load() {
  const { data } = await CategoryService.getAll()
  categories.value = data
}

async function remove(id: number) {
  if (!confirm('Deseja excluir?')) return

  await CategoryService.delete(id)
  categories.value = categories.value.filter((x) => x.categoryID !== id)
}

onMounted(load)
</script>
