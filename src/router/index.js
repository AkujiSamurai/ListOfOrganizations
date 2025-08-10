import AddOrganization from '@/components/AddOrganization/AddOrganization.vue'
import Home from '@/components/Home/Home.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: Home },
    { path: '/add', component: AddOrganization }
  ],
})

export default router
