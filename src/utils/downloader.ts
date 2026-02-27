import { saveAs } from 'file-saver';

export interface DownloadOptions {
  filename?: string;
  addTimestamp?: boolean;
}

export function downloadMarkdown(markdown: string, options: DownloadOptions = {}) {
  const { filename = 'article.md', addTimestamp = true } = options;

  const finalFilename = addTimestamp
    ? filename.replace(/\.md$/, '') + '_' + formatDate(new Date()) + '.md'
    : filename;

  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  saveAs(blob, finalFilename);
}

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}
