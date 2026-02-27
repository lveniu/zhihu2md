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
        请在知乎页面使用此插件
      </el-alert>

      <el-alert
        v-else-if="!isArticlePage"
        type="warning"
        :closable="false"
        show-icon
      >
        请前往知乎回答或文章页面
      </el-alert>

      <el-alert
        v-else-if="!isContentScriptReady"
        type="error"
        :closable="false"
        show-icon
      >
        <template #title>
          <span>插件未完全加载</span>
        </template>
        <template #default>
          <p style="margin: 8px 0 0 0;">请刷新当前页面后重试 (F5)</p>
        </template>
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
import { ElMessage } from 'element-plus';

const isZhihuPage = ref(false);
const isArticlePage = ref(false);
const isContentScriptReady = ref(false);
const checkingReady = ref(true);
const downloading = ref(false);
const options = ref({
  addTimestamp: true,
  includeFrontMatter: true,
});

onMounted(async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const url = tab.url || '';

  isZhihuPage.value = url.includes('zhihu.com');
  // 检查是否是文章页面
  isArticlePage.value = url.includes('/answer/') || url.includes('/p/');

  // 从存储中读取选项
  const result = await chrome.storage.local.get(['options']);
  if (result.options) {
    options.value = { ...options.value, ...result.options };
  }

  // 检测 content script 是否已加载
  if (isArticlePage.value && tab.id) {
    try {
      // 发送 ping 消息检测 content script 是否存在
      await chrome.tabs.sendMessage(tab.id, { action: 'ping' });
      isContentScriptReady.value = true;
    } catch (e) {
      // content script 未加载
      isContentScriptReady.value = false;
    }
  }

  checkingReady.value = false;
});

async function handleDownload() {
  downloading.value = true;

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab.id) {
      ElMessage.error('无法获取当前标签页');
      return;
    }

    // 检查是否是知乎文章页面
    const url = tab.url || '';
    if (!url.includes('zhihu.com')) {
      ElMessage.warning('请在知乎文章页面使用此插件');
      return;
    }

    if (!url.includes('/answer/') && !url.includes('/p/')) {
      ElMessage.warning('当前页面不是文章页面，请前往知乎回答或文章页面');
      return;
    }

    // 向 content script 发送下载请求
    await chrome.tabs.sendMessage(tab.id, { action: 'download' });
    ElMessage.success('下载成功！');
  } catch (error: any) {
    console.error('下载失败:', error);

    // 检查错误类型
    if (error.message?.includes('Could not establish connection')) {
      isContentScriptReady.value = false;
      ElMessage.error('插件未完全加载，请刷新页面后重试');
    } else {
      ElMessage.error('下载失败：' + (error.message || '未知错误'));
    }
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
