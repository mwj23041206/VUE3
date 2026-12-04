import { createRouter, createWebHashHistory } from 'vue-router'
import Login from './views/Login.vue'
import Register from './views/register.vue'
import GamePage from './views/GamePage.vue'
import RoleLayout from './views/RoleLayout.vue'
import BuildingLayout from './views/BuildingLayout.vue'
import BuildingDetail from './views/BuildingDetail.vue'
import VideoList from './views/VideoList.vue'
import VideoDetail from './views/VideoDetail.vue'

const checkLogin = (to, from, next) => {
  const isLogin = localStorage.getItem('isLogin') === 'true'
  if (to.path === '/login' || to.path === '/register') {
    next()
  } else {
    if (!isLogin) {
      next('/login')
    } else {
      next()
    }
  }
}

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    { path: '/game', component: GamePage },
    { path: '/role', component: RoleLayout },
    {
      path: '/building',
      component: BuildingLayout,
      children: [
        { path: '', redirect: '/building/1' },
        { path: ':buildingId', component: BuildingDetail }
      ]
    },
    { path: '/video-list', component: VideoList },
    { path: '/video-detail/:id', component: VideoDetail },
    { path: '/:pathMatch(.*)', redirect: '/login' }
  ]
})

router.beforeEach(checkLogin)
export default router
