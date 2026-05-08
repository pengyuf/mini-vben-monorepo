<template>
  <div class="about">
    <h2>📖 关于这个项目</h2>

    <div class="section">
      <h3>项目结构</h3>
      <div class="file-tree">
        <div class="tree-item root">mini-vben-monorepo/</div>
        <div class="tree-item level-1">├── pnpm-workspace.yaml</div>
        <div class="tree-item level-1">├── package.json (root)</div>
        <div class="tree-item level-1">├── apps/</div>
        <div class="tree-item level-2">│ └── mini-app/ ← 应用层</div>
        <div class="tree-item level-1">└── packages/</div>
        <div class="tree-item level-2">├── core/ ← 核心包</div>
        <div class="tree-item level-2">└── utils/ ← 工具包</div>
      </div>
    </div>

    <div class="section">
      <h3>与 web-antd 的对比</h3>
      <table class="compare-table">
        <thead>
          <tr>
            <th>对比项</th>
            <th>web-antd</th>
            <th>mini-vben</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Workspace</td>
            <td>apps/*, packages/*</td>
            <td>apps/*, packages/*</td>
          </tr>
          <tr>
            <td>核心包</td>
            <td>@vben/preferences</td>
            <td>@mini-vben/preferences</td>
          </tr>
          <tr>
            <td>工具包</td>
            <td>@vben/utils</td>
            <td>@mini-vben/utils</td>
          </tr>
          <tr>
            <td>依赖引用</td>
            <td>workspace:*</td>
            <td>workspace:*</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="section">
      <h3>入口流程对比</h3>
      <div class="flow">
        <div class="flow-item">
          <strong>web-antd:</strong><br />
          main.ts → initPreferences() → bootstrap() → unmountGlobalLoading()
        </div>
        <div class="flow-item">
          <strong>mini-vben:</strong><br />
          main.ts → initPreferences() → bootstrap() → unmountGlobalLoading()
        </div>
        <p class="flow-note">✅ 入口流程完全一致！</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { logInfo } from "@mini-vben/utils";
import { onMounted } from "vue";

onMounted(() => {
  logInfo("about", "关于页面已加载");
});
</script>

<style scoped>
.about h2 {
  color: #333;
  margin-bottom: 25px;
}

.section {
  background: #fafafa;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.section h3 {
  color: #1890ff;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e8e8e8;
}

.file-tree {
  font-family: "Courier New", monospace;
  background: #f0f0f0;
  padding: 15px;
  border-radius: 4px;
  font-size: 14px;
  line-height: 1.8;
}

.tree-item {
  white-space: pre;
}

.level-1 {
  color: #666;
}

.level-2 {
  color: #999;
  padding-left: 20px;
}

.root {
  color: #333;
  font-weight: bold;
}

.compare-table {
  width: 100%;
  border-collapse: collapse;
}

.compare-table th,
.compare-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
}

.compare-table th {
  background: #fafafa;
  font-weight: bold;
  color: #333;
}

.flow {
  background: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: 4px;
  padding: 15px;
}

.flow-item {
  margin-bottom: 10px;
  font-family: "Courier New", monospace;
  font-size: 13px;
  color: #333;
}

.flow-note {
  color: #52c41a;
  font-weight: bold;
  margin-top: 15px;
}
</style>
