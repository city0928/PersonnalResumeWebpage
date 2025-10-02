import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import About from '@/views/About.vue'
import Service from '@/views/Service.vue'
import Contact from '@/views/Contact.vue'
import DetailPage from '@/views/ScrollWidget.vue'

// const routes = [
//   { path: '/', redirect: '/home' },
//   { path: '/home', component: Home },
//   { path: '/about', component: About },
//   { path: '/service', component: Service },
//   { path: '/contact', component: Contact },
//   { path: '/DetailPage', component: DetailPage },
// ]

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/home' },
    { path: '/home', component: Home },
    { path: '/about', component: About },
    { path: '/service', component: Service },
    { path: '/contact', component: Contact },
    { path: '/DetailPage', component: DetailPage },
  ],
})

// const router = createRouter({
//   // history: createWebHistory(import.meta.env.BASE_URL),
//   history: createWebHashHistory(),
//   routes,
// })

export default router
