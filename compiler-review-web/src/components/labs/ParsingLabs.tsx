import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { FirstFollowLab, LeftRecursionLab } from './Ch03FoundationsLabs';

/* =========================================================================
 * 官方样题 2：LL(1) 预测分析精致剧场（i+i*i#，17 步）
 * ========================================================================= */

const LL1_RULES = [
  { id: 0, text: "E → T E'" },
  { id: 1, text: "E' → + T E'" },
  { id: 2, text: "E' → ε" },
  { id: 3, text: "T → F T'" },
  { id: 4, text: "T' → * F T'" },
  { id: 5, text: "T' → ε" },
  { id: 6, text: 'F → i' },
];

const LL1_COLS = ['+', '*', 'i', '#'] as const;
const LL1_ROWS = ['E', "E'", 'T', "T'", 'F'] as const;
const LL1_TABLE: Record<string, Partial<Record<string, string>>> = {
  E: { i: "E → T E'" },
  "E'": { '+': "E' → + T E'", '#': "E' → ε" },
  T: { i: "T → F T'" },
  "T'": { '+': "T' → ε", '*': "T' → * F T'", '#': "T' → ε" },
  F: { i: 'F → i' },
};

const FULL_INPUT = ['i', '+', 'i', '*', 'i', '#'];

interface Ll1Step {
  stack: string[];
  cursor: number;
  kind: 'expand' | 'match' | 'accept';
  action: string;
  detail: string;
  cell?: [string, string];
  ruleId?: number;
}

const LL1_STEPS: Ll1Step[] = [
  { stack: ['#', 'E'], cursor: 0, kind: 'expand', action: "查 M[E, i] → E → T E'", detail: "弹出 E，把右部 T E' 反序压栈（E' 在下，T 在栈顶）", cell: ['E', 'i'], ruleId: 0 },
  { stack: ['#', "E'", 'T'], cursor: 0, kind: 'expand', action: "查 M[T, i] → T → F T'", detail: "弹出 T，把右部 F T' 反序压栈（T' 在下，F 在栈顶）", cell: ['T', 'i'], ruleId: 3 },
  { stack: ['#', "E'", "T'", 'F'], cursor: 0, kind: 'expand', action: '查 M[F, i] → F → i', detail: '弹出 F，压入终结符 i', cell: ['F', 'i'], ruleId: 6 },
  { stack: ['#', "E'", "T'", 'i'], cursor: 0, kind: 'match', action: 'i == i 匹配！弹出并前进', detail: '栈顶终结符与输入读头相同，双双消掉、读头右移 1 格' },
  { stack: ['#', "E'", "T'"], cursor: 1, kind: 'expand', action: "查 M[T', +] → T' → ε", detail: "空产生式：弹出 T'，什么也不用压！（+ 属于 FOLLOW(T')）", cell: ["T'", '+'], ruleId: 5 },
  { stack: ['#', "E'"], cursor: 1, kind: 'expand', action: "查 M[E', +] → E' → + T E'", detail: "弹出 E'，反序压入 E'、T、+（+ 落到最顶准备匹配！）", cell: ["E'", '+'], ruleId: 1 },
  { stack: ['#', "E'", 'T', '+'], cursor: 1, kind: 'match', action: '+ == + 匹配！弹出并前进', detail: '匹配掉 +，读头移到第二个 i' },
  { stack: ['#', "E'", 'T'], cursor: 2, kind: 'expand', action: "查 M[T, i] → T → F T'", detail: "弹出 T，反序压入 T'、F", cell: ['T', 'i'], ruleId: 3 },
  { stack: ['#', "E'", "T'", 'F'], cursor: 2, kind: 'expand', action: '查 M[F, i] → F → i', detail: '弹出 F，压入 i', cell: ['F', 'i'], ruleId: 6 },
  { stack: ['#', "E'", "T'", 'i'], cursor: 2, kind: 'match', action: 'i == i 匹配！弹出并前进', detail: '匹配掉第二个 i，读头移到 *' },
  { stack: ['#', "E'", "T'"], cursor: 3, kind: 'expand', action: "查 M[T', *] → T' → * F T'", detail: "遇到 *，T' 继续展开乘项！反序压入 T'、F、*", cell: ["T'", '*'], ruleId: 4 },
  { stack: ['#', "E'", "T'", 'F', '*'], cursor: 3, kind: 'match', action: '* == * 匹配！弹出并前进', detail: '匹配掉 *，读头移到最后一个 i' },
  { stack: ['#', "E'", "T'", 'F'], cursor: 4, kind: 'expand', action: '查 M[F, i] → F → i', detail: '弹出 F，压入 i', cell: ['F', 'i'], ruleId: 6 },
  { stack: ['#', "E'", "T'", 'i'], cursor: 4, kind: 'match', action: 'i == i 匹配！弹出并前进', detail: '匹配掉最后一个 i，读头到达结束符 #' },
  { stack: ['#', "E'", "T'"], cursor: 5, kind: 'expand', action: "查 M[T', #] → T' → ε", detail: "收尾：# ∈ FOLLOW(T')，弹出 T'", cell: ["T'", '#'], ruleId: 5 },
  { stack: ['#', "E'"], cursor: 5, kind: 'expand', action: "查 M[E', #] → E' → ε", detail: "收尾：# ∈ FOLLOW(E')，弹出 E'", cell: ["E'", '#'], ruleId: 2 },
  { stack: ['#'], cursor: 5, kind: 'accept', action: '✅ 栈底 # 对准输入 #，接受！', detail: '全部输入合法消费完毕，LL(1) 语法分析成功！' },
];

export const Ll1Simulator: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const cur = LL1_STEPS[idx];

  useEffect(() => {
    if (!playing) return;
    if (idx >= LL1_STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setIdx((i) => Math.min(i + 1, LL1_STEPS.length - 1)), 1550);
    return () => window.clearTimeout(t);
  }, [playing, idx]);

  const togglePlay = () => {
    if (idx >= LL1_STEPS.length - 1) {
      setIdx(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  const jumpToCell = (row: string, col: string) => {
    const found = LL1_STEPS.findIndex((s) => s.cell?.[0] === row && s.cell?.[1] === col);
    if (found >= 0) {
      setPlaying(false);
      setIdx(found);
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border border-cyan-200/90 bg-cyan-50/35 p-4 shadow-sm dark:border-cyan-900/60 dark:bg-cyan-950/20">
      {/* Header + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-cyan-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            样题 2 · LL(1) 预测分析剧场
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            <code>i+i*i#</code>（竖向积木栈 + 输入指针 + 十字准星表）
          </span>
        </div>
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
            {playing ? '暂停' : idx >= LL1_STEPS.length - 1 ? '重播' : '自动播放'}
          </button>
          <span className="px-1.5 font-mono text-xs font-bold text-cyan-700 dark:text-cyan-300">
            {idx + 1}/{LL1_STEPS.length}
          </span>
          <button
            type="button"
            onClick={() => { setPlaying(false); setIdx((i) => Math.min(LL1_STEPS.length - 1, i + 1)); }}
            disabled={idx === LL1_STEPS.length - 1}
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

      {/* Progress Scrubber */}
      <input
        type="range"
        min={0}
        max={LL1_STEPS.length - 1}
        value={idx}
        onChange={(e) => { setPlaying(false); setIdx(Number(e.target.value)); }}
        className="h-1.5 w-full cursor-pointer accent-cyan-600"
      />

      {/* Grammar strip */}
      <div className="flex flex-wrap gap-1.5 text-[10.5px] font-mono">
        {LL1_RULES.map((r) => (
          <span
            key={r.id}
            className={`rounded-md border px-2 py-0.5 transition ${
              cur.ruleId === r.id
                ? 'border-cyan-500 bg-cyan-600 font-bold text-white shadow-sm'
                : 'border-slate-200 bg-white/80 text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
            }`}
          >
            {r.text}
          </span>
        ))}
      </div>

      {/* Main Visual Stage: Vertical Stack + Input Tape + Action + Table */}
      <div className="grid gap-3 lg:grid-cols-[170px_1fr]">
        {/* Vertical Stack Block */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/75">
          <div className="mb-2 text-center text-[10.5px] font-bold text-slate-500">
            分析栈（顶在上）
          </div>
          <div className="mt-auto flex min-h-[172px] flex-col-reverse justify-start gap-1">
            {cur.stack.map((sym, i) => {
              const isTop = i === cur.stack.length - 1;
              return (
                <div
                  key={`${i}-${sym}`}
                  className={`flex items-center justify-between rounded-md border px-2.5 py-1 font-mono text-xs font-bold transition-all ${
                    isTop
                      ? cur.kind === 'match'
                        ? 'border-emerald-500 bg-emerald-500/20 text-emerald-700 ring-1 ring-emerald-400 dark:text-emerald-300'
                        : cur.kind === 'accept'
                          ? 'border-emerald-500 bg-emerald-600 text-white'
                          : 'border-cyan-500 bg-cyan-500/20 text-cyan-800 ring-1 ring-cyan-400 dark:text-cyan-200'
                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  <span>{sym}</span>
                  {isTop && <span className="text-[9px] font-sans opacity-80">栈顶</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Input Tape + Action Card + Predictive Table */}
        <div className="space-y-2.5">
          {/* Input Tape */}
          <div className="rounded-xl border border-slate-200 bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/75">
            <div className="mb-1.5 text-[10.5px] font-semibold text-slate-500">
              输入串读头（橙色框为当前待看字符）
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-sm font-bold">
              {FULL_INPUT.map((ch, i) => {
                const consumed = i < cur.cursor;
                const active = i === cur.cursor;
                return (
                  <div key={i} className="flex flex-col items-center">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border-2 transition-all ${
                        active
                          ? 'scale-105 border-amber-500 bg-amber-500/20 text-amber-700 shadow-sm dark:text-amber-300'
                          : consumed
                            ? 'border-slate-200 bg-slate-100 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-900'
                            : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {ch}
                    </span>
                    {active && <span className="mt-0.5 text-[9px] font-sans text-amber-600 dark:text-amber-400">▲ 读头</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Banner */}
          <div
            className={`rounded-xl border p-3 ${
              cur.kind === 'match' || cur.kind === 'accept'
                ? 'border-emerald-400 bg-emerald-50/80 dark:border-emerald-800 dark:bg-emerald-950/35'
                : 'border-cyan-300 bg-cyan-50/85 dark:border-cyan-800 dark:bg-cyan-950/45'
            }`}
          >
            <div className="text-xs font-bold text-slate-900 dark:text-white">{cur.action}</div>
            <div className="mt-0.5 text-[11px] text-slate-700 dark:text-slate-300">{cur.detail}</div>
          </div>

          {/* Predictive Analysis Table with crosshair */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/80">
            <table className="w-full min-w-[420px] border-collapse text-center font-mono text-[11px]">
              <thead className="bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                <tr>
                  <th className="border-r border-slate-200 px-3 py-1.5 dark:border-slate-800">M[A, a]（点格跳步）</th>
                  {LL1_COLS.map((c) => (
                    <th
                      key={c}
                      className={`px-3 py-1.5 font-bold ${
                        cur.cell?.[1] === c ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300' : ''
                      }`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {LL1_ROWS.map((r) => {
                  const rowHit = cur.cell?.[0] === r;
                  return (
                    <tr key={r}>
                      <td
                        className={`border-r border-slate-200 px-3 py-1.5 font-bold dark:border-slate-800 ${
                          rowHit
                            ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300'
                            : 'bg-slate-50 text-slate-800 dark:bg-slate-900/60 dark:text-slate-200'
                        }`}
                      >
                        {r}
                      </td>
                      {LL1_COLS.map((c) => {
                        const val = LL1_TABLE[r]?.[c] ?? '';
                        const isHit = rowHit && cur.cell?.[1] === c;
                        const colHit = cur.cell?.[1] === c;
                        return (
                          <td
                            key={c}
                            onClick={() => val && jumpToCell(r, c)}
                            className={`px-2 py-1.5 transition-all ${val ? 'cursor-pointer hover:bg-cyan-500/10' : ''} ${
                              isHit
                                ? 'bg-cyan-600 font-bold text-white shadow-inner ring-2 ring-cyan-300'
                                : rowHit || colHit
                                  ? 'bg-cyan-500/10 text-slate-700 dark:text-slate-200'
                                  : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {val}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Live Trace Log (Exam Paper Format) */}
      <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-950/70">
        <table className="w-full min-w-[440px] border-collapse text-left font-mono text-[10.5px]">
          <thead className="sticky top-0 bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th className="px-2.5 py-1">步</th>
              <th className="px-2.5 py-1">分析栈</th>
              <th className="px-2.5 py-1">剩余输入</th>
              <th className="px-2.5 py-1 font-sans">卷面动作（点击回看）</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {LL1_STEPS.slice(0, idx + 1).map((s, i) => (
              <tr
                key={i}
                onClick={() => { setPlaying(false); setIdx(i); }}
                className={`cursor-pointer ${
                  i === idx ? 'bg-cyan-500/15 font-bold text-cyan-800 dark:text-cyan-200' : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900/50'
                }`}
              >
                <td className="px-2.5 py-1">{i + 1}</td>
                <td className="px-2.5 py-1">{s.stack.join('')}</td>
                <td className="px-2.5 py-1">{FULL_INPUT.slice(s.cursor).join('')}</td>
                <td className="px-2.5 py-1 font-sans">{s.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* =========================================================================
 * 官方样题 3：SLR(1) LR 双栈精致剧场（i+i*i#，14 步）
 * ========================================================================= */

const LR_RULES = [
  { id: 1, text: '(1) E → E + T' },
  { id: 2, text: '(2) E → T' },
  { id: 3, text: '(3) T → T * F' },
  { id: 4, text: '(4) T → F' },
  { id: 5, text: '(5) F → i' },
];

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

interface LrStep {
  st: string[];
  sym: string[];
  cursor: number;
  kind: 'shift' | 'reduce' | 'accept';
  desc: string;
  detail: string;
  actionCell: [number, string];
  gotoCell?: [number, string];
  ruleId?: number;
  highlightTip?: string;
}

const LR_STEPS: LrStep[] = [
  { st: ['0'], sym: ['#'], cursor: 0, kind: 'shift', desc: '查 ACTION[0, i] = S1 → 移进 i', detail: '把当前输入符 i 和新状态 1 分别压入符号栈 / 状态栈，读头右移', actionCell: [0, 'i'] },
  { st: ['0', '1'], sym: ['#', 'i'], cursor: 1, kind: 'reduce', desc: '查 ACTION[1, +] = r5 → 用 (5) F→i 归约', detail: '弹出 1 格（i / 1），露出栈顶状态 0 → 查 GOTO[0, F]=3，把 F 与 3 压栈', actionCell: [1, '+'], gotoCell: [0, 'F'], ruleId: 5 },
  { st: ['0', '3'], sym: ['#', 'F'], cursor: 1, kind: 'reduce', desc: '查 ACTION[3, +] = r4 → 用 (4) T→F 归约', detail: '弹出 1 格（F / 3），露出状态 0 → 查 GOTO[0, T]=4，把 T 与 4 压栈', actionCell: [3, '+'], gotoCell: [0, 'T'], ruleId: 4 },
  { st: ['0', '4'], sym: ['#', 'T'], cursor: 1, kind: 'reduce', desc: '查 ACTION[4, +] = r2 → 用 (2) E→T 归约', detail: '弹出 1 格（T / 4），露出状态 0 → 查 GOTO[0, E]=2，把 E 与 2 压栈', actionCell: [4, '+'], gotoCell: [0, 'E'], ruleId: 2 },
  { st: ['0', '2'], sym: ['#', 'E'], cursor: 1, kind: 'shift', desc: '查 ACTION[2, +] = S5 → 移进 +', detail: '把 + 和状态 5 压栈，读头移到第二个 i', actionCell: [2, '+'] },
  { st: ['0', '2', '5'], sym: ['#', 'E', '+'], cursor: 2, kind: 'shift', desc: '查 ACTION[5, i] = S1 → 移进 i', detail: '把第二个 i 和状态 1 压栈，读头移到 *', actionCell: [5, 'i'] },
  { st: ['0', '2', '5', '1'], sym: ['#', 'E', '+', 'i'], cursor: 3, kind: 'reduce', desc: '查 ACTION[1, *] = r5 → 用 (5) F→i 归约', detail: '弹出 1 格，露出状态 5 → 查 GOTO[5, F]=3，压入 F 与 3', actionCell: [1, '*'], gotoCell: [5, 'F'], ruleId: 5 },
  { st: ['0', '2', '5', '3'], sym: ['#', 'E', '+', 'F'], cursor: 3, kind: 'reduce', desc: '查 ACTION[3, *] = r4 → 用 (4) T→F 归约', detail: '弹出 1 格，露出状态 5 → 查 GOTO[5, T]=7，压入 T 与 7', actionCell: [3, '*'], gotoCell: [5, 'T'], ruleId: 4 },
  {
    st: ['0', '2', '5', '7'],
    sym: ['#', 'E', '+', 'T'],
    cursor: 3,
    kind: 'shift',
    desc: '查 ACTION[7, *] = S6 → 移进 *！（先乘后加）',
    detail: "虽然栈顶已凑齐 E+T，但前方是 * 而不是 +/#；SLR(1) 看 FOLLOW(E)={+,#} 不含 *，果断移进 *！",
    actionCell: [7, '*'],
    highlightTip: '★ 高频考点：这就是 SLR(1) 用 FOLLOW 解决“移进 vs 归约”冲突的关键一步！因为 * 优先级高于 +，所以不急着归约 E→E+T，而是先移进 *。',
  },
  { st: ['0', '2', '5', '7', '6'], sym: ['#', 'E', '+', 'T', '*'], cursor: 4, kind: 'shift', desc: '查 ACTION[6, i] = S1 → 移进 i', detail: '把第三个 i 和状态 1 压栈，读头到达 #', actionCell: [6, 'i'] },
  { st: ['0', '2', '5', '7', '6', '1'], sym: ['#', 'E', '+', 'T', '*', 'i'], cursor: 5, kind: 'reduce', desc: '查 ACTION[1, #] = r5 → 用 (5) F→i 归约', detail: '弹出 1 格，露出状态 6 → 查 GOTO[6, F]=8，压入 F 与 8', actionCell: [1, '#'], gotoCell: [6, 'F'], ruleId: 5 },
  { st: ['0', '2', '5', '7', '6', '8'], sym: ['#', 'E', '+', 'T', '*', 'F'], cursor: 5, kind: 'reduce', desc: '查 ACTION[8, #] = r3 → 用 (3) T→T*F 归约', detail: '右部 3 个符号！一次弹出 3 格（T, *, F），露出状态 5 → 查 GOTO[5, T]=7，压入 T 与 7', actionCell: [8, '#'], gotoCell: [5, 'T'], ruleId: 3 },
  { st: ['0', '2', '5', '7'], sym: ['#', 'E', '+', 'T'], cursor: 5, kind: 'reduce', desc: '查 ACTION[7, #] = r1 → 用 (1) E→E+T 归约', detail: '右部 3 个符号！一次弹出 3 格（E, +, T），露出状态 0 → 查 GOTO[0, E]=2，压入 E 与 2', actionCell: [7, '#'], gotoCell: [0, 'E'], ruleId: 1 },
  { st: ['0', '2'], sym: ['#', 'E'], cursor: 5, kind: 'accept', desc: '✅ 查 ACTION[2, #] = acc → 接受！', detail: '符号栈仅剩 #E，输入仅剩 #，SLR(1) 语法分析圆满成功！', actionCell: [2, '#'] },
];

export const LrSimulator: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const cur = LR_STEPS[idx];

  useEffect(() => {
    if (!playing) return;
    if (idx >= LR_STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setIdx((i) => Math.min(i + 1, LR_STEPS.length - 1)), 1800);
    return () => window.clearTimeout(t);
  }, [playing, idx]);

  const togglePlay = () => {
    if (idx >= LR_STEPS.length - 1) {
      setIdx(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border border-indigo-200/90 bg-indigo-50/35 p-4 shadow-sm dark:border-indigo-900/60 dark:bg-indigo-950/20">
      {/* Header + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            样题 3 · SLR(1) 双栈剧场
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            对齐积木双栈 + ACTION（蓝/黄）&amp; GOTO（绿）双格联动
          </span>
        </div>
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
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-indigo-500"
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {playing ? '暂停' : idx >= LR_STEPS.length - 1 ? '重播' : '自动播放'}
          </button>
          <span className="px-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            {idx + 1}/{LR_STEPS.length}
          </span>
          <button
            type="button"
            onClick={() => { setPlaying(false); setIdx((i) => Math.min(LR_STEPS.length - 1, i + 1)); }}
            disabled={idx === LR_STEPS.length - 1}
            className="rounded-lg bg-indigo-600 p-1.5 text-white disabled:opacity-40"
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

      {/* Scrubber */}
      <input
        type="range"
        min={0}
        max={LR_STEPS.length - 1}
        value={idx}
        onChange={(e) => { setPlaying(false); setIdx(Number(e.target.value)); }}
        className="h-1.5 w-full cursor-pointer accent-indigo-600"
      />

      {/* Numbered Grammar Rules */}
      <div className="flex flex-wrap gap-1.5 font-mono text-[10.5px]">
        {LR_RULES.map((r) => (
          <span
            key={r.id}
            className={`rounded-md border px-2 py-0.5 transition ${
              cur.ruleId === r.id
                ? 'border-amber-500 bg-amber-500 font-bold text-white shadow-sm'
                : 'border-slate-200 bg-white/80 text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
            }`}
          >
            {r.text}
          </span>
        ))}
      </div>

      {/* Dual Aligned Stacks + Input Tape + Action */}
      <div className="grid gap-3 lg:grid-cols-[205px_1fr]">
        {/* Aligned Dual Stack */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/75">
          <div className="mb-2 grid grid-cols-2 text-center text-[10px] font-bold text-slate-500">
            <span>状态栈</span>
            <span>符号栈</span>
          </div>
          <div className="mt-auto flex min-h-[190px] flex-col-reverse justify-start gap-1">
            {cur.st.map((s, i) => {
              const isTop = i === cur.st.length - 1;
              return (
                <div
                  key={`${i}-${s}-${cur.sym[i]}`}
                  className={`grid grid-cols-2 gap-1 rounded-md border p-1 font-mono text-xs font-bold transition-all ${
                    isTop
                      ? cur.kind === 'reduce'
                        ? 'border-amber-500 bg-amber-500/15 ring-1 ring-amber-400'
                        : cur.kind === 'accept'
                          ? 'border-emerald-500 bg-emerald-600 text-white'
                          : 'border-indigo-500 bg-indigo-500/15 ring-1 ring-indigo-400'
                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  <span className="text-center text-indigo-700 dark:text-indigo-300">{s}</span>
                  <span className={`text-center ${cur.kind === 'accept' && isTop ? 'text-white' : 'text-emerald-700 dark:text-emerald-300'}`}>
                    {cur.sym[i]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          {/* Input Tape */}
          <div className="rounded-xl border border-slate-200 bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-950/75">
            <div className="mb-1.5 text-[10.5px] font-semibold text-slate-500">
              输入串读头（橙色框为当前待看字符）
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-sm font-bold">
              {FULL_INPUT.map((ch, i) => {
                const consumed = i < cur.cursor;
                const active = i === cur.cursor;
                return (
                  <div key={i} className="flex flex-col items-center">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border-2 transition-all ${
                        active
                          ? 'scale-105 border-amber-500 bg-amber-500/20 text-amber-700 dark:text-amber-300'
                          : consumed
                            ? 'border-slate-200 bg-slate-100 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-900'
                            : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {ch}
                    </span>
                    {active && <span className="mt-0.5 text-[9px] font-sans text-amber-600 dark:text-amber-400">▲ 读头</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action card */}
          <div
            className={`rounded-xl border p-3 ${
              cur.kind === 'reduce'
                ? 'border-amber-400 bg-amber-50/80 dark:border-amber-800 dark:bg-amber-950/35'
                : cur.kind === 'accept'
                  ? 'border-emerald-400 bg-emerald-50/80 dark:border-emerald-800 dark:bg-emerald-950/35'
                  : 'border-indigo-300 bg-indigo-50/85 dark:border-indigo-800 dark:bg-indigo-950/45'
            }`}
          >
            <div className="text-xs font-bold text-slate-900 dark:text-white">{cur.desc}</div>
            <div className="mt-0.5 text-[11px] text-slate-700 dark:text-slate-300">{cur.detail}</div>
            {cur.highlightTip && (
              <div className="mt-1.5 rounded-lg bg-rose-500/15 px-2.5 py-1 text-[10.5px] font-semibold text-rose-800 dark:text-rose-200">
                {cur.highlightTip}
              </div>
            )}
          </div>

          {/* LR Table with Dual ACTION + GOTO Highlight */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/80">
            <table className="w-full min-w-[460px] border-collapse text-center font-mono text-[11px]">
              <thead className="bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                <tr>
                  <th rowSpan={2} className="border-r border-slate-200 px-2 py-1 dark:border-slate-800">状态</th>
                  <th colSpan={4} className="border-r border-slate-200 px-2 py-1 dark:border-slate-800">ACTION（移进/归约）</th>
                  <th colSpan={3} className="px-2 py-1 text-emerald-700 dark:text-emerald-300">GOTO（归约后跳转）</th>
                </tr>
                <tr className="border-t border-slate-200 dark:border-slate-800">
                  {ACTION_COLS.map((c) => (
                    <th key={c} className={`px-2 py-1 ${c === '#' ? 'border-r border-slate-200 dark:border-slate-800' : ''}`}>{c}</th>
                  ))}
                  {GOTO_COLS.map((c) => (
                    <th key={c} className="px-2 py-1 text-emerald-700 dark:text-emerald-300">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {Array.from({ length: 9 }, (_, state) => (
                  <tr key={state}>
                    <td className="border-r border-slate-200 bg-slate-50 px-2 py-1 font-bold dark:border-slate-800 dark:bg-slate-900/60">{state}</td>
                    {[...ACTION_COLS, ...GOTO_COLS].map((col) => {
                      const val = LR_TABLE[state]?.[col] ?? '';
                      const isActionHit = cur.actionCell[0] === state && cur.actionCell[1] === col;
                      const isGotoHit = cur.gotoCell?.[0] === state && cur.gotoCell?.[1] === col;
                      return (
                        <td
                          key={col}
                          className={`px-2 py-1 transition-all ${
                            col === '#' ? 'border-r border-slate-200 dark:border-slate-800' : ''
                          } ${
                            isGotoHit
                              ? 'bg-emerald-600 font-bold text-white ring-2 ring-emerald-300'
                              : isActionHit
                                ? cur.kind === 'reduce'
                                  ? 'bg-amber-500 font-bold text-white ring-2 ring-amber-300'
                                  : 'bg-indigo-600 font-bold text-white ring-2 ring-indigo-300'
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
      </div>

      {/* Live Trace Log */}
      <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-950/70">
        <table className="w-full min-w-[460px] border-collapse text-left font-mono text-[10.5px]">
          <thead className="sticky top-0 bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th className="px-2.5 py-1">步</th>
              <th className="px-2.5 py-1">状态栈</th>
              <th className="px-2.5 py-1">符号栈</th>
              <th className="px-2.5 py-1">剩余输入</th>
              <th className="px-2.5 py-1 font-sans">动作（点击回看）</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {LR_STEPS.slice(0, idx + 1).map((s, i) => (
              <tr
                key={i}
                onClick={() => { setPlaying(false); setIdx(i); }}
                className={`cursor-pointer ${
                  i === idx ? 'bg-indigo-500/15 font-bold text-indigo-800 dark:text-indigo-200' : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900/50'
                }`}
              >
                <td className="px-2.5 py-1">{i + 1}</td>
                <td className="px-2.5 py-1">{s.st.join('')}</td>
                <td className="px-2.5 py-1">{s.sym.join('')}</td>
                <td className="px-2.5 py-1">{FULL_INPUT.slice(s.cursor).join('')}</td>
                <td className="px-2.5 py-1 font-sans">{s.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* =========================================================================
 * 第 3 章 4-Tab 一体化专属交互实验室（由浅入深顺着学！）
 * ========================================================================= */

type LabTab = 'leftrec' | 'ff' | 'll1' | 'slr';

const LAB_TABS: { id: LabTab; badge: string; title: string; activeCls: string }[] = [
  { id: 'leftrec', badge: '01', title: '消除左递归动画', activeCls: 'bg-rose-600 text-white' },
  { id: 'ff', badge: '02', title: 'FIRST / FOLLOW 推导', activeCls: 'bg-amber-600 text-white' },
  { id: 'll1', badge: '03', title: 'LL(1) 预测剧场（样题2）', activeCls: 'bg-cyan-600 text-white' },
  { id: 'slr', badge: '04', title: 'SLR(1) 双栈剧场（样题3）', activeCls: 'bg-indigo-600 text-white' },
];

export const Ch03ParsingLabSuite: React.FC = () => {
  const [tab, setTab] = useState<LabTab>('leftrec');

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <span className="inline-flex items-center gap-1 px-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
          <Layers className="h-3.5 w-3.5" />
          顺着 01 → 04 闯关：
        </span>
        {LAB_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              tab === t.id
                ? t.activeCls + ' shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <span className="font-mono text-[10px] opacity-85">{t.badge}</span>
            {t.title}
          </button>
        ))}
      </div>

      {tab === 'leftrec' && <LeftRecursionLab />}
      {tab === 'ff' && <FirstFollowLab />}
      {tab === 'll1' && <Ll1Simulator />}
      {tab === 'slr' && <LrSimulator />}
    </div>
  );
};
