<template>
  <div class="max-w-xl mx-auto">
    <h1 class="text-2xl font-bold mb-6">{{ isEdit ? 'Editar' : 'Nova' }} Categoria</h1>

    <form @submit.prevent="save" class="space-y-4">
      <input v-model="form.categoryName" placeholder="Nome" class="border w-full p-2" />

      <textarea
        v-model="form.description"
        placeholder="Descrição"
        class="border w-full p-2"
      ></textarea>

      <button class="bg-green-600 text-white px-4 py-2 rounded">Salvar</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CategoryService } from '../../services/category.service'

const route = useRoute()
const router = useRouter()

const id = Number(route.params.id)

const isEdit = computed(() => id > 0)

const form = reactive({
  categoryID: 0,
  categoryName: '',
  description: '',
})

async function load() {
  if (!isEdit.value) return

  const { data } = await CategoryService.getById(id)

  form.categoryID = data.categoryID
  form.categoryName = data.categoryName
  form.description = data.description
}

async function save() {
  if (isEdit.value) {
    await CategoryService.update(form)
    alert('Atualizado!')
  } else {
    await CategoryService.create(form)
    alert('Criado!')
  }

  router.push('/categories')
}

onMounted(load)
</script>
