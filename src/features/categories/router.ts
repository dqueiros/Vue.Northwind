import type { RouteRecordRaw } from 'vue-router'

export const categoryRoutes: RouteRecordRaw[] = [
  {
    path: '/categories',
    component: () => import('../categories/CategoryListPage.vue'),
  },
  {
    path: '/categories/create',
    component: () => import('../categories/CategoryFormPage.vue'),
  },
  {
    path: '/categories/edit/:id',
    component: () => import('../categories/CategoryFormPage.vue'),
  },
]
