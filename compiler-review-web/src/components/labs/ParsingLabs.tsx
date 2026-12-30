import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';

/* =========================================================================
 * 官方样题 2：LL(1) 预测分析真·步进模拟器（i+i*i#，17 步）
 * ========================================================================= */

const LL1_COLS = ['+', '*', 'i', '#'] as const;
const LL1_ROWS = ['E', "E'", 'T', "T'", 'F'] as const;
const LL1_TABLE: Record<string, Partial<Record<string, string>>> = {
  E: { i: "E → T E'" },
  "E'": { '+': "E' → + T E'", '#': "E' → ε" },
  T: { i: "T → F T'" },
  "T'": { '+': "T' → ε", '*': "T' → * F T'", '#': "T' → ε" },
  F: { i: 'F → i' },
};

const LL1_STEPS: { stack: string; input: string; action: string; cell?: [string, string] }[] = [
  { stack: '#E', input: 'i+i*i#', action: "查 M[E, i] → E → T E'", cell: ['E', 'i'] },
  { stack: "#E'T", input: 'i+i*i#', action: "查 M[T, i] → T → F T'", cell: ['T', 'i'] },
  { stack: "#E'T'F", input: 'i+i*i#', action: '查 M[F, i] → F → i', cell: ['F', 'i'] },
  { stack: "#E'T'i", input: 'i+i*i#', action: 'i 匹配成功！弹出 i 并前进' },
  { stack: "#E'T'", input: '+i*i#', action: "查 M[T', +] → T' → ε", cell: ["T'", '+'] },
  { stack: "#E'", input: '+i*i#', action: "查 M[E', +] → E' → + T E'", cell: ["E'", '+'] },
  { stack: "#E'T+", input: '+i*i#', action: '+ 匹配成功！弹出 + 并前进' },
  { stack: "#E'T", input: 'i*i#', action: "查 M[T, i] → T → F T'", cell: ['T', 'i'] },
  { stack: "#E'T'F", input: 'i*i#', action: '查 M[F, i] → F → i', cell: ['F', 'i'] },
  { stack: "#E'T'i", input: 'i*i#', action: 'i 匹配成功！弹出 i 并前进' },
  { stack: "#E'T'", input: '*i#', action: "查 M[T', *] → T' → * F T'", cell: ["T'", '*'] },
  { stack: "#E'T'F*", input: '*i#', action: '* 匹配成功！弹出 * 并前进' },
  { stack: "#E'T'F", input: 'i#', action: '查 M[F, i] → F → i', cell: ['F', 'i'] },
  { stack: "#E'T'i", input: 'i#', action: 'i 匹配成功！弹出 i 并前进' },
  { stack: "#E'T'", input: '#', action: "查 M[T', #] → T' → ε", cell: ["T'", '#'] },
  { stack: "#E'", input: '#', action: "查 M[E', #] → E' → ε", cell: ["E'", '#'] },
  { stack: '#', input: '#', action: '✅ 栈空且剩余 #，接受！分析成功' },
];

export const Ll1Simulator: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const cur = LL1_STEPS[idx];

  return (
    <div className="space-y-3 rounded-2xl border border-cyan-200/90 bg-cyan-50/40 p-4 dark:border-cyan-900/60 dark:bg-cyan-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-cyan-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            样题 2 · LL(1) 步进模拟器
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            输入串 <code>i+i*i#</code>（动态同步预测分析表 + 栈）
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx === 0}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="px-2 font-mono text-xs font-bold text-cyan-700 dark:text-cyan-300">
            步骤 {idx + 1}/{LL1_STEPS.length}
          </span>
          <button
            type="button"
            onClick={() => setIdx((i) => Math.min(LL1_STEPS.length - 1, i + 1))}
            disabled={idx === LL1_STEPS.length - 1}
            className="rounded-lg bg-cyan-600 p-1.5 text-white disabled:opacity-40"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIdx(0)}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 当前栈与输入 */}
      <div className="grid gap-2 sm:grid-cols-3 font-mono text-xs">
        <div className="rounded-xl border border-white bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="font-sans text-[10px] font-semibold text-slate-500">分析栈（右侧为栈顶）</div>
          <div className="mt-1 text-base font-bold text-cyan-700 dark:text-cyan-300">{cur.stack}</div>
        </div>
        <div className="rounded-xl border border-white bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="font-sans text-[10px] font-semibold text-slate-500">剩余输入串（左侧为当前符）</div>
          <div className="mt-1 text-base font-bold text-amber-600 dark:text-amber-300">{cur.input}</div>
        </div>
        <div className="rounded-xl border border-cyan-300 bg-cyan-50/90 p-3 dark:border-cyan-800 dark:bg-cyan-950/50">
          <div className="font-sans text-[10px] font-semibold text-cyan-800 dark:text-cyan-300">本步动作</div>
          <div className="mt-1 font-sans text-xs font-bold text-slate-900 dark:text-white">{cur.action}</div>
        </div>
      </div>

      {/* 预测分析表（高亮当前查找单元格） */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/80">
        <table className="w-full min-w-[420px] border-collapse text-center font-mono text-[11px]">
          <thead className="bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th className="border-r border-slate-200 px-3 py-2 dark:border-slate-800">M[A, a]</th>
              {LL1_COLS.map((c) => (
                <th key={c} className="px-3 py-2 font-bold">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {LL1_ROWS.map((r) => (
              <tr key={r}>
                <td className="border-r border-slate-200 bg-slate-50 px-3 py-2 font-bold text-slate-800 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                  {r}
                </td>
                {LL1_COLS.map((c) => {
                  const val = LL1_TABLE[r]?.[c] ?? '';
                  const isHit = cur.cell?.[0] === r && cur.cell?.[1] === c;
                  return (
                    <td
                      key={c}
                      className={`px-2 py-2 transition-all ${
                        isHit
                          ? 'bg-cyan-600 font-bold text-white shadow-inner ring-2 ring-cyan-300'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* =========================================================================
 * 官方样题 3：SLR(1) LR 分析真·步进模拟器（i+i*i#，14 步）
 * ========================================================================= */

const ACTION_COLS = ['+', '*', 'i', '#'] as const;
const GOTO_COLS = ['E', 'T', 'F'] as const;
const LR_TABLE: Record<number, Record<string, string>> = {
  0: { i: 'S1', E: '2', T: '4', F: '3' },
  1: { '+': 'r5', '*': 'r5', '#': 'r5' },
  2: { '+': 'S5', '#': 'acc' },
  3: { '+': 'r4', '*': 'r4', '#': 'r4' },
  4: { '+': 'r2', '*': 'S6', '#': 'r2' },
  5: { i: 'S1', T: '7', F: '3' },
  6: { i: 'S1', F: '8' },
  7: { '+': 'r1', '*': 'S6', '#': 'r1' },
  8: { '+': 'r3', '*': 'r3', '#': 'r3' },
};

const LR_STEPS: { st: string; sym: string; input: string; desc: string; cell: [number, string] }[] = [
  { st: '0', sym: '#', input: 'i+i*i#', desc: '查 [0, i] = S1 → 移进 i，状态 1 入栈', cell: [0, 'i'] },
  { st: '01', sym: '#i', input: '+i*i#', desc: '查 [1, +] = r5 → 用 (5) F→i 归约，查 GOTO[0,F]=3', cell: [1, '+'] },
  { st: '03', sym: '#F', input: '+i*i#', desc: '查 [3, +] = r4 → 用 (4) T→F 归约，查 GOTO[0,T]=4', cell: [3, '+'] },
  { st: '04', sym: '#T', input: '+i*i#', desc: '查 [4, +] = r2 → 用 (2) E→T 归约，查 GOTO[0,E]=2', cell: [4, '+'] },
  { st: '02', sym: '#E', input: '+i*i#', desc: '查 [2, +] = S5 → 移进 +，状态 5 入栈', cell: [2, '+'] },
  { st: '025', sym: '#E+', input: 'i*i#', desc: '查 [5, i] = S1 → 移进 i，状态 1 入栈', cell: [5, 'i'] },
  { st: '0251', sym: '#E+i', input: '*i#', desc: '查 [1, *] = r5 → 用 (5) F→i 归约，GOTO[5,F]=3', cell: [1, '*'] },
  { st: '0253', sym: '#E+F', input: '*i#', desc: '查 [3, *] = r4 → 用 (4) T→F 归约，GOTO[5,T]=7', cell: [3, '*'] },
  { st: '0257', sym: '#E+T', input: '*i#', desc: '查 [7, *] = S6 → * 优先级高于 +，移进 *！', cell: [7, '*'] },
  { st: '02576', sym: '#E+T*', input: 'i#', desc: '查 [6, i] = S1 → 移进 i，状态 1 入栈', cell: [6, 'i'] },
  { st: '025761', sym: '#E+T*i', input: '#', desc: '查 [1, #] = r5 → 用 (5) F→i 归约，GOTO[6,F]=8', cell: [1, '#'] },
  { st: '025768', sym: '#E+T*F', input: '#', desc: '查 [8, #] = r3 → 用 (3) T→T*F 归约，GOTO[5,T]=7', cell: [8, '#'] },
  { st: '0257', sym: '#E+T', input: '#', desc: '查 [7, #] = r1 → 用 (1) E→E+T 归约，GOTO[0,E]=2', cell: [7, '#'] },
  { st: '02', sym: '#E', input: '#', desc: '✅ 查 [2, #] = acc → 接受！语法完全正确', cell: [2, '#'] },
];

export const LrSimulator: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const cur = LR_STEPS[idx];

  return (
    <div className="space-y-3 rounded-2xl border border-indigo-200/90 bg-indigo-50/40 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            样题 3 · SLR(1) 双栈模拟器
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            状态栈 + 符号栈 + LR 分析表同步高亮
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx === 0}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="px-2 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            步骤 {idx + 1}/{LR_STEPS.length}
          </span>
          <button
            type="button"
            onClick={() => setIdx((i) => Math.min(LR_STEPS.length - 1, i + 1))}
            disabled={idx === LR_STEPS.length - 1}
            className="rounded-lg bg-indigo-600 p-1.5 text-white disabled:opacity-40"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIdx(0)}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3 font-mono text-xs">
        <div className="rounded-xl border border-white bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="font-sans text-[10px] font-semibold text-slate-500">状态栈 / 符号栈</div>
          <div className="mt-1 text-sm font-bold text-indigo-700 dark:text-indigo-300">
            [{cur.st}] &nbsp;|&nbsp; <span className="text-emerald-600 dark:text-emerald-400">{cur.sym}</span>
          </div>
        </div>
        <div className="rounded-xl border border-white bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="font-sans text-[10px] font-semibold text-slate-500">剩余输入串</div>
          <div className="mt-1 text-base font-bold text-amber-600 dark:text-amber-300">{cur.input}</div>
        </div>
        <div className="rounded-xl border border-indigo-300 bg-indigo-50/90 p-3 dark:border-indigo-800 dark:bg-indigo-950/50">
          <div className="font-sans text-[10px] font-semibold text-indigo-800 dark:text-indigo-300">本步查表动作</div>
          <div className="mt-1 font-sans text-xs font-bold text-slate-900 dark:text-white">{cur.desc}</div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/80">
        <table className="w-full min-w-[460px] border-collapse text-center font-mono text-[11px]">
          <thead className="bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th rowSpan={2} className="border-r border-slate-200 px-2 py-1 dark:border-slate-800">状态</th>
              <th colSpan={4} className="border-r border-slate-200 px-2 py-1 dark:border-slate-800">ACTION</th>
              <th colSpan={3} className="px-2 py-1">GOTO</th>
            </tr>
            <tr className="border-t border-slate-200 dark:border-slate-800">
              {ACTION_COLS.map((c) => (
                <th key={c} className={`px-2 py-1 ${c === '#' ? 'border-r border-slate-200 dark:border-slate-800' : ''}`}>{c}</th>
              ))}
              {GOTO_COLS.map((c) => (
                <th key={c} className="px-2 py-1">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {Array.from({ length: 9 }, (_, state) => (
              <tr key={state}>
                <td className="border-r border-slate-200 bg-slate-50 px-2 py-1 font-bold dark:border-slate-800 dark:bg-slate-900/60">{state}</td>
                {[...ACTION_COLS, ...GOTO_COLS].map((col) => {
                  const val = LR_TABLE[state]?.[col] ?? '';
                  const isHit = cur.cell[0] === state && cur.cell[1] === col;
                  return (
                    <td
                      key={col}
                      className={`px-2 py-1 transition ${
                        col === '#' ? 'border-r border-slate-200 dark:border-slate-800' : ''
                      } ${
                        isHit
                          ? 'bg-indigo-600 font-bold text-white ring-2 ring-indigo-300'
                          : val.startsWith('r')
                            ? 'text-amber-700 dark:text-amber-300'
                            : val === 'acc'
                              ? 'font-bold text-emerald-600 dark:text-emerald-400'
                              : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
