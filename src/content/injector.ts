import { extractArticle, convertToMarkdown } from '../utils/markdown';
import { downloadMarkdown } from '../utils/downloader';
import { sanitizeFilename } from '../utils/formatter';

function createDownloadButton(): HTMLButtonElement {
  const button = document.createElement('button');
  button.id = 'zhihu2md-download-btn';
  button.className = 'zhihu2md-download-button';
  button.textContent = '📥 转为 Markdown';
  button.style.cssText = `
    position: fixed;
    top: 50%;
    right: 20px;
    transform: translateY(-50%);
    z-index: 9999;
    padding: 12px 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    transition: all 0.3s ease;
  `;

  button.addEventListener('mouseenter', () => {
    button.style.transform = 'translateY(-50%) scale(1.05)';
    button.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.5)';
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = 'translateY(-50%) scale(1)';
    button.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
  });

  button.addEventListener('click', handleDownload);

  return button;
}

function handleDownload() {
  const article = extractArticle();

  if (!article) {
    alert('无法提取文章内容，请确保在知乎文章页面使用');
    return;
  }

  const markdown = convertToMarkdown(article);

  const filename = sanitizeFilename(article.title || 'zhihu-article') + '.md';

  downloadMarkdown(markdown, { filename, addTimestamp: true });

  // 显示成功提示
  showToast('✅ Markdown 文件已下载');
}

function showToast(message: string) {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: #10b981;
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// 注入动画样式
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

// 页面加载完成后注入按钮
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectButton);
} else {
  injectButton();
}

function injectButton() {
  // 检查是否已经注入
  if (document.getElementById('zhihu2md-download-btn')) {
    return;
  }

  // 只在知乎文章页面注入
  const isArticlePage =
    window.location.pathname.includes('/answer/') ||
    window.location.pathname.includes('/p/');

  if (!isArticlePage) {
    return;
  }

  const button = createDownloadButton();
  document.body.appendChild(button);
}

// 监听来自 popup 和 background 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'ping') {
    // 响应 ping 消息，表示 content script 已加载
    sendResponse({ status: 'ready' });
    return true;
  }

  if (request.action === 'download') {
    handleDownload();
    sendResponse({ success: true });
  }
  return true; // 保持消息通道开放以支持异步响应
});
