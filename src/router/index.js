import { createRouter, createWebHistory } from 'vue-router'

import About from '../views/About.vue'
import Login from '../views/Login.vue'
import Newpin from '../views/Newpin.vue'
import LoginPin from '../views/LoginPin.vue'
import Main from '../views/Main.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/newpin',
    name: 'Newpin',
    component: Newpin
  },
  {
    path: '/loginpin',
    name: 'LoginPin',
    component: LoginPin
  },
  {
    path: '/main',
    name: 'Main',
    component: Main
  },
  {
    path: '/about',
    name: 'About',
    component: About
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
