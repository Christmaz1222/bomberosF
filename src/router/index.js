import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import HistoriaView from '../views/HistoriaView.vue'
import UbicacionView from '../views/UbicacionView.vue'
import ContactosView from '../views/ContactosView.vue'
import TramitesView from '../views/TramitesView.vue'
import RegistroProfesionalView from '../views/RegistroProfesionalView.vue'
import FormulariosView from '../views/admin/FormulariosView.vue'
import CapacitacionView from '../views/admin/CapacitacionView.vue'
import RegsiipciNaturalView from '../views/admin/RegsiipciNaturalView.vue'
import RegsiipciJuridicoView from '../views/admin/RegsiipciJuridicoView.vue'
import DeclaracionView from '../views/admin/DeclaracionView.vue'
import RegprofnaturalView from '../views/admin/RegprofnaturalView.vue'
import RegprofnatujurView from '../views/admin/RegprofnatujurView.vue'
import BuscadorcodigoView from '../views/admin/BuscadorcodigoView.vue'
import RenovacionesView from '../views/admin/RenovacionesView.vue'
import AlasdeltaView from '../views/admin/AlasdeltaView.vue'

const routes = [
  // ==========================================
  // RUTAS PÚBLICAS (Llevan Menú Horizontal)
  // ==========================================
  { 
    path: '/', 
    name: 'home', 
    component: HomeView,
    meta: { public: true } 
  },
  { 
    path: '/historia', 
    name: 'historia', 
    component: HistoriaView,
    meta: { public: true } 
  },
  { 
    path: '/ubicacion', 
    name: 'ubicacion', 
    component: UbicacionView,
    meta: { public: true } 
  },
  { 
    path: '/contactos', 
    name: 'contactos', 
    component: ContactosView,
    meta: { public: true } 
  },
  { 
    path: '/tramites', 
    name: 'tramites', 
    component: TramitesView,
    meta: { public: true } 
  },
  {
    path: '/registro-profesional/:formularioSeleccionado?',
    name: 'registro-profesional',
    component: RegistroProfesionalView,
    meta: { public: true },
    props: true
  },

  // ==========================================
  // RUTAS PRIVADAS / ADMIN (Sin Menú Horizontal)
  // ==========================================
  { 
    path: '/admin/dashboard', 
    name: 'dashboard', 
    component: () => import('../views/DashboardView.vue'),
    meta: { public: false }
  },
  {
    path: '/admin/formularios',
    name: 'admin-formularios',
    // 🌟 La cargamos de forma dinámica (asíncrona) para evitar errores con alias
    component: () => import('../views/admin/FormulariosView.vue'),
    meta: { public: false }
  }, // <-- Asegúrate de que las llaves cierren limpiamente aquí
  {
      path: '/admin/capacitacion-pj', // Esta ruta debe coincidir con la que pusiste en el array de FormulariosView
      name: 'capacitacion',
      component: CapacitacionView
  },
  {
      path: '/admin/certificacion-pn', // Esta ruta debe coincidir con la que pusiste en el array de FormulariosView
      name: 'certificacion-pn',
      component: RegsiipciNaturalView
  },
  {
    path: '/admin/certificacion-pj', // Esta ruta debe coincidir con la que pusiste en el array de FormulariosView
    name: 'certificacion-pj',
    component: RegsiipciJuridicoView
  },
  {
    path: '/admin/declaracion-jurada',
    name: 'declaracion-jurada',
    component: DeclaracionView
  },
  {
    path: '/admin/profesionales-pn',
    name: 'profesionales-pn',
    component: RegprofnaturalView
  },
  {
    path: '/admin/profesionales-pj',
    name: 'profesionales-pj',
    component: RegprofnatujurView
  },
  {
    path: '/admin/buscar-empresa',
    name: 'buscar-empresa',
    component: BuscadorcodigoView
  },
  {
    path: '/admin/renovaciones-pn',
    name: 'renovaciones-pn',
    component: RenovacionesView
  },
  // RUTAS TURISMO - AÉREAS
  { path: '/admin/alas-delta', name: 'alas-delta', component: () => import('../views/admin/AlasDeltaView.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router