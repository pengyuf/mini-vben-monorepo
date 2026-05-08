/**
 * 模拟 @vben/utils 的工具函数
 */

/**
 * 日志输出（带颜色）
 */
export function logInfo(module: string, message: string): void {
    console.log(`\x1b[36m[${module}]\x1b[0m ${message}`);
}

export function logSuccess(module: string, message: string): void {
    console.log(`\x1b[32m[${module}]\x1b[0m ${message}`);
}

export function logWarning(module: string, message: string): void {
    console.log(`\x1b[33m[${module}]\x1b[0m ${message}`);
}

export function logError(module: string, message: string): void {
    console.log(`\x1b[31m[${module}]\x1b[0m ${message}`);
}

/**
 * 移除全局 Loading
 */
export function unmountGlobalLoading(): void {
    logInfo('utils', '正在移除全局 Loading...');
    const loading = document.getElementById('app-loading');
    if (loading) {
        loading.style.opacity = '0';
        loading.style.transition = 'opacity 0.3s';
        setTimeout(() => {
            loading.style.display = 'none';
            logSuccess('utils', '全局 Loading 已移除');
        }, 300);
    }
}

/**
 * 创建命名空间
 */
export function createNamespace(name: string, version: string): string {
    const env = import.meta.env?.PROD ? 'prod' : 'dev';
    return `${name}-${version}-${env}`;
}
