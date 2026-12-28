const SAFE_LOCAL_PATH_REGEX = /^\/(?!\/)[a-zA-Z0-9._\-/]+$/;
const SAFE_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Allows strictly same-origin root-relative asset paths (e.g. /assets/...).
 * Rejects protocol-relative URLs (//host), schemes (javascript:, data:),
 * backslashes, control characters, query/fragment injection, and ".." traversal.
 */
export function getSafeLocalAssetUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed || !SAFE_LOCAL_PATH_REGEX.test(trimmed)) {
    return '';
  }
  if (trimmed.includes('..') || trimmed.includes('\\')) {
    return '';
  }
  return `${import.meta.env.BASE_URL}${trimmed.replace(/^\/+/, '')}`;
}

/**
 * Sanitizes a download filename so it cannot carry path separators,
 * traversal segments, or control characters.
 */
export function getSafeDownloadFileName(rawName: string): string {
  const base = rawName.trim().replace(/^.*[\\/]/, '');
  const cleaned = base
    .replace(/[\u0000-\u001F\u007F<>:"/\\|?*]+/g, '')
    .replace(/\.\.+/g, '.')
    .trim();
  return cleaned || 'document.pdf';
}

/**
 * Validates an email address before constructing a mailto: href,
 * blocking query/header injection characters (?, &, CR/LF).
 */
export function getSafeMailtoHref(rawEmail: string): string {
  const trimmed = rawEmail.trim();
  if (!SAFE_EMAIL_REGEX.test(trimmed)) {
    return '#';
  }
  return `mailto:${trimmed}`;
}
