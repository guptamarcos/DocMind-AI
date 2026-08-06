export function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";

  const KB = 1024;
  const MB = KB * 1024;
  const GB = MB * 1024;

  if (bytes < KB) {
    return `${bytes} Bytes`;
  }

  if (bytes < MB) {
    return `${(bytes / KB).toFixed(2)} KB`;
  }

  if (bytes < GB) {
    return `${(bytes / MB).toFixed(2)} MB`;
  }

  return `${(bytes / GB).toFixed(2)} GB`;
}