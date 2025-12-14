import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Home from '../views/Home.vue'
import { useAuthStore } from '../stores/authStore'

const routes = [
  { path: '/', component: Login },
  { path: '/home', component: Home }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (to.path === '/home' && !auth.isLogged) {
    next('/')
  } else {
    next()
  }
})

export default router
