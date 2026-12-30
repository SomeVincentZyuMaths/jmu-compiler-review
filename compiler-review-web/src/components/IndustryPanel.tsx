import React, { useEffect, useState } from 'react';
import { ChevronDown, Code2, ExternalLink, Factory, GitBranch, Info } from 'lucide-react';
import type { ChapterId } from '../data/chapters';
import { INDUSTRY_DATA } from '../data/industry';

interface IndustryPanelProps {
  chapterId: ChapterId;
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    part.startsWith('`') && part.endsWith('`') && part.length >= 2 ? (
      <code
        key={idx}
        className="mx-0.5 rounded bg-slate-200/80 px-1 py-0.5 font-mono text-[0.9em] text-teal-800 dark:bg-slate-800/90 dark:text-teal-200"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}

export const IndustryPanel: React.FC<IndustryPanelProps> = ({ chapterId }) => {
  const data = INDUSTRY_DATA[chapterId];
  const [open, setOpen] = useState(false);

  // 切换章节时恢复默认折叠，避免篇幅过长淹没核心复习区
  useEffect(() => {
    setOpen(false);
  }, [chapterId]);

  if (!data) return null;

  return (
    <section id="sec-industry" className="scroll-mt-20">
      <div className="overflow-hidden rounded-2xl border border-teal-200/90 bg-white shadow-sm dark:border-teal-900/60 dark:bg-slate-900/75">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition hover:bg-teal-50/60 sm:px-5 dark:hover:bg-teal-950/30"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-teal-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
                <Factory className="h-3.5 w-3.5" />
                05 · 真实工业
              </span>
              <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-semibold text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
                {open ? '已展开 · 点击收起' : '默认折叠 · 点击展开'}
              </span>
            </div>
            <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              {data.headline}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {data.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-teal-200/80 bg-teal-50/70 px-2 py-0.5 font-mono text-[10px] font-medium text-teal-800 dark:border-teal-800/70 dark:bg-teal-950/40 dark:text-teal-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <ChevronDown
            className={`mt-1 h-5 w-5 shrink-0 text-teal-600 transition-transform duration-200 dark:text-teal-400 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div className="accordion-panel" data-open={open ? 'true' : 'false'}>
          <div className="accordion-inner">
            <div className="space-y-4 border-t border-teal-200/70 px-4 py-4 sm:px-5 sm:py-5 dark:border-teal-900/50">
              {/* 一句话总纲 */}
              <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-teal-950 sm:text-sm dark:border-teal-900/50 dark:bg-teal-950/25 dark:text-teal-100">
                <strong>核心连接：</strong>
                {renderInlineCode(data.tldr)}
              </div>

              {/* 对比表（可选） */}
              {data.table && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {data.table.title}
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                      <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                        <tr>
                          {data.table.headers.map((h) => (
                            <th key={h} className="border-b border-slate-200 px-3 py-2 font-semibold dark:border-slate-700">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-950/40">
                        {data.table.rows.map((row) => (
                          <tr key={row[0]} className="hover:bg-teal-50/40 dark:hover:bg-teal-950/20">
                            {row.map((cell, ci) => (
                              <td
                                key={`${row[0]}-${ci}`}
                                className={`px-3 py-2 leading-relaxed ${
                                  ci === 0
                                    ? 'whitespace-nowrap font-mono font-bold text-teal-700 dark:text-teal-300'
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
                </div>
              )}

              {/* 真实开源案例卡片 */}
              <div className="grid gap-3.5 md:grid-cols-2">
                {data.cases.map((c) => (
                  <article
                    key={c.title}
                    className={`flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60 ${
                      data.cases.length === 3 && c === data.cases[0] ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-300 dark:bg-teal-950/80 dark:text-teal-200">
                        {c.badge}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {c.langs.map((l) => (
                          <span
                            key={l}
                            className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {l}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{renderInlineCode(c.title)}</h3>
                    <p className="leading-relaxed text-slate-700 dark:text-slate-300">{renderInlineCode(c.summary)}</p>
                    <div className="rounded-lg bg-white/90 px-3 py-2 leading-relaxed text-slate-700 ring-1 ring-slate-200/80 dark:bg-slate-900/70 dark:text-slate-300 dark:ring-slate-800">
                      <span className="font-semibold text-teal-700 dark:text-teal-300">设计理念：</span>
                      {renderInlineCode(c.designIdea)}
                    </div>

                    {c.snippet && (
                      <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-900 text-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-1.5 border-b border-slate-700/80 bg-slate-800/80 px-3 py-1.5 text-[10px] font-medium text-slate-300">
                          <Code2 className="h-3 w-3 text-teal-400" />
                          {c.snippet.caption}
                        </div>
                        <pre className="overflow-x-auto px-3 py-2.5 text-[11px] leading-relaxed text-teal-100">
                          <code>{c.snippet.code}</code>
                        </pre>
                      </div>
                    )}

                    <div className="mt-auto flex flex-wrap gap-2 pt-1">
                      {c.refs.map((ref) => (
                        <a
                          key={ref.url}
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-teal-300/80 bg-teal-50/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-teal-800 transition hover:border-teal-500 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200 dark:hover:border-teal-500 dark:hover:bg-teal-900/60"
                        >
                          <GitBranch className="h-3 w-3" />
                          <span>{ref.label}</span>
                          <ExternalLink className="h-2.5 w-2.5 opacity-70" />
                        </a>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {/* 考场 vs 工业 防混提醒 */}
              <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  <strong>应试防混提醒：</strong>
                  {renderInlineCode(data.examBridge)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
