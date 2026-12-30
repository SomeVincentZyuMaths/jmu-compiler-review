import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenCheck,
  ChevronDown,
  Code2,
  ClipboardCheck,
  FlaskConical,
  Search,
} from 'lucide-react';
import type { AppRoute } from '../data/chapters';
import { HOMEWORK_SETS, LAB_GUIDES } from '../data/practice';

interface PracticePageProps {
  onNavigate: (r: AppRoute) => void;
}

type TabKey = 'homework' | 'labs';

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

export const PracticePage: React.FC<PracticePageProps> = ({ onNavigate }) => {
  const [tab, setTab] = useState<TabKey>('homework');
  const [hwFilter, setHwFilter] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');
  const [openHw, setOpenHw] = useState<Record<string, boolean>>({ hw1: true, hw3: true });
  const [openLab, setOpenLab] = useState<Record<string, boolean>>({ lab1: true, lab2: true, lab4: true });

  const filteredHw = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOMEWORK_SETS.filter((hw) => {
      if (hwFilter !== 'all' && hw.num !== hwFilter) return false;
      if (!q) return true;
      const hay = [
        hw.title,
        hw.assigned,
        hw.focus,
        ...hw.problems.map((p) => `${p.code} ${p.type} ${p.prompt} ${p.answer} ${p.explain ?? ''}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [hwFilter, query]);

  const filteredLabs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LAB_GUIDES;
    return LAB_GUIDES.filter((lab) => {
      const hay = [
        lab.title,
        lab.envAndTools,
        lab.bigPicture,
        lab.realFiles.join(' '),
        ...lab.steps.map((s) => `${s.title} ${s.what} ${s.examLink} ${s.keyPoints.join(' ')}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* 头部 */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('hub')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回总览
          </button>
          <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-semibold text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
            源自官方 8 份习题答案 PDF + 4 份实验源码与课件
          </span>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              <BookOpenCheck className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
              作业与实验全精讲
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              把 <strong>8 次课后作业官方答案</strong> 和 <strong>4 次实验 C/Python/Flex/Yacc 真实源码</strong> 串起来讲透，做题 + Coding 双管齐下。
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜题号、SLR(1)、四元式、Flex..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* 主 Tab 切换 */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setTab('homework')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              tab === 'homework'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800'
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            8 次作业全题精讲
          </button>
          <button
            type="button"
            onClick={() => setTab('labs')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              tab === 'labs'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800'
            }`}
          >
            <FlaskConical className="h-4 w-4" />
            4 次实验 Coding 拆解
          </button>
        </div>
      </div>

      {/* TAB 1: 8 次作业 */}
      {tab === 'homework' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setHwFilter('all')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                hwFilter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-indigo-600'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
              }`}
            >
              全部 (8)
            </button>
            {HOMEWORK_SETS.map((hw) => (
              <button
                key={hw.id}
                type="button"
                onClick={() => {
                  setHwFilter(hw.num);
                  setOpenHw((p) => ({ ...p, [hw.id]: true }));
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  hwFilter === hw.num
                    ? 'bg-slate-900 text-white dark:bg-indigo-600'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                }`}
              >
                第 {hw.num} 次
              </button>
            ))}
          </div>

          {filteredHw.map((hw) => {
            const isOpen = !!openHw[hw.id] || hwFilter !== 'all' || !!query.trim();
            return (
              <section
                key={hw.id}
                id={`sec-${hw.id}`}
                data-toc-title={hw.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/75"
              >
                <button
                  type="button"
                  onClick={() => setOpenHw((p) => ({ ...p, [hw.id]: !p[hw.id] }))}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition hover:bg-indigo-50/50 sm:px-5 dark:hover:bg-indigo-950/25"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="rounded bg-indigo-600 px-2 py-0.5 font-mono font-bold text-white">
                        HW{hw.num}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {hw.assigned}
                      </span>
                      <span className="font-mono text-slate-400">截止 {hw.deadline}</span>
                    </div>
                    <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                      {hw.title}
                    </h2>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{hw.focus}</div>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-indigo-600 transition-transform duration-200 dark:text-indigo-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                  <div className="accordion-inner">
                    <div className="space-y-3 border-t border-slate-200 px-4 py-4 sm:px-5 dark:border-slate-800">
                      {hw.problems.map((p) => (
                        <article
                          key={`${hw.id}-${p.code}`}
                          className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/55"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-rose-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                              {p.code}
                            </span>
                            <span className="rounded bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
                              {p.type}
                            </span>
                            <h3 className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                              {renderInlineCode(p.prompt)}
                            </h3>
                          </div>

                          <div className="whitespace-pre-line rounded-lg bg-white px-3 py-2.5 leading-relaxed text-slate-800 ring-1 ring-slate-200/80 dark:bg-slate-900/80 dark:text-slate-200 dark:ring-slate-800">
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">答案与步骤：</span>
                            {renderInlineCode(p.answer)}
                          </div>

                          {p.explain && (
                            <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                              <strong>解析：</strong>
                              {renderInlineCode(p.explain)}
                            </p>
                          )}

                          {p.table && (
                            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                              <table className="w-full min-w-[460px] border-collapse text-left text-[11px]">
                                <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                                  <tr>
                                    {p.table.headers.map((h) => (
                                      <th key={h} className="border-b border-slate-200 px-2.5 py-1.5 font-semibold dark:border-slate-700">
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-950/40">
                                  {p.table.rows.map((row, ri) => (
                                    <tr key={ri}>
                                      {row.map((cell, ci) => (
                                        <td key={ci} className="px-2.5 py-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                                          {renderInlineCode(cell)}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {p.codeBlock && (
                            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-900 text-slate-100 dark:border-slate-700">
                              <div className="flex items-center gap-1.5 border-b border-slate-700/80 bg-slate-800/80 px-3 py-1.5 text-[10px] font-medium text-slate-300">
                                <Code2 className="h-3 w-3 text-cyan-400" />
                                {p.codeBlock.caption}
                              </div>
                              <pre className="overflow-x-auto px-3 py-2.5 text-[11px] leading-relaxed text-cyan-100">
                                <code>{p.codeBlock.code}</code>
                              </pre>
                            </div>
                          )}

                          {p.pitfall && (
                            <div className="flex items-start gap-2 rounded-lg bg-amber-50/70 px-3 py-2 text-[11px] text-amber-950 dark:bg-amber-950/25 dark:text-amber-200">
                              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                              <span><strong>易错提醒：</strong>{renderInlineCode(p.pitfall)}</span>
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* TAB 2: 4 次实验 */}
      {tab === 'labs' && (
        <div className="space-y-4">
          {filteredLabs.map((lab) => {
            const isOpen = !!openLab[lab.id] || !!query.trim();
            return (
              <section
                key={lab.id}
                id={`sec-${lab.id}`}
                data-toc-title={lab.title}
                className="overflow-hidden rounded-2xl border border-cyan-200/90 bg-white shadow-sm dark:border-cyan-900/60 dark:bg-slate-900/75"
              >
                <button
                  type="button"
                  onClick={() => setOpenLab((p) => ({ ...p, [lab.id]: !p[lab.id] }))}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition hover:bg-cyan-50/50 sm:px-5 dark:hover:bg-cyan-950/25"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="rounded bg-cyan-600 px-2 py-0.5 font-mono font-bold text-white">
                        LAB {lab.num}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {lab.envAndTools}
                      </span>
                      <span className="font-mono text-slate-400">截止 {lab.deadline}</span>
                    </div>
                    <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                      {lab.title}
                    </h2>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{renderInlineCode(lab.bigPicture)}</div>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-cyan-600 transition-transform duration-200 dark:text-cyan-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                  <div className="accordion-inner">
                    <div className="space-y-4 border-t border-cyan-200/70 px-4 py-4 sm:px-5 dark:border-cyan-900/50">
                      <div className="flex flex-wrap gap-1.5 text-[10px]">
                        <span className="font-bold text-slate-500 dark:text-slate-400">涉及真实源码：</span>
                        {lab.realFiles.map((f) => (
                          <code
                            key={f}
                            className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-cyan-800 dark:bg-slate-800 dark:text-cyan-300"
                          >
                            {f}
                          </code>
                        ))}
                      </div>

                      <div className="space-y-3">
                        {lab.steps.map((s) => (
                          <article
                            key={s.title}
                            className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                          >
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                              {renderInlineCode(s.title)}
                            </h3>
                            <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                              {renderInlineCode(s.what)}
                            </p>
                            <div className="rounded-lg bg-cyan-50/70 px-3 py-1.5 text-[11px] font-medium text-cyan-950 dark:bg-cyan-950/35 dark:text-cyan-200">
                              <strong>考场连接：</strong>
                              {renderInlineCode(s.examLink)}
                            </div>
                            {s.codeBlock && (
                              <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-900 text-slate-100 dark:border-slate-700">
                                <div className="flex items-center gap-1.5 border-b border-slate-700/80 bg-slate-800/80 px-3 py-1.5 text-[10px] font-medium text-slate-300">
                                  <Code2 className="h-3 w-3 text-cyan-400" />
                                  {renderInlineCode(s.codeBlock.caption)}
                                </div>
                                <pre className="overflow-x-auto px-3 py-2.5 text-[11px] leading-relaxed text-cyan-100">
                                  <code>{s.codeBlock.code}</code>
                                </pre>
                              </div>
                            )}
                            <ul className="list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                              {s.keyPoints.map((kp) => (
                                <li key={kp}>{renderInlineCode(kp)}</li>
                              ))}
                            </ul>
                          </article>
                        ))}
                      </div>

                      <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/60 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span><strong>实验踩坑提醒：</strong>{renderInlineCode(lab.pitfall)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
