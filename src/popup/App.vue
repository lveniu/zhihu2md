<template>
  <div class="popup-container">
    <div class="header">
      <h1>知乎转 Markdown Plus</h1>
      <p class="subtitle">快速下载知乎文章为 Markdown 格式</p>
    </div>

    <div class="content">
      <el-alert
        v-if="!isZhihuPage"
        type="info"
        :closable="false"
        show-icon
      >
        请在知乎文章页面使用此插件
      </el-alert>

      <div v-else class="actions">
        <el-button
          type="primary"
          size="large"
          :icon="Download"
          @click="handleDownload"
          :loading="downloading"
        >
          下载当前文章
        </el-button>

        <div class="options">
          <el-checkbox v-model="options.addTimestamp">添加时间戳</el-checkbox>
          <el-checkbox v-model="options.includeFrontMatter">包含元数据</el-checkbox>
        </div>
      </div>

      <el-divider />

      <div class="links">
        <el-link type="primary" @click="openOptions">设置选项</el-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Download } from '@element-plus/icons-vue';

const isZhihuPage = ref(false);
const downloading = ref(false);
const options = ref({
  addTimestamp: true,
  includeFrontMatter: true,
});

onMounted(async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  isZhihuPage.value = tab.url?.includes('zhihu.com') || false;

  // 从存储中读取选项
  const result = await chrome.storage.local.get(['options']);
  if (result.options) {
    options.value = { ...options.value, ...result.options };
  }
});

async function handleDownload() {
  downloading.value = true;

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (tab.id) {
      // 向 content script 发送下载请求
      await chrome.tabs.sendMessage(tab.id, { action: 'download' });
    }
  } catch (error) {
    console.error('下载失败:', error);
  } finally {
    downloading.value = false;
  }
}

function openOptions() {
  chrome.runtime.openOptionsPage();
}
</script>

<style scoped>
.popup-container {
  width: 350px;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: #333;
}

.subtitle {
  font-size: 12px;
  color: #666;
  margin: 0;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #f5f5f5;
  border-radius: 8px;
}

.links {
  text-align: center;
}
</style>

<style>
body {
  margin: 0;
  min-width: 350px;
}
</style>
