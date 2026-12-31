import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

/* =========================================================================
 * Tab 1：消除直接左递归动画实验室（为什么死循环 + 模板变身动画）
 * ========================================================================= */

interface LrExample {
  id: string;
  title: string;
  origLeft: string;
  origAlphas: string[];
  origBeta: string;
  newMain: string;
  newPrime: string;
  primeVar: string;
  traceInput: string;
  traceNote: string;
}

const LR_EXAMPLES: LrExample[] = [
  {
    id: 'E',
    title: '经典算术表达式 E',
    origLeft: 'E',
    origAlphas: ['+ T'],
    origBeta: 'T',
    newMain: "E → T E'",
    newPrime: "E' → + T E' | ε",
    primeVar: "E'",
    traceInput: 'i + i',
    traceNote: "先认出 β=T（第一个 i），再用 E' 循环吃掉后面 0 个或多个「+ T」！",
  },
  {
    id: 'E2',
    title: '加减双分支 E',
    origLeft: 'E',
    origAlphas: ['+ T', '- T'],
    origBeta: 'T',
    newMain: "E → T E'",
    newPrime: "E' → + T E' | - T E' | ε",
    primeVar: "E'",
    traceInput: 'i + i - i',
    traceNote: "有多个左递归分支时，把每个 α（+T、-T）都搬到 E' 后面并列写，结尾补 | ε！",
  },
  {
    id: 'T',
    title: '乘除项 T',
    origLeft: 'T',
    origAlphas: ['* F'],
    origBeta: 'F',
    newMain: "T → F T'",
    newPrime: "T' → * F T' | ε",
    primeVar: "T'",
    traceInput: 'i * i',
    traceNote: "套用同一个模板：β=F 挪前面，α=*F 丢给新非终结符 T'！",
  },
];

export const LeftRecursionLab: React.FC = () => {
  const [exIdx, setExIdx] = useState(0);
  const [crashDepth, setCrashDepth] = useState(3);
  const [crashRunning, setCrashRunning] = useState(false);
  const [stage, setStage] = useState(0); // 0: 原式, 1: 标出 α/β, 2: 改写完成

  const ex = LR_EXAMPLES[exIdx];

  useEffect(() => {
    if (!crashRunning) return;
    if (crashDepth >= 5) {
      setCrashRunning(false);
      return;
    }
    const t = window.setTimeout(() => setCrashDepth((d) => d + 1), 520);
    return () => window.clearTimeout(t);
  }, [crashRunning, crashDepth]);

  const replayCrash = () => {
    setCrashDepth(1);
    setCrashRunning(true);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-rose-200/80 bg-white/95 p-4 shadow-sm dark:border-rose-900/50 dark:bg-slate-950/75">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <AlertTriangle className="h-3 w-3" />
            第 3 章第一道坎 · 消除直接左递归
          </span>
          <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
            为什么 <code>A → Aα | β</code> 会写爆栈？改写模板怎么一步变身？
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {LR_EXAMPLES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setExIdx(i);
                setStage(0);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                exIdx === i
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {/* Left: Infinite recursion crash simulator */}
        <div className="space-y-2.5 rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-bold text-rose-800 dark:text-rose-300">
              ❌ 改写前：直接照着写递归下降函数
            </div>
            <button
              type="button"
              onClick={replayCrash}
              className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2 py-1 text-[10.5px] font-semibold text-white hover:bg-rose-500"
            >
              <Play className="h-3 w-3" />
              重播爆栈过程
            </button>
          </div>
          <div className="rounded-lg bg-slate-950 px-3 py-2 font-mono text-[11px] text-rose-200">
            <div>void parse_{ex.origLeft}() {'{'}</div>
            <div className="pl-4 text-rose-400">
              parse_{ex.origLeft}(); <span className="text-slate-400">// 第1行还没读字符就又调自己！</span>
            </div>
            <div className="pl-4 text-slate-400">match(&apos;{ex.origAlphas[0].trim()}&apos;); ...</div>
            <div>{'}'}</div>
          </div>

          <div className="space-y-1">
            <div className="text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
              调用栈实时变化（输入串一个字符都没来得及读）：
            </div>
            <div className="flex flex-col-reverse gap-1 font-mono text-[11px]">
              {Array.from({ length: crashDepth }, (_, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between rounded-md border px-2.5 py-1 transition-all ${
                    i === 4
                      ? 'animate-pulse border-rose-500 bg-rose-600 font-bold text-white'
                      : 'border-rose-300/70 bg-white text-rose-800 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-200'
                  }`}
                >
                  <span>栈帧 #{i + 1}: parse_{ex.origLeft}()</span>
                  <span className="text-[10px] opacity-85">
                    {i === 4 ? '💥 StackOverflowError!' : '未消耗任何输入 → 再调自己'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: 3-step template transformation */}
        <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              ✅ 改写魔法：3 步套模板变成右递归
            </div>
            <div className="flex gap-1">
              {['① 原文法', '② 找 α 和 β', '③ 套公式'].map((lbl, s) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setStage(s)}
                  className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold transition ${
                    stage === s
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-emerald-100 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs dark:border-slate-800 dark:bg-slate-950/75">
            <div className="text-[10.5px] text-slate-500">原始左递归产生式：</div>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-sm font-bold">
              <span className="text-slate-900 dark:text-white">{ex.origLeft} →</span>
              {ex.origAlphas.map((al, i) => (
                <React.Fragment key={al}>
                  {i > 0 && <span className="text-slate-400">|</span>}
                  <span
                    className={`rounded px-1.5 py-0.5 transition ${
                      stage >= 1
                        ? 'bg-rose-500/20 text-rose-700 ring-1 ring-rose-400 dark:text-rose-300'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {ex.origLeft} {al}
                  </span>
                </React.Fragment>
              ))}
              <span className="text-slate-400">|</span>
              <span
                className={`rounded px-1.5 py-0.5 transition ${
                  stage >= 1
                    ? 'bg-cyan-500/20 text-cyan-700 ring-1 ring-cyan-400 dark:text-cyan-300'
                    : 'text-slate-800 dark:text-slate-200'
                }`}
              >
                {ex.origBeta}
              </span>
            </div>
            {stage >= 1 && (
              <div className="mt-2 flex flex-wrap gap-2 text-[10.5px]">
                <span className="rounded bg-rose-500/15 px-2 py-0.5 text-rose-700 dark:text-rose-300">
                  α（尾巴，去掉左边重复的 {ex.origLeft}）= {ex.origAlphas.join(' , ')}
                </span>
                <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-cyan-700 dark:text-cyan-300">
                  β（不以 {ex.origLeft} 开头的起头项）= {ex.origBeta}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <ArrowRight className="h-4 w-4 rotate-90" />
            <span className="ml-1 font-mono text-[10.5px] font-bold">
              公式：A → β A&apos; ， A&apos; → α A&apos; | ε
            </span>
          </div>

          <div
            className={`rounded-lg border p-3 font-mono text-sm transition-all ${
              stage === 2
                ? 'border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-400/50'
                : 'border-slate-200 bg-white/60 opacity-50 dark:border-slate-800 dark:bg-slate-950/50'
            }`}
          >
            <div className="font-bold text-emerald-700 dark:text-emerald-300">{ex.newMain}</div>
            <div className="mt-1 font-bold text-emerald-700 dark:text-emerald-300">{ex.newPrime}</div>
            <div className="mt-2 font-sans text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
              💡 拿 <code>{ex.traceInput}</code> 理解：{ex.traceNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
 * Tab 2：FIRST / FOLLOW 逐步推导动画实验室（对齐样题 2 算术表达式文法）
 * ========================================================================= */

const FF_GRAMMAR = [
  { id: 0, lhs: 'E', rhs: "T E'" },
  { id: 1, lhs: "E'", rhs: "+ T E' | ε" },
  { id: 2, lhs: 'T', rhs: "F T'" },
  { id: 3, lhs: "T'", rhs: "* F T' | ε" },
  { id: 4, lhs: 'F', rhs: 'i' },
];

interface FfStep {
  ruleIdx: number;
  target: string;
  setStr: string;
  reason: string;
  tableSnapshot: Record<string, string>;
}

const FIRST_STEPS: FfStep[] = [
  {
    ruleIdx: 4,
    target: 'F',
    setStr: '{ i }',
    reason: '产生式 F → i 右边一开头就是终结符 i，直接装进 FIRST(F)！',
    tableSnapshot: { F: '{ i }' },
  },
  {
    ruleIdx: 2,
    target: 'T',
    setStr: '{ i }',
    reason: 'T → F T\' 开头是非终结符 F，抄 FIRST(F)={i}（F 不含 ε，不用往后看 T\'）！',
    tableSnapshot: { F: '{ i }', T: '{ i }' },
  },
  {
    ruleIdx: 3,
    target: "T'",
    setStr: '{ *, ε }',
    reason: "T' 有两个候选：* F T' 开头是终结符 *；第二个候选就是 ε。全收进来！",
    tableSnapshot: { F: '{ i }', T: '{ i }', "T'": '{ *, ε }' },
  },
  {
    ruleIdx: 0,
    target: 'E',
    setStr: '{ i }',
    reason: "E → T E' 开头是非终结符 T，抄 FIRST(T)={i}（T 不含 ε，不用继续往后看）。",
    tableSnapshot: { F: '{ i }', T: '{ i }', "T'": '{ *, ε }', E: '{ i }' },
  },
  {
    ruleIdx: 1,
    target: "E'",
    setStr: '{ +, ε }',
    reason: "E' 两个候选：+ T E' 开头是 +；另一个候选是 ε。全部收齐，FIRST 完成！",
    tableSnapshot: { F: '{ i }', T: '{ i }', "T'": '{ *, ε }', E: '{ i }', "E'": '{ +, ε }' },
  },
];

const FOLLOW_STEPS: FfStep[] = [
  {
    ruleIdx: 0,
    target: 'E',
    setStr: '{ # }',
    reason: '规则①：E 是文法开始符号（Start Symbol），永远先把结束符 # 放进 FOLLOW(E)！',
    tableSnapshot: { E: '{ # }' },
  },
  {
    ruleIdx: 0,
    target: "E'",
    setStr: '{ # }',
    reason: "规则③：看 E → T E'，E' 在最右边（后面没东西了），把左部 FOLLOW(E)={#} 抄给 FOLLOW(E')！",
    tableSnapshot: { E: '{ # }', "E'": '{ # }' },
  },
  {
    ruleIdx: 0,
    target: 'T',
    setStr: '{ +, # }',
    reason: "规则②+③：看 E → T E'，T 后面紧跟 E'！先把 FIRST(E')\\{ε}={+} 收进来；又因 E' 能推 ε（可消失），再把 FOLLOW(E)={#} 并进来！",
    tableSnapshot: { E: '{ # }', "E'": '{ # }', T: '{ +, # }' },
  },
  {
    ruleIdx: 2,
    target: "T'",
    setStr: '{ +, # }',
    reason: "规则③：看 T → F T'，T' 在最右边，把左部 FOLLOW(T)={+, #} 原样抄给 FOLLOW(T')！",
    tableSnapshot: { E: '{ # }', "E'": '{ # }', T: '{ +, # }', "T'": '{ +, # }' },
  },
  {
    ruleIdx: 2,
    target: 'F',
    setStr: '{ *, +, # }',
    reason: "规则②+③：看 T → F T'，F 后面紧跟 T'！先把 FIRST(T')\\{ε}={*} 收进来；又因 T' 能推 ε，再把 FOLLOW(T)={+, #} 并进来！全部算完！",
    tableSnapshot: { E: '{ # }', "E'": '{ # }', T: '{ +, # }', "T'": '{ +, # }', F: '{ *, +, # }' },
  },
];

const NON_TERMINALS = ['E', "E'", 'T', "T'", 'F'] as const;

export const FirstFollowLab: React.FC = () => {
  const [mode, setMode] = useState<'first' | 'follow'>('first');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = mode === 'first' ? FIRST_STEPS : FOLLOW_STEPS;
  const cur = steps[stepIdx];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setStepIdx((i) => Math.min(i + 1, steps.length - 1)), 2200);
    return () => window.clearTimeout(t);
  }, [playing, stepIdx, steps.length]);

  const switchMode = (m: 'first' | 'follow') => {
    setMode(m);
    setPlaying(false);
    setStepIdx(0);
  };

  return (
    <div className="space-y-3 rounded-2xl border border-amber-200/80 bg-white/95 p-4 shadow-sm dark:border-amber-900/50 dark:bg-slate-950/75">
      {/* Formal Definitions, 3-Step Algorithms & Exam Writing Guide */}
      <div className="grid gap-2.5 lg:grid-cols-2 text-[11px] leading-relaxed">
        <div className="space-y-1.5 rounded-xl border border-amber-400/40 bg-amber-500/5 p-3">
          <div className="font-bold text-amber-800 dark:text-amber-300">
            FIRST(α) · 首终结符集（谁能打头阵？）
          </div>
          <p className="text-slate-700 dark:text-slate-300">
            <strong>正式定义：</strong>从串 <code>α</code> 推导出的所有串中，<strong>最左边第一个出现的终结符</strong>的集合；若 <code>α ⇒* ε</code>，则把 <code>ε</code> 也放进来。
          </p>
          <div className="rounded-lg bg-white/80 p-2 text-[10.5px] dark:bg-slate-900/70">
            <div className="font-bold text-slate-800 dark:text-slate-100">怎么求（3 条铁律，循环直到集合不再变大）：</div>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700 dark:text-slate-300">
              <li><code>α</code> 开头是<strong>终结符</strong> <code>a</code> → 直接加入 <code>a</code>，停！</li>
              <li><code>α</code> 是 <code>ε</code> → 加入 <code>ε</code>，停！</li>
              <li><code>α</code> 开头是<strong>非终结符</strong> <code>X₁X₂…</code> → 先抄 <code>FIRST(X₁)\{'{ε}'}</code>；只有当 <code>ε ∈ FIRST(X₁)</code> 时才继续看 <code>X₂</code>；如果全部都能推 <code>ε</code>，最后补上 <code>ε</code>。</li>
            </ul>
          </div>
          <p className="rounded bg-amber-500/10 px-2 py-1 font-mono text-[10px] text-amber-900 dark:text-amber-200">
            考场写法：FIRST(A) = {'{ i }'}  （集合必带花括号；绝对<strong>不含 #</strong>）
          </p>
        </div>

        <div className="space-y-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/5 p-3">
          <div className="font-bold text-indigo-800 dark:text-indigo-300">
            FOLLOW(A) · 后随符号集（谁紧跟在 A 后面？）
          </div>
          <p className="text-slate-700 dark:text-slate-300">
            <strong>正式定义：</strong>在所有合法句型中，<strong>紧跟在非终结符 <code>A</code> 右边</strong>的终结符集合；若 <code>A</code> 能出现在句型最末尾，则包含结束符 <code>#</code>。
          </p>
          <div className="rounded-lg bg-white/80 p-2 text-[10.5px] dark:bg-slate-900/70">
            <div className="font-bold text-slate-800 dark:text-slate-100">怎么求（3 条铁律，循环直到集合不再变大）：</div>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700 dark:text-slate-300">
              <li>若 <code>A</code> 是<strong>开始符号</strong> → 先塞进 <code>#</code>！</li>
              <li>看到 <code>B → …Aβ</code> → 把 <code>FIRST(β)\{'{ε}'}</code> 加入 <code>FOLLOW(A)</code>（<strong>绝不放 ε！</strong>）。</li>
              <li>看到 <code>B → …A</code>（在最末尾）或 <code>B → …Aβ</code> 且 <code>β ⇒* ε</code> → 把 <code>FOLLOW(B)</code> 全部并入 <code>FOLLOW(A)</code>。</li>
            </ul>
          </div>
          <p className="rounded bg-indigo-500/10 px-2 py-1 font-mono text-[10px] text-indigo-900 dark:text-indigo-200">
            考场写法：FOLLOW(T) = {'{ +, # }'}  （集合必带花括号；绝对<strong>不含 ε</strong>）
          </p>
        </div>
      </div>

      <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[10.5px] text-emerald-900 dark:text-emerald-200">
        <strong>考场保命提示：</strong>① <code>总复习-1</code> P139/P140 标注了「计算方法：考试不要求！」，样题 2/3 也都<strong>直接给出 FIRST/FOLLOW</strong>，重点是看懂含义、会填表！② <strong>写集合防扣分口诀：FIRST 里绝无 <code>#</code>，FOLLOW 里绝无 <code>ε</code>！</strong>③ 用 <code>if / else if</code> 理解：<code>FIRST</code> 是“进去干活的条件”，<code>FOLLOW</code> 是“走 <code>ε</code> 直接 <code>return;</code> 的条件”。
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] dark:bg-slate-800">
            <button
              type="button"
              onClick={() => switchMode('first')}
              className={`rounded-md px-2.5 py-1 font-bold transition ${
                mode === 'first' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              求 FIRST（谁能打头阵）
            </button>
            <button
              type="button"
              onClick={() => switchMode('follow')}
              className={`rounded-md px-2.5 py-1 font-bold transition ${
                mode === 'follow' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              求 FOLLOW（谁跟在后面）
            </button>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            对齐样题 2 简化文法（若含括号 <code>F→(E)|i</code>，则相应多出 <code>(</code> 与 <code>)</code>）
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => { setPlaying(false); setStepIdx((i) => Math.max(0, i - 1)); }}
            disabled={stepIdx === 0}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= steps.length - 1) {
                setStepIdx(0);
                setPlaying(true);
              } else {
                setPlaying((p) => !p);
              }
            }}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold text-white ${
              mode === 'first' ? 'bg-amber-600 hover:bg-amber-500' : 'bg-indigo-600 hover:bg-indigo-500'
            }`}
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {playing ? '暂停' : stepIdx >= steps.length - 1 ? '重播' : '播放'}
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); setStepIdx((i) => Math.min(steps.length - 1, i + 1)); }}
            disabled={stepIdx >= steps.length - 1}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); setStepIdx(0); }}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Grammar + Derivation */}
      <div className="grid gap-3 md:grid-cols-[0.9fr_1.3fr]">
        <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50/70 p-3 font-mono text-xs dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mb-1.5 font-sans text-[10.5px] font-bold text-slate-500">当前使用的产生式：</div>
          {FF_GRAMMAR.map((g) => (
            <div
              key={g.id}
              className={`rounded-md px-2.5 py-1 transition ${
                cur.ruleIdx === g.id
                  ? mode === 'first'
                    ? 'bg-amber-500/20 font-bold text-amber-800 ring-1 ring-amber-400 dark:text-amber-200'
                    : 'bg-indigo-500/20 font-bold text-indigo-800 ring-1 ring-indigo-400 dark:text-indigo-200'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {g.lhs} → {g.rhs}
            </div>
          ))}
        </div>

        <div className="space-y-2.5">
          <div
            className={`rounded-xl border p-3 ${
              mode === 'first'
                ? 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/30'
                : 'border-indigo-300 bg-indigo-50/70 dark:border-indigo-800 dark:bg-indigo-950/30'
            }`}
          >
            <div className="flex items-center gap-2 font-mono text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>
                第 {stepIdx + 1}/{steps.length} 步：{mode === 'first' ? 'FIRST' : 'FOLLOW'}({cur.target}) = {cur.setStr}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">{cur.reason}</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-center font-mono text-[11px]">
              <thead className="bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                <tr>
                  <th className="border-r border-slate-200 px-3 py-1.5 dark:border-slate-800">非终结符</th>
                  <th className="px-3 py-1.5">
                    {mode === 'first' ? 'FIRST 集（点击行跳步）' : 'FOLLOW 集（点击行跳步）'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-950/40">
                {NON_TERMINALS.map((nt) => {
                  const rowStep = steps.findIndex((s) => s.target === nt);
                  const val = cur.tableSnapshot[nt] ?? '…';
                  const active = cur.target === nt;
                  return (
                    <tr
                      key={nt}
                      onClick={() => {
                        if (rowStep >= 0) {
                          setPlaying(false);
                          setStepIdx(rowStep);
                        }
                      }}
                      className={`cursor-pointer transition ${
                        active
                          ? mode === 'first'
                            ? 'bg-amber-500/15 font-bold text-amber-800 dark:text-amber-200'
                            : 'bg-indigo-500/15 font-bold text-indigo-800 dark:text-indigo-200'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-900/60'
                      }`}
                    >
                      <td className="border-r border-slate-200 px-3 py-1.5 font-bold dark:border-slate-800">{nt}</td>
                      <td className="px-3 py-1.5">{val}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <p className="rounded-lg bg-slate-100 px-3 py-2 text-[11px] text-slate-600 dark:bg-slate-900 dark:text-slate-300">
        <strong>一句话记住用途：</strong>填 LL(1) 表时，普通候选看 <strong>FIRST</strong> 列；含 <code>ε</code> 的候选（如 <code>E&apos;→ε</code>、<code>T&apos;→ε</code>）填进 <strong>FOLLOW</strong> 列！做 SLR(1) 时，遇“移进 vs 归约”冲突也拿 <strong>FOLLOW</strong> 来劝架！
      </p>
    </div>
  );
};
