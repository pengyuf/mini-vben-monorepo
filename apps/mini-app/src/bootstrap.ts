import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createRouter, createWebHistory } from 'vue-router';

import App from './app.vue';
import { logInfo, logSuccess } from '@mini-vben/utils';
/**
 * 应用启动逻辑（模仿 web-antd 的 bootstrap.ts）
 */
async function bootstrap(namespace: string) {
    logInfo('bootstrap', '开始挂载应用...');

    const app = createApp(App);

    // 使用 Pinia
    const pinia = createPinia();
    app.use(pinia);

    // 使用 Router
    const router = createRouter({
        history: createWebHistory(),
        routes: [
            {
                path: '/',
                name: 'Home',
                component: () => import('./views/home.vue'),
                meta: { title: '首页' },
            },
            {
                path: '/about',
                name: 'About',
                component: () => import('./views/about.vue'),
                meta: { title: '关于' },
            },
        ],
    });

    // 路由守卫（简化版）
    router.beforeEach((to, from, next) => {
        logInfo('router', `导航: ${from.path} -> ${to.path}`);
        document.title = `${to.meta.title} | Mini Vben`;
        next();
    });

    app.use(router);

    // 挂载
    app.mount('#app');
    logSuccess('bootstrap', '应用挂载成功');
}

export { bootstrap };
