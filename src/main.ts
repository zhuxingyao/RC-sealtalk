import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { imgPlaceholderDirective } from './directive';
import { currentUser } from './context';
import { initIMLib } from './core/imlib';
import { initIMKit } from './core/imkit';
import eventBusPlugin from './event-bus';

import './assets/style/main.scss';

// IM 初始化
initIMLib();
// IMKit 初始化
const imkit = initIMKit();
// IMKit 配置完毕
imkit!.ready();

router.beforeEach(async (to) => {
  if (
    // 检查用户是否已登录
    !currentUser.value?.id &&
    // ❗️ 避免无限重定向
    to.name !== 'login'
  ) {
    // 将用户重定向到登录页面
    return { name: 'login' }
  }
})

const app = createApp(App);

// 自定义 vue 指令 - 图片站位：当图片加载失败或者加载中展示本地静态图片，加载成功后展示远端图片
app.directive('img-placeholder', imgPlaceholderDirective);
// 安装全局事件总线插件
app.use(eventBusPlugin);
app.use(router).mount('#app');
