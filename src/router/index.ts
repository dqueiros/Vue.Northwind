import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../features/home/HomeView.vue'
import { categoryRoutes } from '../features/categories/router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: HomeView,
    },

    ...categoryRoutes,
  ],
})

export default router
