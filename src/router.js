import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('./views/Home.vue')
  },
  {
    path: '/interpret',
    name: 'Interpret',
    component: () => import('./views/Interpret.vue')
  },
  {
    path: '/journal',
    name: 'DreamJournal',
    component: () => import('./views/DreamJournal.vue')
  },
  {
    path: '/symbols',
    name: 'SymbolTracker',
    component: () => import('./views/SymbolTracker.vue')
  },
  {
    path: '/dictionary',
    name: 'Dictionary',
    component: () => import('./views/Dictionary.vue')
  },
  {
    path: '/history',
    name: 'History',
    component: () => import('./views/History.vue')
  },
  {
    path: '/stats',
    name: 'DreamStats',
    component: () => import('./views/DreamStats.vue')
  },
  {
    path: '/journal-stats',
    name: 'JournalStats',
    component: () => import('./views/DreamStats.vue')
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('./views/Settings.vue')
  },
  {
    path: '/image-generator',
    name: 'ImageGenerator',
    component: () => import('./views/ImageGenerator.vue')
  },
  {
    path: '/trend',
    name: 'TrendAnalysis',
    component: () => import('./views/TrendAnalysis.vue')
  },
  {
    path: '/export',
    name: 'BatchExport',
    component: () => import('./views/BatchExport.vue')
  },
  {
    path: '/celebrity',
    name: 'CelebrityDreams',
    component: () => import('./views/CelebrityDreams.vue')
  },
  {
    path: '/journal-stats',
    name: 'JournalStats',
    component: () => import('./views/DreamStats.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
