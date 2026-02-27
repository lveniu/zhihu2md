<template>
  <div class="options-container">
    <div class="header">
      <h1>设置选项</h1>
    </div>

    <div class="content">
      <el-form :model="options" label-width="150px">
        <el-form-item label="添加时间戳">
          <el-switch v-model="options.addTimestamp" />
          <span class="help-text">在文件名中添加下载日期</span>
        </el-form-item>

        <el-form-item label="包含元数据">
          <el-switch v-model="options.includeFrontMatter" />
          <span class="help-text">在Markdown文件开头添加YAML元数据</span>
        </el-form-item>

        <el-form-item label="下载图片">
          <el-switch v-model="options.downloadImages" />
          <span class="help-text">将图片下载到本地并更新链接</span>
        </el-form-item>

        <el-form-item label="默认文件名">
          <el-input v-model="options.defaultFilename" placeholder="article" />
          <span class="help-text">默认文件名（不含扩展名）</span>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="saveOptions">保存设置</el-button>
          <el-button @click="resetOptions">重置默认</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const defaultOptions = {
  addTimestamp: true,
  includeFrontMatter: true,
  downloadImages: false,
  defaultFilename: 'article',
};

const options = ref({ ...defaultOptions });

onMounted(async () => {
  const result = await chrome.storage.local.get(['options']);
  if (result.options) {
    options.value = { ...defaultOptions, ...result.options };
  }
});

async function saveOptions() {
  await chrome.storage.local.set({ options: options.value });
  ElMessage.success('设置已保存');
}

async function resetOptions() {
  options.value = { ...defaultOptions };
  await chrome.storage.local.set({ options: options.value });
  ElMessage.success('已重置为默认设置');
}
</script>

<style scoped>
.options-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 20px;
}

.header {
  margin-bottom: 30px;
  text-align: center;
}

.header h1 {
  font-size: 28px;
  color: #333;
}

.content {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.help-text {
  margin-left: 10px;
  font-size: 12px;
  color: #999;
}
</style>

<style>
body {
  margin: 0;
  background: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
}
</style>
