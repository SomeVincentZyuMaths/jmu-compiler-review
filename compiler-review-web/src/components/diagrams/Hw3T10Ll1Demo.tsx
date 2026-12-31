import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

type SubTab = 'rewrite' | 'table' | 'trace';

const COLS = ['a', 'b', 'd', '#'] as const;
const ROWS = ['A', "A'", 'B', "B'"] as const;
const LL1_TABLE: Record<string, Partial<Record<string, string>>> = {
  A: { a: "A → aA'" },
  "A'": { a: "A' → AB", d: "A' → ε", '#': "A' → ε" },
  B: { d: "B → dB'" },
  "B'": { b: "B' → bB'", d: "B' → ε", '#': "B' → ε" },
};

const INPUT_CHARS = ['a', 'a', 'd', 'l', '#'];

interface TraceStep {
  stack: string[];
  cursor: number;
  kind: 'expand' | 'match' | 'error';
  action: string;
  detail: string;
  cell?: [string, string];
  pushTip?: string;
}

const TRACE_STEPS: TraceStep[] = [
  {
    stack: ['#', 'A'],
    cursor: 0,
    kind: 'expand',
    action: "查 M[A, a] → A → aA'",
    detail: "弹出 A，把右部 aA' 反序压栈（A' 在下，a 在栈顶）",
    cell: ['A', 'a'],
    pushTip: "反序压栈：先压 A'，再压 a",
  },
  {
    stack: ['#', "A'", 'a'],
    cursor: 0,
    kind: 'match',
    action: 'a == a 匹配！弹出并右移',
    detail: '栈顶终结符 a 与读头字符 a 相同，双双消掉，读头移到第 2 个 a',
  },
  {
    stack: ['#', "A'"],
    cursor: 1,
    kind: 'expand',
    action: "查 M[A', a] → A' → AB",
    detail: "弹出 A'，把右部 AB 反序压栈（B 在下，A 在栈顶！千万别写反！）",
    cell: ["A'", 'a'],
    pushTip: '★易错：先压 B，再压 A！',
  },
  {
    stack: ['#', 'B', 'A'],
    cursor: 1,
    kind: 'expand',
    action: "查 M[A, a] → A → aA'",
    detail: "弹出 A，把 aA' 反序压栈（A' 在下，a 在栈顶）",
    cell: ['A', 'a'],
    pushTip: "反序压栈：先压 A'，再压 a",
  },
  {
    stack: ['#', 'B', "A'", 'a'],
    cursor: 1,
    kind: 'match',
    action: 'a == a 匹配！弹出并右移',
    detail: '匹配掉第 2 个 a，读头移到 d',
  },
  {
    stack: ['#', 'B', "A'"],
    cursor: 2,
    kind: 'expand',
    action: "查 M[A', d] → A' → ε",
    detail: "因为 d ∈ FOLLOW(A')={d, #}，所以用空产生式把 A' 直接弹掉！",
    cell: ["A'", 'd'],
  },
  {
    stack: ['#', 'B'],
    cursor: 2,
    kind: 'expand',
    action: "查 M[B, d] → B → dB'",
    detail: "弹出 B，把 dB' 反序压栈（B' 在下，d 在栈顶）",
    cell: ['B', 'd'],
    pushTip: "反序压栈：先压 B'，再压 d",
  },
  {
    stack: ['#', "B'", 'd'],
    cursor: 2,
    kind: 'match',
    action: 'd == d 匹配！弹出并右移',
    detail: '匹配掉 d，读头移到 l',
  },
  {
    stack: ['#', "B'"],
    cursor: 3,
    kind: 'error',
    action: "❌ 出错！查 M[B', l] 为空（报错拒绝）",
    detail: "当前输入符 l 既不在 B' 的表项 {b, d, #} 里，甚至都不属于文法字母表 {a, b, d}！分析失败终止。",
  },
];

export const Hw3T10Ll1Demo: React.FC = () => {
  const [tab, setTab] = useState<SubTab>('trace');
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const cur = TRACE_STEPS[idx];

  useEffect(() => {
    if (!playing || tab !== 'trace') return;
    if (idx >= TRACE_STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setIdx((i) => Math.min(i + 1, TRACE_STEPS.length - 1)), 1750);
    return () => window.clearTimeout(t);
  }, [playing, idx, tab]);

  const togglePlay = () => {
    if (idx >= TRACE_STEPS.length - 1) {
      setIdx(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  return (
    <div className="space-y-3 rounded-xl border border-cyan-200/80 bg-white/95 p-3.5 shadow-sm dark:border-cyan-500/30 dark:bg-slate-950/75">
      {/* Sub-tabs matching the 3 exam sub-questions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'rewrite' as const, label: '第(1)问 · 改写 LL(1)' },
            { id: 'table' as const, label: '第(2)问 · 填预测分析表' },
            { id: 'trace' as const, label: '第(3)问 · aadl# 动画栈分析' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => { setTab(t.id); setPlaying(false); }}
              className={`rounded-lg px-2.5 py-1 text-[10.5px] font-bold transition ${
                tab === t.id
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
          <Sparkles className="h-3 w-3" />
          HW3 T10 三连问动画
        </span>
      </div>

      {/* Tab 1: Rewrite */}
      {tab === 'rewrite' && (
        <div className="grid gap-2.5 sm:grid-cols-2 text-[11px]">
          <div className="space-y-1.5 rounded-lg border border-amber-300/70 bg-amber-50/60 p-3 dark:border-amber-800/60 dark:bg-amber-950/25">
            <div className="font-bold text-amber-800 dark:text-amber-300">① 处理 A：提公共左因子 a</div>
            <div className="font-mono text-xs">
              原式：<code>A → </code>
              <span className="rounded bg-amber-500/25 px-1 font-bold text-amber-900 dark:text-amber-200">a</span>
              <code>AB | </code>
              <span className="rounded bg-amber-500/25 px-1 font-bold text-amber-900 dark:text-amber-200">a</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              两个候选都以 <code>a</code> 开头！把共同的 <code>a</code> 提到前面，剩下的尾巴（<code>AB</code> 和空串 <code>ε</code>）丢给新非终结符 <code>A&apos;</code>：
            </p>
            <div className="rounded bg-white/90 px-2.5 py-1.5 font-mono font-bold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300">
              A → a A&apos; <br />
              A&apos; → A B | ε
            </div>
          </div>

          <div className="space-y-1.5 rounded-lg border border-rose-300/70 bg-rose-50/60 p-3 dark:border-rose-800/60 dark:bg-rose-950/25">
            <div className="font-bold text-rose-800 dark:text-rose-300">② 处理 B：消直接左递归</div>
            <div className="font-mono text-xs">
              原式：<code>B → B</code>
              <span className="rounded bg-rose-500/25 px-1 font-bold text-rose-900 dark:text-rose-200">b</span>
              <code> | </code>
              <span className="rounded bg-cyan-500/25 px-1 font-bold text-cyan-900 dark:text-cyan-200">d</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              套公式 <code>B → βB&apos;, B&apos; → αB&apos;|ε</code>（其中 <code>α = b</code>, <code>β = d</code>）：
            </p>
            <div className="rounded bg-white/90 px-2.5 py-1.5 font-mono font-bold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300">
              B → d B&apos; <br />
              B&apos; → b B&apos; | ε
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: FIRST / FOLLOW & Table */}
      {tab === 'table' && (
        <div className="space-y-2.5 text-[11px]">
          <div className="grid gap-2 sm:grid-cols-2 font-mono">
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-2.5 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-1 font-sans font-bold text-slate-700 dark:text-slate-200">FIRST 集（看普通候选填表）</div>
              <div>FIRST(A) = {'{ a }'}</div>
              <div>FIRST(A&apos;) = {'{ a, ε }'}</div>
              <div>FIRST(B) = {'{ d }'}</div>
              <div>FIRST(B&apos;) = {'{ b, ε }'}</div>
            </div>
            <div className="rounded-lg border border-amber-300/70 bg-amber-50/60 p-2.5 dark:border-amber-800/60 dark:bg-amber-950/25">
              <div className="mb-1 font-sans font-bold text-amber-800 dark:text-amber-300">FOLLOW 集（看 ε 产生式填表！）</div>
              <div>FOLLOW(A) = {'{ d, # }'} <span className="font-sans text-[10px] text-slate-500">(开始符# + A&apos;→AB)</span></div>
              <div>FOLLOW(A&apos;) = {'{ d, # }'} <span className="font-sans text-[10px] text-slate-500">(继承 A)</span></div>
              <div>FOLLOW(B) = {'{ d, # }'} <span className="font-sans text-[10px] text-slate-500">(继承 A&apos;)</span></div>
              <div>FOLLOW(B&apos;) = {'{ d, # }'} <span className="font-sans text-[10px] text-slate-500">(继承 B)</span></div>
            </div>
          </div>

          {/* LL(1) Three Conditions Explained with HW3 T10 */}
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-cyan-500/35 bg-cyan-500/5 p-2.5 text-[10.5px] leading-relaxed">
              <div className="font-bold text-cyan-800 dark:text-cyan-300">
                条件 ②：各候选的 FIRST 两两不相交
              </div>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                人话：<strong>多选一时，不同分支的“打头字母”不能重复！</strong>否则偷看 1 个字符时，同一格子得塞进两条规则（撞车）。
              </p>
              <div className="mt-1.5 space-y-1 font-mono text-[10px]">
                <div className="rounded bg-rose-500/10 px-2 py-0.5 text-rose-700 dark:text-rose-300">
                  ✗ 改前 A→aAB | a：{'{a}'} ∩ {'{a}'} = {'{a}'} ≠ ∅（撞车！）
                </div>
                <div className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
                  ✓ 改后 A&apos;→AB | ε：{'{a}'} ∩ {'{ε}'} = ∅；B&apos;→bB&apos; | ε：{'{b}'} ∩ {'{ε}'} = ∅
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-amber-500/35 bg-amber-500/5 p-2.5 text-[10.5px] leading-relaxed">
              <div className="font-bold text-amber-800 dark:text-amber-300">
                条件 ③：含 ε 时，非空 FIRST ∩ FOLLOW = ∅
              </div>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                人话：<strong>“走进去展开”和“直接变空跳过（ε）”的信号灯不能撞色！</strong>若撞色，遇该字符不知该展开还是直接弹空。
              </p>
              <div className="mt-1.5 space-y-1 font-mono text-[10px]">
                <div className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
                  ✓ A&apos;：FIRST(AB)={'{a}'} ∩ FOLLOW(A&apos;)={'{d,#}'} = ∅
                </div>
                <div className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
                  ✓ B&apos;：FIRST(bB&apos;)={'{b}'} ∩ FOLLOW(B&apos;)={'{d,#}'} = ∅
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[400px] border-collapse text-center font-mono text-[11px]">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <tr>
                  <th className="border-r border-slate-200 px-3 py-1.5 dark:border-slate-800">M[非终结, 终结]</th>
                  {COLS.map((c) => (
                    <th key={c} className="px-3 py-1.5">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-950/50">
                {ROWS.map((r) => (
                  <tr key={r}>
                    <td className="border-r border-slate-200 bg-slate-50 px-3 py-1.5 font-bold dark:border-slate-800 dark:bg-slate-900/60">{r}</td>
                    {COLS.map((c) => {
                      const val = LL1_TABLE[r]?.[c] ?? '';
                      const isEps = val.endsWith('ε');
                      return (
                        <td
                          key={c}
                          className={`px-2 py-1.5 ${
                            isEps
                              ? 'bg-amber-500/15 font-semibold text-amber-800 dark:text-amber-200'
                              : val
                                ? 'font-semibold text-cyan-800 dark:text-cyan-200'
                                : 'text-slate-300 dark:text-slate-700'
                          }`}
                        >
                          {val || '—'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[10.5px] text-slate-600 dark:text-slate-400">
            💡 琥珀色格子就是<strong>空产生式填进 <code>FOLLOW = {'{d, #}'}</code> 列</strong>的结果，每格最多 1 条产生式 ⇒ 无冲突 ⇒ 确为 LL(1) 文法！
          </p>
        </div>
      )}

      {/* Tab 3: Animated Trace for aadl# */}
      {tab === 'trace' && (
        <div className="space-y-3">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
              输入串 <code>aadl#</code> 逐步动画（看栈顶 + 读头 + 高亮表）
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => { setPlaying(false); setIdx((i) => Math.max(0, i - 1)); }}
                disabled={idx === 0}
                className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-cyan-500"
              >
                {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                {playing ? '暂停' : idx >= TRACE_STEPS.length - 1 ? '重播' : '自动播放'}
              </button>
              <span className="px-1.5 font-mono text-xs font-bold text-cyan-700 dark:text-cyan-300">
                {idx + 1}/{TRACE_STEPS.length}
              </span>
              <button
                type="button"
                onClick={() => { setPlaying(false); setIdx((i) => Math.min(TRACE_STEPS.length - 1, i + 1)); }}
                disabled={idx === TRACE_STEPS.length - 1}
                className="rounded-lg bg-cyan-600 p-1.5 text-white disabled:opacity-40"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => { setPlaying(false); setIdx(0); }}
                className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={TRACE_STEPS.length - 1}
            value={idx}
            onChange={(e) => { setPlaying(false); setIdx(Number(e.target.value)); }}
            className="h-1.5 w-full cursor-pointer accent-cyan-600"
          />

          <div className="grid gap-3 md:grid-cols-[155px_1fr]">
            {/* Vertical Stack */}
            <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="mb-1.5 text-center text-[10px] font-bold text-slate-500">分析栈（顶在上）</div>
              <div className="mt-auto flex min-h-[152px] flex-col-reverse gap-1">
                {cur.stack.map((sym, i) => {
                  const isTop = i === cur.stack.length - 1;
                  return (
                    <div
                      key={`${i}-${sym}`}
                      className={`flex items-center justify-between rounded-md border px-2 py-1 font-mono text-xs font-bold transition-all ${
                        isTop
                          ? cur.kind === 'error'
                            ? 'border-rose-500 bg-rose-500/20 text-rose-700 ring-1 ring-rose-400 dark:text-rose-300'
                            : cur.kind === 'match'
                              ? 'border-emerald-500 bg-emerald-500/20 text-emerald-700 ring-1 ring-emerald-400 dark:text-emerald-300'
                              : 'border-cyan-500 bg-cyan-500/20 text-cyan-800 ring-1 ring-cyan-400 dark:text-cyan-200'
                          : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                      }`}
                    >
                      <span>{sym}</span>
                      {isTop && <span className="font-sans text-[9px] opacity-80">顶</span>}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tape + Action + Mini LL(1) Table */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 font-mono text-sm font-bold dark:border-slate-800 dark:bg-slate-900/50">
                <span className="mr-1 font-sans text-[10px] font-semibold text-slate-500">输入读头：</span>
                {INPUT_CHARS.map((ch, i) => {
                  const consumed = i < cur.cursor;
                  const active = i === cur.cursor;
                  const isBad = active && cur.kind === 'error';
                  return (
                    <span
                      key={i}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border-2 transition-all ${
                        isBad
                          ? 'animate-pulse border-rose-500 bg-rose-500/20 text-rose-600 dark:text-rose-300'
                          : active
                            ? 'scale-105 border-amber-500 bg-amber-500/20 text-amber-700 dark:text-amber-300'
                            : consumed
                              ? 'border-slate-200 bg-slate-100 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-950'
                              : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                      }`}
                    >
                      {ch}
                    </span>
                  );
                })}
              </div>

              <div
                className={`rounded-xl border p-2.5 text-[11px] ${
                  cur.kind === 'error'
                    ? 'border-rose-400 bg-rose-50/80 dark:border-rose-800 dark:bg-rose-950/35'
                    : cur.kind === 'match'
                      ? 'border-emerald-400 bg-emerald-50/80 dark:border-emerald-800 dark:bg-emerald-950/35'
                      : 'border-cyan-300 bg-cyan-50/80 dark:border-cyan-800 dark:bg-cyan-950/40'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  {cur.kind === 'error' && <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />}
                  {cur.action}
                </div>
                <p className="mt-0.5 text-slate-700 dark:text-slate-300">{cur.detail}</p>
                {cur.pushTip && (
                  <span className="mt-1 inline-block rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-800 dark:text-amber-200">
                    {cur.pushTip}
                  </span>
                )}
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full min-w-[380px] border-collapse text-center font-mono text-[10.5px]">
                  <thead className="bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                    <tr>
                      <th className="border-r border-slate-200 px-2 py-1 dark:border-slate-800">M</th>
                      {COLS.map((c) => (
                        <th key={c} className={`px-2 py-1 ${cur.cell?.[1] === c ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300' : ''}`}>
                          {c}
                        </th>
                      ))}
                      <th className={`px-2 py-1 text-rose-500 ${cur.kind === 'error' ? 'bg-rose-500/20 font-bold' : ''}`}>
                        l (非法)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-950/50">
                    {ROWS.map((r) => {
                      const rowHit = cur.cell?.[0] === r;
                      return (
                        <tr key={r}>
                          <td className={`border-r border-slate-200 px-2 py-1 font-bold dark:border-slate-800 ${rowHit ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300' : 'bg-slate-50 dark:bg-slate-900/60'}`}>
                            {r}
                          </td>
                          {COLS.map((c) => {
                            const val = LL1_TABLE[r]?.[c] ?? '';
                            const hit = rowHit && cur.cell?.[1] === c;
                            return (
                              <td
                                key={c}
                                className={`px-1.5 py-1 ${
                                  hit ? 'bg-cyan-600 font-bold text-white ring-2 ring-cyan-300' : rowHit || cur.cell?.[1] === c ? 'bg-cyan-500/10' : ''
                                }`}
                              >
                                {val}
                              </td>
                            );
                          })}
                          <td className={`px-1.5 py-1 ${cur.kind === 'error' && r === "B'" ? 'bg-rose-600 font-bold text-white ring-2 ring-rose-300' : 'text-slate-300 dark:text-slate-700'}`}>
                            {cur.kind === 'error' && r === "B'" ? '空 → 错!' : '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
