import TurndownService from 'turndown';

const turndownService = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  bulletListMarker: '-',
});

// 解码知乎跳转链接
function decodeZhihuLink(url: string): string {
  if (!url.includes('link.zhihu.com/?target=')) {
    return url;
  }

  try {
    const urlObj = new URL(url);
    const target = urlObj.searchParams.get('target');
    if (target) {
      return decodeURIComponent(target);
    }
  } catch (e) {
    console.warn('Failed to decode zhihu link:', url, e);
  }

  return url;
}

// 保留代码块
turndownService.addRule('codeBlock', {
  filter: (node) => {
    return node.nodeName === 'PRE' && node.firstChild?.nodeName === 'CODE';
  },
  replacement: (content, node) => {
    const codeNode = node.firstChild as HTMLElement;
    const lang = codeNode.className.match(/language-(\w+)/)?.[1] || '';
    return '\n```' + lang + '\n' + content + '\n```\n';
  },
});

// 保留图片
turndownService.addRule('images', {
  filter: 'img',
  replacement: (content, node: HTMLImageElement) => {
    const alt = node.alt || '';
    const src = node.src || '';
    return `![${alt}](${src})`;
  },
});

// 处理链接：自动转换知乎跳转链接
turndownService.addRule('zhihuLinks', {
  filter: (node) => {
    return node.nodeName === 'A' && node.getAttribute('href')?.includes('link.zhihu.com');
  },
  replacement: (content, node: HTMLElement) => {
    const href = node.getAttribute('href') || '';
    const decodedUrl = decodeZhihuLink(href);
    return `[${content}](${decodedUrl})`;
  },
});

export interface Article {
  title: string;
  author: string;
  url: string;
  content: string;
  publishedAt: string;
}

export function convertToMarkdown(article: Article): string {
  const frontMatter = `---
title: ${article.title}
author: ${article.author}
url: ${article.url}
publishedAt: ${article.publishedAt}
---

`;

  const body = turndownService.turndown(article.content);

  return frontMatter + body;
}

export function extractArticle(): Article | null {
  // 知乎文章页面检测
  if (!window.location.hostname.includes('zhihu.com')) {
    return null;
  }

  // 提取标题
  const titleEl = document.querySelector('h1.Post-RichText, h1.QuestionHeader-title, .PostTitle');
  const title = titleEl?.textContent?.trim() || '';

  // 提取作者
  const authorEl = document.querySelector('.AuthorInfo-name a, .UserLink-link');
  const author = authorEl?.textContent?.trim() || '';

  // 提取正文
  const contentEl = document.querySelector('.Post-RichText, .RichContent-inner, .RichText');
  if (!contentEl) {
    return null;
  }

  // 处理图片懒加载
  const images = contentEl.querySelectorAll('img[data-original]');
  images.forEach((img) => {
    const dataOriginal = img.getAttribute('data-original');
    if (dataOriginal) {
      img.src = dataOriginal;
    }
  });

  // 转换知乎跳转链接为直达链接
  const links = contentEl.querySelectorAll('a[href]');
  links.forEach((link) => {
    const originalHref = link.getAttribute('href');
    if (originalHref) {
      const decodedUrl = decodeZhihuLink(originalHref);
      link.setAttribute('href', decodedUrl);
    }
  });

  const content = contentEl.innerHTML;

  return {
    title,
    author,
    url: window.location.href,
    content,
    publishedAt: new Date().toISOString(),
  };
}
