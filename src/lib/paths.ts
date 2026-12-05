const withTrailingSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

/** Whether `href` is the current page or one of its ancestors (excluding the root). */
export function isActivePath(href: string, currentPath: string): boolean {
  const target = withTrailingSlash(href);
  const current = withTrailingSlash(currentPath);
  if (target === '/') return current === '/';
  return current === target || current.startsWith(target);
}
