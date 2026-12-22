import { createRouter, createWebHistory } from 'vue-router'
import Auth from '../views/Auth.vue'
import Education from '../views/Education.vue'
import Practice from '../views/Practice.vue'
import Profile from '../views/Profile.vue'
import { session } from '../session.js'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', redirect: '/education' },
        { path: '/auth', component: Auth },
        { path: '/education', component: Education },
        { path: '/practice', component: Practice },
        { path: '/profile', component: Profile },
        { path: '/:pathMatch(.*)*', redirect: '/education' }
    ],
    scrollBehavior: function () {
        return { top: 0 }
    }
})

// При прямом переходе к разделу сначала проверяем вход.
router.beforeEach(function (to) {
    if (!session.user && to.path !== '/auth') {
        return '/auth'
    }

    if (session.user && to.path === '/auth') {
        return '/education'
    }
})

export default router
