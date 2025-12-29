import { createRouter, createWebHashHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    name: 'login',
    component: () => import('./components/Login.vue')
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('./components/Home.vue'),
    children: [
      {
        path: '',
        name: 'chat',
        component: () => import('./components/Chat.vue')
      },
      {
        path: 'contacts',
        name: 'contacts',
        component: () => import('./components/Contacts.vue')
      },
    ]
  }
]

// TODO：暂时使用 hash 模式，后面考虑修改服务器 nginx 配置（生产环境有待商讨），改为 history 模式
const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;