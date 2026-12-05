// Client-side Traditional <-> Simplified Chinese converter powered by opencc-js.
// Single source of truth stays zh-Hant in Astro templates & JSON content.

type ScriptMode = 'zh-Hant' | 'zh-Hans';

const STORAGE_KEY = 'cfcc-script-mode';
const originalTextCache = new WeakMap<Text, string>();
let originalTitle: string | null = null;
let t2sConverter: ((text: string) => string) | null = null;
let s2tConverter: ((text: string) => string) | null = null;

async function ensureT2S(): Promise<(text: string) => string> {
  if (!t2sConverter) {
    const OpenCC = await import('opencc-js');
    t2sConverter = OpenCC.Converter({ from: 'tw', to: 'cn' });
  }
  return t2sConverter;
}

export async function toTraditional(query: string): Promise<string> {
  if (!s2tConverter) {
    const OpenCC = await import('opencc-js');
    s2tConverter = OpenCC.Converter({ from: 'cn', to: 'tw' });
  }
  return s2tConverter(query);
}

function shouldSkipNode(node: Node): boolean {
  const parent = node.parentElement;
  if (!parent) return true;
  if (parent.closest('[data-no-convert], script, style, noscript, code, pre')) return true;
  return false;
}

function walkTextNodes(root: Element, cb: (node: Text) => void) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    if (current.nodeType === Node.TEXT_NODE && current.nodeValue?.trim() && !shouldSkipNode(current)) {
      cb(current as Text);
    }
    current = walker.nextNode();
  }
}

export function getSavedScriptMode(): ScriptMode {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'zh-Hans' ? 'zh-Hans' : 'zh-Hant';
  } catch {
    return 'zh-Hant';
  }
}

let requestSeq = 0;

export async function applyScriptMode(mode: ScriptMode) {
  const seq = ++requestSeq;
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // ignore storage errors
  }

  document.documentElement.lang = mode;
  document.documentElement.dataset.scriptMode = mode;

  // Update toggle buttons active state (respecting light vs dark theme containers)
  document.querySelectorAll<HTMLElement>('[data-script-btn]').forEach((btn) => {
    const isActive = btn.dataset.scriptBtn === mode;
    const isDark = btn.dataset.theme === 'dark';
    btn.setAttribute('aria-pressed', String(isActive));
    btn.classList.toggle('bg-forest-900', isActive);
    btn.classList.toggle('text-white', isActive);
    if (isDark) {
      btn.classList.toggle('text-ivory-200', !isActive);
      btn.classList.remove('text-neutral-700');
    } else {
      btn.classList.toggle('text-neutral-700', !isActive);
      btn.classList.remove('text-ivory-200');
    }
  });

  if (originalTitle === null) {
    originalTitle = document.title;
  }

  const roots = [
    document.querySelector('header'),
    document.querySelector('main'),
    document.querySelector('footer'),
    document.getElementById('mobile-nav-dialog'),
    document.getElementById('search-dialog'),
  ].filter((el): el is HTMLElement => el !== null);

  if (mode === 'zh-Hant') {
    document.title = originalTitle;
    for (const root of roots) {
      walkTextNodes(root, (node) => {
        const orig = originalTextCache.get(node);
        if (orig !== undefined) node.nodeValue = orig;
      });
    }
    return;
  }

  const convert = await ensureT2S();
  if (seq !== requestSeq) return;
  document.title = convert(originalTitle);
  for (const root of roots) {
    walkTextNodes(root, (node) => {
      if (!originalTextCache.has(node)) {
        originalTextCache.set(node, node.nodeValue ?? '');
      }
      const orig = originalTextCache.get(node) ?? '';
      node.nodeValue = convert(orig);
    });
  }
}

export function initScriptSwitcher() {
  document.querySelectorAll<HTMLElement>('[data-script-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.scriptBtn === 'zh-Hans' ? 'zh-Hans' : 'zh-Hant';
      void applyScriptMode(target);
    });
  });

  const saved = getSavedScriptMode();
  if (saved === 'zh-Hans') {
    void applyScriptMode('zh-Hans');
  } else {
    document.querySelectorAll<HTMLElement>('[data-script-btn]').forEach((btn) => {
      const isActive = btn.dataset.scriptBtn === 'zh-Hant';
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }
}
