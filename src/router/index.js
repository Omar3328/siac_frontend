import { createRouter, createWebHistory } from 'vue-router'

import Login from '../components/Login.vue'
import Register from '../components/Register.vue'
import Recuperar from '../components/Recuperar.vue' // <-- IMPORTACIÓN NUEVA
import AdminDashboard from '../components/Dashboard.vue'
import UsuarioHome from '../components/Home.vue'

import Inicio from '../components/Inicio.vue'
import Funciones from '../components/Funciones.vue'
import Beneficios from '../components/Beneficios.vue'
import Contacto from '../components/Contacto.vue'
import SobreNosotros from '../components/SobreNosotros.vue'

const routes = [
  { path: '/', redirect: '/inicio' },

  // Rutas públicas
  { path: '/inicio', component: Inicio },
  { path: '/recuperar', component: Recuperar }, // <-- NUEVA RUTA PÚBLICA

  // Rutas que requieren login
  { path: '/funciones', component: Funciones, meta: { requiresAuth: true } },
  { path: '/beneficios', component: Beneficios, meta: { requiresAuth: true } },
  { path: '/contacto', component: Contacto, meta: { requiresAuth: true } },
  { path: '/nosotros', component: SobreNosotros, meta: { requiresAuth: true } },

  // Rutas de autenticación
  { path: '/login', component: Login },
  { path: '/register', component: Register },

  // Rutas privadas con roles
  { path: '/dashboard', component: AdminDashboard, meta: { requiresAuth: true, rol: 'admin' } },
  { path: '/home', component: UsuarioHome, meta: { requiresAuth: true, rol: 'usuario' } },

  // Ruta comodín para 404
  { path: '/:pathMatch(.*)*', redirect: '/inicio' },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Middleware para validar token y rol en rutas protegidas
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const rol = localStorage.getItem('rol')

  if (to.meta.requiresAuth) {
    if (!token) {
      return next('/login')
    }
    if (to.meta.rol && to.meta.rol !== rol) {
      alert('No tienes permiso para esta página')
      return next('/login')
    }
  }

  // Si usuario ya está logueado, no debe acceder a login, registro o recuperación
  if ((to.path === '/login' || to.path === '/register' || to.path === '/recuperar') && token) {
    if (rol === 'admin') return next('/dashboard')
    if (rol === 'usuario') return next('/home')
  }

  next()
})

export default router
