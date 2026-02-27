// Background service worker
// 可以在这里处理扩展的后台逻辑，如消息监听

chrome.runtime.onInstalled.addListener(() => {
  console.log('知乎转Markdown Plus 已安装');
});

// 监听来自 content script 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'downloadMarkdown') {
    // 可以在这里实现通过 chrome.downloads API 下载
    sendResponse({ success: true });
  }
});
