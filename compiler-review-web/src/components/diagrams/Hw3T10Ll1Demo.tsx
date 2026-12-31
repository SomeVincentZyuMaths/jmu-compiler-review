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

type SubTab = 'rewrite' | 'ff' | 'table' | 'trace';

const COLS = ['a', 'b', 'd', '#'] as const;
const ROWS = ['A', "A'", 'B', "B'"] as const;
const LL1_TABLE: Record<string, Partial<Record<string, string>>> = {
  A: { a: "A → aA'" },
  "A'": { a: "A' → AB", d: "A' → ε", '#': "A' → ε" },
  B: { d: "B → dB'" },
  "B'": { b: "B' → bB'", d: "B' → ε", '#': "B' → ε" },
};

const INPUT_CHARS = ['a', 'a', 'd', 'l', '#'];

interface TableFillStep {
  rule: string;
  ruleType: 'first' | 'follow';
  setLabel: string;
  reason: string;
  cells: [string, string][];
}

const TABLE_FILL_STEPS: TableFillStep[] = [
  {
    rule: "A → aA'",
    ruleType: 'first',
    setLabel: "FIRST(aA') = { a }",
    reason: "右部不是 ε，直接看开头第一个终结符 a → 把「A → aA'」写进 M[A, a]！",
    cells: [['A', 'a']],
  },
  {
    rule: "A' → AB",
    ruleType: 'first',
    setLabel: 'FIRST(AB) = FIRST(A) = { a }',
    reason: "右部开头是非终结符 A，去查 FIRST(A) 得到 { a } → 写进 M[A', a]！",
    cells: [["A'", 'a']],
  },
  {
    rule: "A' → ε",
    ruleType: 'follow',
    setLabel: "FOLLOW(A') = { d, # }",
    reason: "★关键！右部是 ε（变空消失），必须改看谁能跟在 A' 后面：FOLLOW(A')={d, #} → 同时填进 M[A', d] 和 M[A', #] 两格！",
    cells: [
      ["A'", 'd'],
      ["A'", '#'],
    ],
  },
  {
    rule: "B → dB'",
    ruleType: 'first',
    setLabel: "FIRST(dB') = { d }",
    reason: "右部一开头就是终结符 d → 写进 M[B, d]！",
    cells: [['B', 'd']],
  },
  {
    rule: "B' → bB'",
    ruleType: 'first',
    setLabel: "FIRST(bB') = { b }",
    reason: "右部一开头就是终结符 b → 写进 M[B', b]！",
    cells: [
      ["B'", 'b'],
    ],
  },
  {
    rule: "B' → ε",
    ruleType: 'follow',
    setLabel: "FOLLOW(B') = { d, # }",
    reason: "★关键！右部是 ε，改看 FOLLOW(B')={d, #} → 同时填进 M[B', d] 和 M[B', #] 两格！全部填完且无撞格，确为 LL(1)！",
    cells: [
      ["B'", 'd'],
      ["B'", '#'],
    ],
  },
];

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
  const [fillIdx, setFillIdx] = useState(TABLE_FILL_STEPS.length - 1);
  const [fillPlaying, setFillPlaying] = useState(false);

  const cur = TRACE_STEPS[idx];
  const curFill = TABLE_FILL_STEPS[fillIdx];

  useEffect(() => {
    if (!playing || tab !== 'trace') return;
    if (idx >= TRACE_STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setIdx((i) => Math.min(i + 1, TRACE_STEPS.length - 1)), 1750);
    return () => window.clearTimeout(t);
  }, [playing, idx, tab]);

  useEffect(() => {
    if (!fillPlaying || tab !== 'table') return;
    if (fillIdx >= TABLE_FILL_STEPS.length - 1) {
      setFillPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setFillIdx((i) => Math.min(i + 1, TABLE_FILL_STEPS.length - 1)), 1900);
    return () => window.clearTimeout(t);
  }, [fillPlaying, fillIdx, tab]);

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
      {/* Engineering Origin Card */}
      <details open className="rounded-lg border border-indigo-500/30 bg-indigo-500/5 p-2.5 text-[10.5px] leading-relaxed">
        <summary className="cursor-pointer font-bold text-indigo-800 dark:text-indigo-300">
          🧭 工程初心：1960s 的先驱为什么发明 LL(1)？这题为什么正好拆成 (1) → (2) → (3)？
        </summary>
        <div className="mt-2 space-y-1.5 text-slate-700 dark:text-slate-300">
          <p>
            1968 年 Lewis &amp; Stearns 形式化定义了 <strong>LL(k)</strong>（随后 Niklaus Wirth 在 1970 年设计 Pascal 时将自顶向下预测分析推广开）。当时机器内存只有几十 KB、CPU 极慢，<strong>绝不能接受“猜错分支就回溯重来”的指数级开销</strong>——先驱想要一个<strong>只扫一遍源码、永远不倒车、代码小到好手写</strong>的语法分析器。
          </p>
          <p className="rounded bg-white/80 px-2 py-1 font-mono text-[10px] text-indigo-800 dark:bg-slate-900/70 dark:text-indigo-200">
            LL(1) = <strong>L</strong>eft-to-right（从左到右扫源码）+ <strong>L</strong>eftmost（最左推导）+ <strong>(1)</strong> 只偷看 1 个字符拍板，永不回溯！
          </p>
          <div className="grid gap-1.5 pt-0.5 sm:grid-cols-3">
            <div className="rounded border border-slate-200/80 bg-white/75 p-2 dark:border-slate-800 dark:bg-slate-900/60">
              <strong className="text-amber-700 dark:text-amber-300">为何有 (1) 改写文法？</strong>
              <p className="mt-0.5">人写规范爱用左递归和公共开头，但“不回溯+只看1符”的机器遇上会爆栈/撞车，所以必须先等价改写。</p>
            </div>
            <div className="rounded border border-slate-200/80 bg-white/75 p-2 dark:border-slate-800 dark:bg-slate-900/60">
              <strong className="text-cyan-700 dark:text-cyan-300">为何有 (2) 造分析表？</strong>
              <p className="mt-0.5">把所有决策提前在<strong>编译期</strong>算死成二维数组 <code>M[栈顶][输入符]</code>，运行期 <code>O(1)</code> 查表，零猜测。</p>
            </div>
            <div className="rounded border border-slate-200/80 bg-white/75 p-2 dark:border-slate-800 dark:bg-slate-900/60">
              <strong className="text-rose-700 dark:text-rose-300">为何 (3) 故意塞非法符 l？</strong>
              <p className="mt-0.5">这就是 Parser 真正 <code>O(n)</code> 主循环；遇到空表项立刻精准报语法错，证明它既不死循环也不瞎放行。</p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">
            <strong>今日工业界延续：</strong>LL 家族亲兄弟「手写递归下降」仍在 <strong>GCC、Clang/LLVM、Rust (rustc)、Go、TypeScript (tsc)</strong> 中广泛使用（方便定制人话报错！）；自动生成代表是 <strong>ANTLR</strong>。
          </p>
        </div>
      </details>

      {/* Sub-tabs matching the 3 exam sub-questions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'rewrite' as const, label: '第(1)问 · 改写 LL(1)' },
            { id: 'ff' as const, label: 'FIRST / FOLLOW 求法精讲' },
            { id: 'table' as const, label: '第(2)问 · 填预测分析表' },
            { id: 'trace' as const, label: '第(3)问 · aadl# 动画栈分析' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => { setTab(t.id); setPlaying(false); setFillPlaying(false); }}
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

      {/* Tab: Dedicated FIRST / FOLLOW Iterative Guide */}
      {tab === 'ff' && (
        <div className="space-y-2.5 text-[10.5px] leading-relaxed">
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="space-y-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/5 p-3">
              <div className="font-bold text-cyan-800 dark:text-cyan-300">
                一、怎么求 FIRST（看左部，盯右部第 1 个字符）
              </div>
              <ol className="list-decimal space-y-0.5 pl-4 text-slate-700 dark:text-slate-300">
                <li>右部第 1 个是<strong>终结符</strong>（<code>a/b/d</code>）→ 直接收进来，停；</li>
                <li>右部就是 <code>ε</code> → 直接收进 <code>ε</code>，停；</li>
                <li>右部第 1 个是<strong>非终结符 <code>Y</code></strong> → 先抄 <code>FIRST(Y)\{'{ε}'}</code>；只有 <code>ε ∈ FIRST(Y)</code> 才继续往右看（全能推空才补 <code>ε</code>）。</li>
              </ol>
              <div className="rounded bg-white/85 p-2 font-mono text-[10px] dark:bg-slate-900/70">
                <div>1. A → <u>a</u>A&apos; &nbsp;⇒ FIRST(A) = {'{ a }'}</div>
                <div>2. B → <u>d</u>B&apos; &nbsp;⇒ FIRST(B) = {'{ d }'}</div>
                <div>3. B&apos; → <u>b</u>B&apos; | <u>ε</u> ⇒ FIRST(B&apos;) = {'{ b, ε }'}</div>
                <div>4. A&apos; → <u>A</u>B | <u>ε</u> ⇒ 抄 FIRST(A)+ε = {'{ a, ε }'}</div>
              </div>
              <div className="text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                铁律：FIRST 里绝不出现 #（结束符）！
              </div>
            </div>

            <div className="space-y-1.5 rounded-lg border border-amber-400/45 bg-amber-500/5 p-3">
              <div className="font-bold text-amber-800 dark:text-amber-300">
                二、怎么求 FOLLOW（去所有规则“右边”找它！）
              </div>
              <ol className="list-decimal space-y-0.5 pl-4 text-slate-700 dark:text-slate-300">
                <li>若是<strong>文法开始符号</strong>（本题 <code>A</code>）→ 先放进 <code>#</code>；</li>
                <li>右边看到 <code>…Xβ</code>（<code>X</code> 后面还有东西 <code>β</code>）→ 收 <code>FIRST(β)\{'{ε}'}</code>；</li>
                <li>右边看到 <code>…X</code>（<strong>在最末尾</strong>）或 <code>β ⇒* ε</code> → 把<strong>左部 <code>FOLLOW</code></strong> 全抄给 <code>FOLLOW(X)</code>。</li>
              </ol>
              <div className="text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                铁律：FOLLOW 里绝不出现 ε！多扫几轮直到所有集合不再变大！
              </div>
            </div>
          </div>

          {/* 3-Round Iterative Convergence Table */}
          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[460px] border-collapse text-left font-mono text-[10.5px]">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <tr>
                  <th className="border-r border-slate-200 px-2.5 py-1.5 font-sans dark:border-slate-800">迭代轮次</th>
                  <th className="px-2 py-1.5">FOLLOW(A)</th>
                  <th className="px-2 py-1.5">FOLLOW(A&apos;)</th>
                  <th className="px-2 py-1.5">FOLLOW(B)</th>
                  <th className="px-2 py-1.5">FOLLOW(B&apos;)</th>
                  <th className="px-2.5 py-1.5 font-sans">发生了什么？</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-950/50">
                <tr>
                  <td className="border-r border-slate-200 bg-slate-50 px-2.5 py-1.5 font-sans font-bold dark:border-slate-800 dark:bg-slate-900/60">初始</td>
                  <td className="px-2 py-1.5 font-bold text-amber-700 dark:text-amber-300">{'{ # }'}</td>
                  <td className="px-2 py-1.5 text-slate-400">∅</td>
                  <td className="px-2 py-1.5 text-slate-400">∅</td>
                  <td className="px-2 py-1.5 text-slate-400">∅</td>
                  <td className="px-2.5 py-1.5 font-sans text-slate-600 dark:text-slate-300">规则①：开始符 A 先放入 #</td>
                </tr>
                <tr>
                  <td className="border-r border-slate-200 bg-slate-50 px-2.5 py-1.5 font-sans font-bold dark:border-slate-800 dark:bg-slate-900/60">第 1 轮</td>
                  <td className="px-2 py-1.5 font-bold text-emerald-700 dark:text-emerald-300">{'{ d, # }'}</td>
                  <td className="px-2 py-1.5">{'{ # }'}</td>
                  <td className="px-2 py-1.5">{'{ # }'}</td>
                  <td className="px-2 py-1.5">{'{ # }'}</td>
                  <td className="px-2.5 py-1.5 font-sans text-slate-600 dark:text-slate-300">A&apos;→A<u>B</u> 给 A 添 <strong>d</strong>；末尾一路传下 #</td>
                </tr>
                <tr>
                  <td className="border-r border-slate-200 bg-slate-50 px-2.5 py-1.5 font-sans font-bold dark:border-slate-800 dark:bg-slate-900/60">第 2 轮</td>
                  <td className="px-2 py-1.5">{'{ d, # }'}</td>
                  <td className="px-2 py-1.5 font-bold text-emerald-700 dark:text-emerald-300">{'{ d, # }'}</td>
                  <td className="px-2 py-1.5 font-bold text-emerald-700 dark:text-emerald-300">{'{ d, # }'}</td>
                  <td className="px-2 py-1.5 font-bold text-emerald-700 dark:text-emerald-300">{'{ d, # }'}</td>
                  <td className="px-2.5 py-1.5 font-sans text-slate-600 dark:text-slate-300">A 新增的 <strong>d</strong> 顺着 A→aA&apos;→B→B&apos; 传到底！</td>
                </tr>
                <tr>
                  <td className="border-r border-slate-200 bg-slate-50 px-2.5 py-1.5 font-sans font-bold dark:border-slate-800 dark:bg-slate-900/60">第 3 轮</td>
                  <td className="px-2 py-1.5">{'{ d, # }'}</td>
                  <td className="px-2 py-1.5">{'{ d, # }'}</td>
                  <td className="px-2 py-1.5">{'{ d, # }'}</td>
                  <td className="px-2 py-1.5">{'{ d, # }'}</td>
                  <td className="px-2.5 py-1.5 font-sans font-bold text-emerald-700 dark:text-emerald-300">✓ 所有集合不再变大，收敛结束！</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: FIRST / FOLLOW & Table */}
      {tab === 'table' && (
        <div className="space-y-2.5 text-[11px]">
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="space-y-1.5 rounded-lg border border-cyan-400/40 bg-slate-50/80 p-2.5 dark:border-cyan-500/30 dark:bg-slate-900/60">
              <div className="font-bold text-cyan-800 dark:text-cyan-300">FIRST 集 · 谁能打头阵？（绝不含 #）</div>
              <p className="text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
                求法：看每条产生式<strong>右部第 1 个字符</strong>——终结符/<code>ε</code> 直接收；非终结符就抄它的 <code>FIRST</code>（含 <code>ε</code> 才继续往右看）。
              </p>
              <div className="space-y-0.5 font-mono text-[10.5px]">
                <div>FIRST(A) = <strong>{'{ a }'}</strong> <span className="font-sans text-[9.5px] text-slate-500">← A→<u>a</u>A&apos;，开头是终结符 a</span></div>
                <div>FIRST(A&apos;) = <strong>{'{ a, ε }'}</strong> <span className="font-sans text-[9.5px] text-slate-500">← A&apos;→<u>A</u>B 抄 FIRST(A) + 候选 ε</span></div>
                <div>FIRST(B) = <strong>{'{ d }'}</strong> <span className="font-sans text-[9.5px] text-slate-500">← B→<u>d</u>B&apos;，开头是终结符 d</span></div>
                <div>FIRST(B&apos;) = <strong>{'{ b, ε }'}</strong> <span className="font-sans text-[9.5px] text-slate-500">← B&apos;→<u>b</u>B&apos; 拿 b + 候选 ε</span></div>
              </div>
            </div>
            <div className="space-y-1.5 rounded-lg border border-amber-400/50 bg-amber-50/60 p-2.5 dark:border-amber-700/60 dark:bg-amber-950/25">
              <div className="font-bold text-amber-800 dark:text-amber-300">FOLLOW 集 · 谁紧跟在它后面？（绝不含 ε）</div>
              <p className="text-[10px] leading-relaxed text-slate-700 dark:text-slate-300">
                求法：① 开始符先加 <code>#</code>；② 找它出现在<strong>右部</strong>哪条规则里，后面有人就收 <code>FIRST(后面)\{'{ε}'}</code>；③ 在<strong>最末尾</strong>就抄左部 <code>FOLLOW</code>！
              </p>
              <div className="space-y-0.5 font-mono text-[10.5px]">
                <div>FOLLOW(A) = <strong>{'{ d, # }'}</strong> <span className="font-sans text-[9.5px] text-slate-500">← 开始符 #；A&apos;→A<u>B</u> 加 FIRST(B)=d</span></div>
                <div>FOLLOW(A&apos;) = <strong>{'{ d, # }'}</strong> <span className="font-sans text-[9.5px] text-slate-500">← A→a<u>A&apos;</u> 在末尾，抄 FOLLOW(A)</span></div>
                <div>FOLLOW(B) = <strong>{'{ d, # }'}</strong> <span className="font-sans text-[9.5px] text-slate-500">← A&apos;→A<u>B</u> 在末尾，抄 FOLLOW(A&apos;)</span></div>
                <div>FOLLOW(B&apos;) = <strong>{'{ d, # }'}</strong> <span className="font-sans text-[9.5px] text-slate-500">← B→d<u>B&apos;</u> 在末尾，抄 FOLLOW(B)</span></div>
              </div>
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

          {/* Step-by-step Table Fill Animation */}
          <div className="space-y-2 rounded-lg border border-cyan-500/30 bg-cyan-50/40 p-2.5 dark:border-cyan-500/25 dark:bg-slate-900/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                逐条填表动画（看清每条产生式怎么塞进格子）：
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => { setFillPlaying(false); setFillIdx((i) => Math.max(0, i - 1)); }}
                  disabled={fillIdx === 0}
                  className="rounded border border-slate-200 bg-white p-1 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (fillIdx >= TABLE_FILL_STEPS.length - 1) {
                      setFillIdx(0);
                      setFillPlaying(true);
                    } else {
                      setFillPlaying((p) => !p);
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded bg-cyan-600 px-2 py-1 text-[10.5px] font-bold text-white hover:bg-cyan-500"
                >
                  {fillPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  {fillPlaying ? '暂停' : fillIdx >= TABLE_FILL_STEPS.length - 1 ? '从头演一遍' : '继续播放'}
                </button>
                <span className="px-1 font-mono text-[11px] font-bold text-cyan-700 dark:text-cyan-300">
                  {fillIdx + 1}/{TABLE_FILL_STEPS.length}
                </span>
                <button
                  type="button"
                  onClick={() => { setFillPlaying(false); setFillIdx((i) => Math.min(TABLE_FILL_STEPS.length - 1, i + 1)); }}
                  disabled={fillIdx >= TABLE_FILL_STEPS.length - 1}
                  className="rounded bg-cyan-600 p-1 text-white disabled:opacity-40"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => { setFillPlaying(false); setFillIdx(0); }}
                  title="重置到第 1 条"
                  className="rounded border border-slate-200 bg-white p-1 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Rule Pills */}
            <div className="flex flex-wrap gap-1.5 font-mono text-[10.5px]">
              {TABLE_FILL_STEPS.map((st, i) => (
                <button
                  key={st.rule}
                  type="button"
                  onClick={() => { setFillPlaying(false); setFillIdx(i); }}
                  className={`rounded-md border px-2 py-0.5 transition ${
                    i === fillIdx
                      ? st.ruleType === 'follow'
                        ? 'border-amber-500 bg-amber-500 font-bold text-white shadow-sm'
                        : 'border-cyan-500 bg-cyan-600 font-bold text-white shadow-sm'
                      : i < fillIdx
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  {i + 1}. {st.rule}
                </button>
              ))}
            </div>

            {/* Current Fill Rule Explanation */}
            <div
              className={`rounded-md border px-2.5 py-1.5 text-[11px] ${
                curFill.ruleType === 'follow'
                  ? 'border-amber-400 bg-amber-50/80 text-amber-950 dark:border-amber-700 dark:bg-amber-950/35 dark:text-amber-100'
                  : 'border-cyan-300 bg-white/90 text-slate-800 dark:border-cyan-800 dark:bg-slate-950/60 dark:text-slate-200'
              }`}
            >
              <span className="mr-1.5 rounded bg-slate-900/10 px-1.5 py-0.5 font-mono text-[10px] font-bold dark:bg-white/10">
                {curFill.setLabel}
              </span>
              {curFill.reason}
            </div>

            {/* Animated Matrix */}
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
                        const ownerStep = TABLE_FILL_STEPS.findIndex((st) =>
                          st.cells.some(([rr, cc]) => rr === r && cc === c),
                        );
                        const filled = ownerStep >= 0 && ownerStep <= fillIdx;
                        const isNow = ownerStep === fillIdx;
                        const isEps = val.endsWith('ε');
                        return (
                          <td
                            key={c}
                            onClick={() => {
                              if (ownerStep >= 0) {
                                setFillPlaying(false);
                                setFillIdx(ownerStep);
                              }
                            }}
                            className={`px-2 py-1.5 transition-all ${ownerStep >= 0 ? 'cursor-pointer' : ''} ${
                              isNow
                                ? isEps
                                  ? 'bg-amber-500 font-bold text-white ring-2 ring-amber-300'
                                  : 'bg-cyan-600 font-bold text-white ring-2 ring-cyan-300'
                                : filled
                                  ? isEps
                                    ? 'bg-amber-500/15 font-semibold text-amber-800 dark:text-amber-200'
                                    : 'font-semibold text-cyan-800 dark:text-cyan-200'
                                  : 'text-slate-300 dark:text-slate-700'
                            }`}
                          >
                            {filled ? val : '…'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[10.5px] text-slate-600 dark:text-slate-400">
            💡 <strong>填表口诀（考场稳拿分）：</strong>右部不是 <code>ε</code> 就看 <strong>FIRST</strong> 填；右部是 <code>ε</code> 就改看 <strong>FOLLOW</strong> 填！点上方「从头演一遍」就能看到 6 条产生式一格格填满且无撞格。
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
