import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Contact from '../views/Contact.vue'
import Tast from '../views/tast.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/test', name: 'Tast', component: Tast },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router