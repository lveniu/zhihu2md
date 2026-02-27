# 知乎转 Markdown Plus

将知乎文章转换为本地 Markdown 文件的 Chrome 浏览器插件。

## 功能特性

- 一键下载知乎文章为 Markdown 格式
- 自动提取标题、作者、正文内容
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

## 使用说明

1. 在 Chrome 浏览器中加载扩展（开发者模式）
2. 访问知乎文章页面
3. 点击右侧的"转为 Markdown"按钮
4. Markdown 文件将自动下载

## License

MIT
