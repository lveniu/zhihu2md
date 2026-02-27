export function sanitizeFilename(filename: string): string {
  // 移除或替换文件名中的非法字符
  return filename
    .replace(/[<>:"/\\|?*]/g, '') // 移除 Windows 非法字符
    .replace(/\s+/g, '_') // 空格替换为下划线
    .slice(0, 200); // 限制长度
}

export function extractSlug(url: string): string {
  const match = url.match(/\/question\/\d+\/answer\/(\d+)/);
  return match ? match[1] : '';
}
