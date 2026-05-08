<template>
  <div class="home">
    <h2>🏠 欢迎使用 Mini Vben Monorepo</h2>

    <div class="feature-list">
      <h3>✨ 已实现的功能：</h3>
      <div class="feature-item" v-for="item in features" :key="item.name">
        <span class="feature-name">{{ item.name }}</span>
        <span class="feature-desc">{{ item.desc }}</span>
      </div>
    </div>

    <div class="workspace-info">
      <h3>📦 Workspace 依赖关系：</h3>
      <pre>{{ workspaceGraph }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { logInfo } from "@mini-vben/utils";
import { onMounted } from "vue";

const features = [
  { name: "pnpm workspace", desc: "Monorepo 包管理" },
  { name: "@mini-vben/preferences", desc: "核心功能包（偏好设置）" },
  { name: "@mini-vben/utils", desc: "工具函数包" },
  { name: "Vue 3", desc: "前端框架" },
  { name: "Vue Router", desc: "路由管理" },
  { name: "Pinia", desc: "状态管理" },
];

const workspaceGraph = `
  mini-vben-monorepo (root)
  ├── apps/
  │   └── mini-app/
  │       ├── @mini-vben/preferences (workspace:*)
  │       └── @mini-vben/utils (workspace:*)
  └── packages/
      ├── core/
      │   └── @mini-vben/utils (workspace:*)
      └── utils/
          └── (无依赖)
  `;

onMounted(() => {
  logInfo("home", "首页已加载");
});
</script>

<style scoped>
.home h2 {
  color: #333;
  margin-bottom: 25px;
}

.feature-list {
  background: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.feature-list h3 {
  color: #52c41a;
  margin-bottom: 15px;
}

.feature-item {
  display: flex;
  padding: 10px 0;
  border-bottom: 1px dashed #d9f7be;
}

.feature-item:last-child {
  border-bottom: none;
}

.feature-name {
  font-weight: bold;
  color: #1890ff;
  width: 150px;
}

.feature-desc {
  color: #666;
}

.workspace-info {
  background: #e6f7ff;
  border: 1px solid #91d5ff;
  border-radius: 8px;
  padding: 20px;
}

.workspace-info h3 {
  color: #1890ff;
  margin-bottom: 15px;
}

.workspace-info pre {
  background: #f0f0f0;
  padding: 15px;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.6;
}
</style>
