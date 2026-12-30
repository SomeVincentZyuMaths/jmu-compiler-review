import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ListTree } from 'lucide-react';

interface TocItem {
  key: string;
  label: string;
  element: HTMLElement;
  level: 1 | 2;
}

interface OnThisPageDropdownProps {
  routeKey: string;
}

function cleanLabel(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, 48);
}

function isInsideClosedAccordion(el: HTMLElement): boolean {
  const panel = el.closest('.accordion-panel');
  return !!panel && panel.getAttribute('data-open') === 'false';
}

function collectTocItems(): TocItem[] {
  const main = document.querySelector('main');
  if (!main) return [];

  const nodes = Array.from(main.querySelectorAll<HTMLElement>('section[id], h2, h3'));
  const items: TocItem[] = [];
  const handledSections = new Set<HTMLElement>();
  const seenLabels = new Set<string>();

  for (const node of nodes) {
    if (isInsideClosedAccordion(node)) continue;

    if (node.tagName === 'SECTION' && node.id) {
      const heading = node.querySelector<HTMLElement>('h2, h1');
      const raw =
        node.getAttribute('data-toc-title') ||
        heading?.innerText ||
        heading?.textContent ||
        '';
      const label = cleanLabel(raw);
      if (!label) continue;
      handledSections.add(node);
      items.push({ key: node.id, label, element: node, level: 1 });
      seenLabels.add(label);
      continue;
    }

    if (node.tagName === 'H2') {
      const parentSec = node.closest<HTMLElement>('section[id]');
      if (parentSec && handledSections.has(parentSec)) continue;
      const label = cleanLabel(node.innerText || node.textContent || '');
      if (!label || seenLabels.has(label)) continue;
      seenLabels.add(label);
      items.push({
        key: node.id || `h2-${items.length}`,
        label,
        element: node,
        level: 1,
      });
    }
  }

  return items;
}

export const OnThisPageDropdown: React.FC<OnThisPageDropdownProps> = ({ routeKey }) => {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeKey, setActiveKey] = useState<string>('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  const refresh = useCallback(() => {
    const next = collectTocItems();
    setItems(next);
    if (next.length === 0) {
      setActiveKey('');
      return;
    }
    const threshold = 96;
    let current = next[0].key;
    for (const item of next) {
      const rect = item.element.getBoundingClientRect();
      if (rect.top <= threshold) {
        current = item.key;
      } else {
        break;
      }
    }
    setActiveKey(current);
  }, []);

  useEffect(() => {
    setOpen(false);
    const id = window.setTimeout(refresh, 80);
    return () => window.clearTimeout(id);
  }, [routeKey, refresh]);

  useEffect(() => {
    const onScroll = () => {
      if (items.length === 0) return;
      const threshold = 96;
      let current = items[0].key;
      for (const item of items) {
        const rect = item.element.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = item.key;
        } else {
          break;
        }
      }
      setActiveKey(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleToggle = () => {
    if (!open) refresh();
    setOpen((v) => !v);
  };

  const handleJump = (item: TocItem) => {
    const top = item.element.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    setActiveKey(item.key);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-haspopup="menu"
        title="跳转到本页指定章节（On this page）"
        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
          open
            ? 'border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-600 dark:bg-cyan-950/60 dark:text-cyan-200'
            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
        }`}
      >
        <ListTree className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
        <span className="hidden sm:inline">本页目录</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white/95 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/95"
        >
          <div className="border-b border-slate-200 px-3 py-2 text-[11px] font-bold tracking-wide text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
            On this page · 本页导航
          </div>
          {items.length === 0 ? (
            <div className="px-3 py-3 text-xs text-slate-500 dark:text-slate-400">
              当前页面没有可跳转的章节标题
            </div>
          ) : (
            <ul className="max-h-[65vh] overflow-y-auto py-1.5">
              {items.map((item) => {
                const active = activeKey === item.key;
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleJump(item)}
                      className={`flex w-full items-center border-l-2 px-3 py-2 text-left text-xs transition ${
                        active
                          ? 'border-cyan-500 bg-cyan-50/70 font-semibold text-cyan-800 dark:border-cyan-400 dark:bg-cyan-950/40 dark:text-cyan-200'
                          : 'border-transparent text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
