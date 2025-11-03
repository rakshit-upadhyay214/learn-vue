import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/login',
    component: () => import('@/views/LoginPage.vue'),
  },
  {
    path: '/pickProfileGroup',
    component: () => import('@/views/PickProfileGroup.vue'),
  },
  {
    path: '/pickProfileGroup/:id',
    component: () => import('@/views/PickProfileGroupDetail.vue'),
  },
  {
    path: '/',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
