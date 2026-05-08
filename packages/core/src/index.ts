/**
 * 模拟 @vben/preferences 的核心功能
 */

import { logInfo } from '@mini-vben/utils';

export interface PreferencesOptions {
    namespace: string;
    theme?: 'light' | 'dark';
    locale?: 'zh-CN' | 'en-US';
}

/**
 * 初始化偏好设置
 */
export async function initPreferences(options: PreferencesOptions): Promise<void> {
    logInfo('core', '开始初始化偏好设置...');
    logInfo('core', `命名空间: ${options.namespace}`);
    logInfo('core', `主题: ${options.theme || 'light'}`);
    logInfo('core', `语言: ${options.locale || 'zh-CN'}`);

    // 模拟异步初始化
    return new Promise((resolve) => {
        setTimeout(() => {
            // 保存到 localStorage（简化版）
            localStorage.setItem(`${options.namespace}:theme`, options.theme || 'light');
            localStorage.setItem(`${options.namespace}:locale`, options.locale || 'zh-CN');
            logInfo('core', '偏好设置初始化完成');
            resolve();
        }, 300);
    });
}

/**
 * 获取偏好设置
 */
export function getPreference<T>(namespace: string, key: string): T | null {
    const value = localStorage.getItem(`${namespace}:${key}`);
    return value ? JSON.parse(value) : null;
}

/**
 * 设置偏好设置
 */
export function setPreference<T>(namespace: string, key: string, value: T): void {
    localStorage.setItem(`${namespace}:${key}`, JSON.stringify(value));
}
