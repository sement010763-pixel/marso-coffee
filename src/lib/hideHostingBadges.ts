/**
 * Removes third-party hosting badges/banners that are injected at runtime
 * (usually pinned to the bottom-right corner), keeping the page corner clean.
 * Only nodes outside the React root are inspected, so app UI is never touched.
 */
const BADGE_PATTERN = /netlify|bolt\.new|bolt-badge|made with bolt/i;

function isInjectedBadge(el: Element): boolean {
  if (el.id === 'root' || el.closest('#root')) return false;
  if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.tagName === 'LINK') return false;

  const signature = [
    el.id,
    typeof el.className === 'string' ? el.className : '',
    el.getAttribute('src') ?? '',
    el.getAttribute('href') ?? '',
    el.getAttribute('title') ?? '',
    el.getAttribute('aria-label') ?? '',
  ].join(' ');
  if (BADGE_PATTERN.test(signature)) return true;

  // Any fixed-position element appended directly to <body> and parked in the
  // bottom-right corner that links to / embeds a hosting provider.
  const style = window.getComputedStyle(el);
  if (style.position !== 'fixed') return false;
  const rect = el.getBoundingClientRect();
  const inBottomRight =
    rect.right >= window.innerWidth - 120 && rect.bottom >= window.innerHeight - 120;
  if (!inBottomRight) return false;
  const inner = el.querySelector('a[href], iframe[src]');
  const innerRef = inner?.getAttribute('href') ?? inner?.getAttribute('src') ?? '';
  return BADGE_PATTERN.test(innerRef) || el.tagName === 'IFRAME';
}

function sweep(): void {
  for (const el of Array.from(document.body.children)) {
    if (isInjectedBadge(el)) el.remove();
  }
}

export function hideHostingBadges(): void {
  if (typeof window === 'undefined' || !document.body) return;
  sweep();
  const observer = new MutationObserver((mutations) => {
    if (mutations.some((m) => m.addedNodes.length > 0)) sweep();
  });
  observer.observe(document.body, { childList: true });
}
