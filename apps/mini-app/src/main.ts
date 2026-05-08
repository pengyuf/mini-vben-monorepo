/**
 * 应用入口 - 模仿 web-antd 的入口结构
 * 使用 workspace 包：@mini-vben/preferences 和 @mini-vben/utils
 */

import { initPreferences } from '@mini-vben/preferences';
import { createNamespace, logInfo, logSuccess, unmountGlobalLoading } from '@mini-vben/utils';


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
    const { bootstrap } = await import('./bootstrap');
    await bootstrap(namespace);

    // 4. 移除 Loading
    unmountGlobalLoading();

    logSuccess('app', '应用启动完成！');
}

// 启动
initApplication().catch((error) => {
    console.error('应用启动失败:', error);
});
