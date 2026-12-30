import React, { useState } from 'react';
import { ChevronDown, Info, MessageSquareQuote } from 'lucide-react';
import type { DeepDiveItem } from '../data/deepDives';

interface QaDeepDiveListProps {
  items: DeepDiveItem[];
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    part.startsWith('`') && part.endsWith('`') && part.length >= 2 ? (
      <code
        key={idx}
        className="mx-0.5 rounded bg-slate-200/80 px-1 py-0.5 font-mono text-[0.9em] text-indigo-800 dark:bg-slate-800/90 dark:text-indigo-200"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}

export const QaDeepDiveList: React.FC<QaDeepDiveListProps> = ({ items }) => {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});

  if (!items.length) return null;

  return (
    <div className="space-y-2 pt-1">
      {items.map((item) => {
        const open = !!openMap[item.id];
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-xl border border-indigo-200/80 bg-indigo-50/35 dark:border-indigo-900/60 dark:bg-indigo-950/20"
          >
            <button
              type="button"
              onClick={() => setOpenMap((p) => ({ ...p, [item.id]: !p[item.id] }))}
              aria-expanded={open}
              className="flex w-full items-start justify-between gap-2.5 px-3.5 py-2.5 text-left transition hover:bg-indigo-50/80 dark:hover:bg-indigo-950/40"
            >
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded bg-indigo-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                    <MessageSquareQuote className="h-3 w-3" />
                    {item.badge}
                  </span>
                  <span className="text-[10px] font-medium text-indigo-700/80 dark:text-indigo-300/80">
                    {open ? '点击收起' : '默认折叠 · 点击展开'}
                  </span>
                </div>
                <div className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                  {renderInlineCode(item.title)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {renderInlineCode(item.summary)}
                </div>
              </div>
              <ChevronDown
                className={`mt-1 h-4 w-4 shrink-0 text-indigo-600 transition-transform duration-200 dark:text-indigo-400 ${
                  open ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div className="accordion-panel" data-open={open ? 'true' : 'false'}>
              <div className="accordion-inner">
                <div className="space-y-3 border-t border-indigo-200/70 px-3.5 py-3 text-xs leading-relaxed text-slate-700 dark:border-indigo-900/50 dark:text-slate-300">
                  {item.blocks.map((b, bi) => (
                    <div key={bi} className="space-y-1.5">
                      {b.heading && (
                        <h4 className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
                          {renderInlineCode(b.heading)}
                        </h4>
                      )}
                      {b.body && <p>{renderInlineCode(b.body)}</p>}
                      {b.bullets && (
                        <ul className="list-disc space-y-1 pl-4">
                          {b.bullets.map((line) => (
                            <li key={line}>{renderInlineCode(line)}</li>
                          ))}
                        </ul>
                      )}
                      {b.table && (
                        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                          <table className="w-full min-w-[480px] border-collapse text-left text-[11px]">
                            <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                              <tr>
                                {b.table.headers.map((h) => (
                                  <th
                                    key={h}
                                    className="border-b border-slate-200 px-2.5 py-1.5 font-semibold dark:border-slate-700"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-950/40">
                              {b.table.rows.map((row) => (
                                <tr key={row[0]}>
                                  {row.map((cell, ci) => (
                                    <td
                                      key={`${row[0]}-${ci}`}
                                      className={`px-2.5 py-1.5 leading-relaxed ${
                                        ci === 0
                                          ? 'whitespace-nowrap font-semibold text-indigo-800 dark:text-indigo-300'
                                          : 'text-slate-700 dark:text-slate-300'
                                      }`}
                                    >
                                      {renderInlineCode(cell)}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {b.note && (
                        <div className="flex items-start gap-2 rounded-lg border border-amber-200/80 bg-amber-50/70 px-2.5 py-2 text-[11px] text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                          <span>{renderInlineCode(b.note)}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
