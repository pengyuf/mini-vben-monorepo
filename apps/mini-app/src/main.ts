/**
 * 应用入口 - 模仿 web-antd 的入口结构
 * 使用 workspace 包：@mini-vben/preferences 和 @mini-vben/utils
 */

import { initPreferences } from '@mini-vben/preferences';
import { createNamespace, logInfo, logSuccess, unmountGlobalLoading } from '@mini-vben/utils';

import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createRouter, createWebHistory } from 'vue-router';

import App from './app.vue';

/**
 * 应用配置
 */
const APP_NAME = 'mini-vben';
const APP_VERSION = '1.0.0';

/**
 * 初始化应用
 */
async function initApplication() {
    console.log('╔════════════════════════════════════╗');
    console.log('║     Mini Vben Monorepo 启动        ║');
    console.log('╚════════════════════════════════════╝');

    // 1. 创建命名空间（模仿 web-antd 的 namespace 逻辑）
    const namespace = createNamespace(APP_NAME, APP_VERSION);
    logInfo('app', `命名空间: ${namespace}`);

    // 2. 初始化偏好设置（使用 @mini-vben/preferences）
    await initPreferences({
        namespace,
        theme: 'light',
        locale: 'zh-CN',
    });

    // 3. 启动应用
    await bootstrap(namespace);

    // 4. 移除 Loading
    unmountGlobalLoading();

    logSuccess('app', '应用启动完成！');
}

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

// 启动
initApplication().catch((error) => {
    console.error('应用启动失败:', error);
});
