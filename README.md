# 知乎转 Markdown Plus

将知乎文章转换为本地 Markdown 文件的 Chrome 浏览器插件。

## 功能特性

- 一键下载知乎文章为 Markdown 格式
- 自动提取标题、作者、正文内容
- 自动转换知乎跳转链接为直达链接
- 支持代码块语法高亮标记
- 处理图片懒加载
- 可添加 YAML front matter 元数据
- 可配置的选项设置

## 技术栈

- **构建工具**: Vite + CRXJS
- **框架**: Vue 3 + TypeScript
- **UI组件**: Element Plus
- **Markdown转换**: Turndown
- **样式**: Tailwind CSS

## 环境要求

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **浏览器**: Chrome (需要支持 Manifest V3)

## 安装使用

### 1. 构建插件

```bash
# 安装依赖
npm install

# 构建插件
npm run build
```

### 2. 加载到 Chrome

1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择项目的 `dist` 目录

### 3. 使用插件

1. 访问知乎文章页面（`/answer/` 或 `/p/` 开头的页面）
2. 点击扩展图标或页面右侧的"转为 Markdown"按钮
3. Markdown 文件将自动下载

## 常见问题

### 提示"插件未完全加载，请刷新页面后重试"

这是因为 content script 还未完全注入到页面中，解决方法：

1. **刷新当前知乎页面** (F5 或 Ctrl+R)
2. 等待页面完全加载后再试

### 下载按钮没有出现

确保当前页面是知乎文章页面：
- 回答页面：`https://www.zhihu.com/question/*/answer/*`
- 文章页面：`https://www.zhihu.com/p/*`

其他页面（如首页、搜索页）不会显示下载按钮。

### 链接仍然是知乎跳转链接

插件会自动转换 `link.zhihu.com` 跳转链接为原始链接。如果转换失败，请：

1. 检查是否使用最新版本
2. 在扩展页面点击"刷新"按钮

## 开发

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 代码检查
npm run lint
```

### 更新版本号

```bash
# 更新版本号（patch: 1.0.0 → 1.0.1）
npm version patch

# 更新版本号（minor: 1.0.0 → 1.1.0）
npm version minor

# 更新版本号（major: 1.0.0 → 2.0.0）
npm version major

# 然后手动同步 src/manifest.json 中的版本号
# 最后重新构建
npm run build
```

## License

MIT
