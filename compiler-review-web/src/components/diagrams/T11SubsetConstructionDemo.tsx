import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

type NodeId = "X'" | 'X' | '1' | '2' | '3' | '4' | 'Y' | "Y'";
type EdgeId =
  | "X'-eps-X"
  | 'X-a-1'
  | 'X-b-2'
  | '1-a-2'
  | '1-a-3'
  | '1-b-Y'
  | '3-b-3'
  | '3-eps-Y'
  | 'Y-a-3'
  | '2-b-4'
  | '4-eps-2'
  | '4-a-4'
  | '4-b-Y'
  | 'Y-eps-2'
  | "Y-eps-Y'";

interface DemoStep {
  id: number;
  badge: string;
  title: string;
  /** Table row key highlighted ('S'..'G' or null) */
  rowKey: string | null;
  /** Column highlighted ('I' | 'a' | 'b' | null) */
  col: 'I' | 'a' | 'b' | null;
  /** Starting set I (cyan) */
  fromNodes: NodeId[];
  /** Nodes directly reached by move(I, ch) (rose) */
  moveNodes: NodeId[];
  /** Edges traversed by move(I, ch) (rose animated) */
  moveEdges: EdgeId[];
  /** Additional nodes added by ε-Closure (amber) */
  epsNodes: NodeId[];
  /** Edges traversed by ε-Closure (amber animated) */
  epsEdges: EdgeId[];
  /** Plain formula breakdown */
  formulaMove: string;
  formulaEps: string;
  resultText: string;
  note: string;
  /** Which cells are revealed at or after this step (index in STEPS) */
}

const NODE_POS: Record<NodeId, { x: number; y: number }> = {
  "X'": { x: 54, y: 115 },
  X: { x: 142, y: 115 },
  '1': { x: 242, y: 68 },
  '2': { x: 242, y: 164 },
  '3': { x: 363, y: 56 },
  '4': { x: 373, y: 164 },
  Y: { x: 516, y: 115 },
  "Y'": { x: 600, y: 115 },
};

const ALL_NODES: NodeId[] = ["X'", 'X', '1', '2', '3', '4', 'Y', "Y'"];

interface EdgeDef {
  id: EdgeId;
  label: string;
  d: string;
  lx: number;
  ly: number;
  isEps?: boolean;
  isDashed?: boolean;
}

const ALL_EDGES: EdgeDef[] = [
  { id: "X'-eps-X", label: 'ε', d: 'M 74 115 L 122 115', lx: 98, ly: 102, isEps: true, isDashed: true },
  { id: 'X-a-1', label: 'a', d: 'M 162 104 L 220 76', lx: 191, ly: 82 },
  { id: 'X-b-2', label: 'b', d: 'M 162 126 L 222 156', lx: 191, ly: 152 },
  { id: '1-a-2', label: 'a', d: 'M 242 88 L 242 143', lx: 256, ly: 116 },
  { id: '1-a-3', label: 'a', d: 'M 262 66 L 342 58', lx: 300, ly: 52 },
  { id: '1-b-Y', label: 'b', d: 'M 261 74 L 495 112', lx: 378, ly: 87 },
  { id: '3-b-3', label: 'b', d: 'M 353 38 C 340 4, 386 4, 373 38', lx: 363, ly: 12 },
  { id: '3-eps-Y', label: 'ε', d: 'M 382 54 Q 455 56 501 100', lx: 448, ly: 61, isEps: true },
  { id: 'Y-a-3', label: 'a', d: 'M 496 106 Q 430 88 380 65', lx: 436, ly: 83 },
  { id: '2-b-4', label: 'b', d: 'M 262 164 L 352 164', lx: 307, ly: 153 },
  { id: '4-eps-2', label: 'ε', d: 'M 354 172 Q 308 192 260 172', lx: 307, ly: 191, isEps: true },
  { id: '4-a-4', label: 'a', d: 'M 364 184 C 352 218, 394 218, 382 184', lx: 373, ly: 215 },
  { id: '4-b-Y', label: 'b', d: 'M 392 159 L 495 122', lx: 444, ly: 148 },
  { id: 'Y-eps-2', label: 'ε', d: 'M 505 133 C 470 236, 300 242, 248 184', lx: 450, ly: 218, isEps: true },
  { id: "Y-eps-Y'", label: 'ε', d: 'M 536 115 L 578 115', lx: 556, ly: 102, isEps: true, isDashed: true },
];

const STEPS: DemoStep[] = [
  {
    id: 0,
    badge: '起点',
    title: "构造初态 S = ε-Closure({X'})",
    rowKey: 'S',
    col: 'I',
    fromNodes: ["X'"],
    moveNodes: [],
    moveEdges: [],
    epsNodes: ['X'],
    epsEdges: ["X'-eps-X"],
    formulaMove: "先新增虚线初态 X'（ε→X）与终态 Y'（Y→ε）",
    formulaEps: "从 X' 沿着 ε 边“免费滑行”到达 X",
    resultText: "S = {X', X}（新初态）",
    note: 'ε 边不用消耗任何输入字符，相当于免费传送；所以初态集合一开始就同时包含 X\' 和 X。',
  },
  {
    id: 1,
    badge: 'S · a',
    title: '从 S={X\',X} 读入字符 a',
    rowKey: 'S',
    col: 'a',
    fromNodes: ["X'", 'X'],
    moveNodes: ['1'],
    moveEdges: ['X-a-1'],
    epsNodes: [],
    epsEdges: [],
    formulaMove: "move(S, a) = {1}（只有 X 有 a 出边）",
    formulaEps: 'ε-Closure({1}) = {1}（1 没有 ε 出边）',
    resultText: '发现新状态 A = {1}',
    note: 'A 还没出现在表格第 1 列里，把它加入待展开列表，之后也要算它的 a 和 b。',
  },
  {
    id: 2,
    badge: 'S · b',
    title: '从 S={X\',X} 读入字符 b',
    rowKey: 'S',
    col: 'b',
    fromNodes: ["X'", 'X'],
    moveNodes: ['2'],
    moveEdges: ['X-b-2'],
    epsNodes: [],
    epsEdges: [],
    formulaMove: "move(S, b) = {2}（只有 X 有 b 出边）",
    formulaEps: 'ε-Closure({2}) = {2}（2 没有 ε 出边）',
    resultText: '发现新状态 B = {2}',
    note: '同理，B 是新集合，加入待展开列表。',
  },
  {
    id: 3,
    badge: 'A · a',
    title: '从 A={1} 读入字符 a',
    rowKey: 'A',
    col: 'a',
    fromNodes: ['1'],
    moveNodes: ['2', '3'],
    moveEdges: ['1-a-2', '1-a-3'],
    epsNodes: ['Y', "Y'"],
    epsEdges: ['3-eps-Y', 'Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(A, a) = {2, 3}（1 有两条 a 出边！）',
    formulaEps: "ε-Closure({2, 3}) → 从 3 滑到 Y，再滑到 2、Y'",
    resultText: "发现新状态 C = {2, 3, Y, Y'} ★终态",
    note: "因为集合里包含了 Y'，所以新状态 C 必须标为终态（双圈）！",
  },
  {
    id: 4,
    badge: 'A · b',
    title: '从 A={1} 读入字符 b',
    rowKey: 'A',
    col: 'b',
    fromNodes: ['1'],
    moveNodes: ['Y'],
    moveEdges: ['1-b-Y'],
    epsNodes: ['2', "Y'"],
    epsEdges: ['Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(A, b) = {Y}',
    formulaEps: "ε-Closure({Y}) → 从 Y 滑到 2 和 Y'",
    resultText: "发现新状态 D = {2, Y, Y'} ★终态",
    note: "千万别忘了从 Y 还能免费经 ε 滑回 2 和 Y'！这也是 D 成为终态的原因。",
  },
  {
    id: 5,
    badge: 'B · a',
    title: '从 B={2} 读入字符 a',
    rowKey: 'B',
    col: 'a',
    fromNodes: ['2'],
    moveNodes: [],
    moveEdges: [],
    epsNodes: [],
    epsEdges: [],
    formulaMove: 'move(B, a) = ∅（2 没有 a 出边）',
    formulaEps: 'ε-Closure(∅) = ∅',
    resultText: '空集 ∅（无出边）',
    note: 'DFA 里遇到空集表示“死路”，不需要为 ∅ 再画状态节点，直接留空。',
  },
  {
    id: 6,
    badge: 'B · b',
    title: '从 B={2} 读入字符 b',
    rowKey: 'B',
    col: 'b',
    fromNodes: ['2'],
    moveNodes: ['4'],
    moveEdges: ['2-b-4'],
    epsNodes: ['2'],
    epsEdges: ['4-eps-2'],
    formulaMove: 'move(B, b) = {4}',
    formulaEps: 'ε-Closure({4}) → 从 4 免费滑回 2！',
    resultText: '发现新状态 E = {2, 4}',
    note: '4 有一条往回指的 ε 边回到 2，所以做闭包后 2 又被拉进来了！',
  },
  {
    id: 7,
    badge: 'C · a',
    title: "从 C={2,3,Y,Y'} 读入字符 a",
    rowKey: 'C',
    col: 'a',
    fromNodes: ['2', '3', 'Y', "Y'"],
    moveNodes: ['3'],
    moveEdges: ['Y-a-3'],
    epsNodes: ['Y', '2', "Y'"],
    epsEdges: ['3-eps-Y', 'Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(C, a) = {3}（只有 Y 有 a 出边）',
    formulaEps: "ε-Closure({3}) → 3→Y→{2, Y'}",
    resultText: '回到已有状态 C（自环！）',
    note: "结果集合又是 {2, 3, Y, Y'}，直接连向已有的 C，画一条标着 a 的自环！",
  },
  {
    id: 8,
    badge: 'C · b',
    title: "从 C={2,3,Y,Y'} 读入字符 b",
    rowKey: 'C',
    col: 'b',
    fromNodes: ['2', '3', 'Y', "Y'"],
    moveNodes: ['3', '4'],
    moveEdges: ['2-b-4', '3-b-3'],
    epsNodes: ['Y', '2', "Y'"],
    epsEdges: ['3-eps-Y', '4-eps-2', 'Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(C, b) = {3, 4}（2→4, 3→3）',
    formulaEps: "ε-Closure({3, 4}) → 补充 Y, 2, Y'",
    resultText: "发现新状态 F = {2, 3, 4, Y, Y'} ★终态",
    note: "这是目前最大的集合（包含 2,3,4,Y,Y'），同样含 Y' 所以是终态。",
  },
  {
    id: 9,
    badge: 'D · a',
    title: "从 D={2,Y,Y'} 读入字符 a",
    rowKey: 'D',
    col: 'a',
    fromNodes: ['2', 'Y', "Y'"],
    moveNodes: ['3'],
    moveEdges: ['Y-a-3'],
    epsNodes: ['Y', '2', "Y'"],
    epsEdges: ['3-eps-Y', 'Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(D, a) = {3}',
    formulaEps: "ε-Closure({3}) = {2, 3, Y, Y'}",
    resultText: '回到已有状态 C',
    note: '和步骤 7 一模一样，只是出发点少了 3，但 Y 经 a 依然到达 3，闭包还是 C。',
  },
  {
    id: 10,
    badge: 'D · b',
    title: "从 D={2,Y,Y'} 读入字符 b",
    rowKey: 'D',
    col: 'b',
    fromNodes: ['2', 'Y', "Y'"],
    moveNodes: ['4'],
    moveEdges: ['2-b-4'],
    epsNodes: ['2'],
    epsEdges: ['4-eps-2'],
    formulaMove: 'move(D, b) = {4}（只有 2 有 b 出边）',
    formulaEps: 'ε-Closure({4}) = {2, 4}',
    resultText: '回到已有状态 E',
    note: '不需要新建状态，直接连边 D --b--> E。',
  },
  {
    id: 11,
    badge: 'E · a',
    title: '从 E={2,4} 读入字符 a',
    rowKey: 'E',
    col: 'a',
    fromNodes: ['2', '4'],
    moveNodes: ['4'],
    moveEdges: ['4-a-4'],
    epsNodes: ['2'],
    epsEdges: ['4-eps-2'],
    formulaMove: 'move(E, a) = {4}（4 的自环）',
    formulaEps: 'ε-Closure({4}) = {2, 4}',
    resultText: '回到已有状态 E（自环！）',
    note: '4 读 a 留在 4，再顺着 ε 边滑回 2，合起来还是 E 本身。',
  },
  {
    id: 12,
    badge: 'E · b',
    title: '从 E={2,4} 读入字符 b',
    rowKey: 'E',
    col: 'b',
    fromNodes: ['2', '4'],
    moveNodes: ['4', 'Y'],
    moveEdges: ['2-b-4', '4-b-Y'],
    epsNodes: ['2', "Y'"],
    epsEdges: ['4-eps-2', 'Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(E, b) = {4, Y}（2→4, 4→Y）',
    formulaEps: "ε-Closure({4, Y}) → 补充 2, Y'",
    resultText: "发现新状态 G = {2, 4, Y, Y'} ★终态",
    note: "这是最后一个新状态！共 8 个状态 S–G，含 Y' 所以 G 也是终态。",
  },
  {
    id: 13,
    badge: 'F · a',
    title: "从 F={2,3,4,Y,Y'} 读入字符 a",
    rowKey: 'F',
    col: 'a',
    fromNodes: ['2', '3', '4', 'Y', "Y'"],
    moveNodes: ['3', '4'],
    moveEdges: ['4-a-4', 'Y-a-3'],
    epsNodes: ['Y', '2', "Y'"],
    epsEdges: ['3-eps-Y', '4-eps-2', 'Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(F, a) = {3, 4}',
    formulaEps: "ε-Closure({3, 4}) = {2, 3, 4, Y, Y'}",
    resultText: '回到已有状态 F（自环！）',
    note: 'F 读 a 还是留在 F。',
  },
  {
    id: 14,
    badge: 'F · b',
    title: "从 F={2,3,4,Y,Y'} 读入字符 b",
    rowKey: 'F',
    col: 'b',
    fromNodes: ['2', '3', '4', 'Y', "Y'"],
    moveNodes: ['3', '4', 'Y'],
    moveEdges: ['2-b-4', '3-b-3', '4-b-Y'],
    epsNodes: ['2', "Y'"],
    epsEdges: ['3-eps-Y', '4-eps-2', 'Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(F, b) = {3, 4, Y}',
    formulaEps: "ε-Closure({3, 4, Y}) = {2, 3, 4, Y, Y'}",
    resultText: '回到已有状态 F（自环！）',
    note: 'F 变成了一个“黑洞终态”：不管后续读 a 还是 b，永远接受并留在 F！',
  },
  {
    id: 15,
    badge: 'G · a',
    title: "从 G={2,4,Y,Y'} 读入字符 a",
    rowKey: 'G',
    col: 'a',
    fromNodes: ['2', '4', 'Y', "Y'"],
    moveNodes: ['3', '4'],
    moveEdges: ['4-a-4', 'Y-a-3'],
    epsNodes: ['Y', '2', "Y'"],
    epsEdges: ['3-eps-Y', '4-eps-2', 'Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(G, a) = {3, 4}',
    formulaEps: "ε-Closure({3, 4}) = {2, 3, 4, Y, Y'}",
    resultText: '回到已有状态 F',
    note: '连边 G --a--> F。',
  },
  {
    id: 16,
    badge: 'G · b',
    title: "从 G={2,4,Y,Y'} 读入字符 b",
    rowKey: 'G',
    col: 'b',
    fromNodes: ['2', '4', 'Y', "Y'"],
    moveNodes: ['4', 'Y'],
    moveEdges: ['2-b-4', '4-b-Y'],
    epsNodes: ['2', "Y'"],
    epsEdges: ['4-eps-2', 'Y-eps-2', "Y-eps-Y'"],
    formulaMove: 'move(G, b) = {4, Y}',
    formulaEps: "ε-Closure({4, Y}) = {2, 4, Y, Y'}",
    resultText: '回到已有状态 G（自环！）',
    note: '最后一行也算完，没有新集合产生了 → 算法收敛！',
  },
  {
    id: 17,
    badge: '完成',
    title: '全部收敛！标记终态并画出等价 8 状态 DFA M\'',
    rowKey: null,
    col: null,
    fromNodes: [],
    moveNodes: [],
    moveEdges: [],
    epsNodes: ["Y'"],
    epsEdges: [],
    formulaMove: '共发现 8 个状态集：S, A, B, C, D, E, F, G',
    formulaEps: "凡包含 Y' 的状态集标为终态（双圈）",
    resultText: '初态 S  |  终态 C, D, F, G',
    note: '对照下面的「等价 8 状态 DFA M\'」图，把表格里的每条箭头一对一抄过去就拿满分！',
  },
];

interface TableRow {
  key: string;
  set: string;
  isStart?: boolean;
  isAccept?: boolean;
  iStep: number;
  aText: string;
  aStep: number;
  bText: string;
  bStep: number;
}

const TABLE_ROWS: TableRow[] = [
  { key: 'S', set: "{X', X}", isStart: true, iStep: 0, aText: 'A {1}', aStep: 1, bText: 'B {2}', bStep: 2 },
  { key: 'A', set: '{1}', iStep: 1, aText: "C {2,3,Y,Y'}", aStep: 3, bText: "D {2,Y,Y'}", bStep: 4 },
  { key: 'B', set: '{2}', iStep: 2, aText: '∅', aStep: 5, bText: 'E {2,4}', bStep: 6 },
  { key: 'C', set: "{2,3,Y,Y'}", isAccept: true, iStep: 3, aText: 'C', aStep: 7, bText: "F {2,3,4,Y,Y'}", bStep: 8 },
  { key: 'D', set: "{2,Y,Y'}", isAccept: true, iStep: 4, aText: 'C', aStep: 9, bText: 'E', bStep: 10 },
  { key: 'E', set: '{2,4}', iStep: 6, aText: 'E', aStep: 11, bText: "G {2,4,Y,Y'}", bStep: 12 },
  { key: 'F', set: "{2,3,4,Y,Y'}", isAccept: true, iStep: 8, aText: 'F', aStep: 13, bText: 'F', bStep: 14 },
  { key: 'G', set: "{2,4,Y,Y'}", isAccept: true, iStep: 12, aText: 'F', aStep: 15, bText: 'G', bStep: 16 },
];

export const T11SubsetConstructionDemo: React.FC = () => {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const step = STEPS[stepIdx];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, STEPS.length - 1));
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx]);

  const handleReset = () => {
    setPlaying(false);
    setStepIdx(0);
  };

  const handleTogglePlay = () => {
    if (stepIdx >= STEPS.length - 1) {
      setStepIdx(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  const jumpTo = (idx: number) => {
    setPlaying(false);
    setStepIdx(idx);
  };

  return (
    <div className="space-y-3 rounded-xl border border-cyan-200/80 bg-white/95 p-3.5 shadow-sm dark:border-cyan-500/30 dark:bg-slate-950/75">
      <style>{`
        @keyframes t11-dash-flow {
          to { stroke-dashoffset: -24; }
        }
        .t11-flow {
          stroke-dasharray: 6 6;
          animation: t11-dash-flow 0.7s linear infinite;
        }
      `}</style>

      {/* Beginner Concept Explainer Cards */}
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-2.5 text-[10.5px] leading-relaxed">
          <p className="font-bold text-rose-700 dark:text-rose-300">
            ① <code className="font-mono">move(I, ch)</code> 是什么？
          </p>
          <p className="mt-1 text-slate-700 dark:text-slate-300">
            从集合 <code>I</code> 的每个节点出发，<strong>只准走标着真实字符 ch 的边（恰好 1 步）</strong>，<strong>不走 ε 边</strong>，所有终点去重合并。
          </p>
          <p className="mt-1 rounded bg-rose-500/10 px-1.5 py-0.5 font-mono text-[10px] text-rose-700 dark:text-rose-200">
            例 G·b：2→4, 4→Y ⇒ {'{4, Y}'}
          </p>
        </div>

        <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-2.5 text-[10.5px] leading-relaxed">
          <p className="font-bold text-amber-800 dark:text-amber-300">
            ② <code className="font-mono">ε-Closure(J)</code> 是什么？
          </p>
          <p className="mt-1 text-slate-700 dark:text-slate-300">
            <strong>Closure = 闭包（顺藤摸瓜全包进来）</strong>。先保留 <code>J</code> 自己，再不吃字符沿所有 <strong>ε 箭头免费滑到底</strong>，直到没有新节点。
          </p>
          <p className="mt-1 rounded bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-800 dark:text-amber-200">
            例 {'{4,Y}'}→2,Y' ⇒ {'{2,4,Y,Y\'}'}
          </p>
        </div>

        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-2.5 text-[10.5px] leading-relaxed">
          <p className="font-bold text-emerald-700 dark:text-emerald-300">③ 上方参考答案怎么读？</p>
          <p className="mt-1 text-slate-700 dark:text-slate-300">
            <code>S..G</code> 是给大集合起的<strong>短代号</strong>；<code>a→A({'{1}'})</code> 表示读 <code>a</code> 后跳到 <code>{'{1}'}</code>（即 <code>A</code>）；<code>a→∅</code> 是死路（不画边）；含 <code>Y'</code> 就标<strong>终态（双圈）</strong>。
          </p>
        </div>
      </div>

      {/* How S, A..G are partitioned & named */}
      <div className="space-y-1.5 rounded-lg border border-cyan-500/25 bg-cyan-500/5 p-2.5 text-[10.5px] leading-relaxed">
        <p className="font-bold text-cyan-800 dark:text-cyan-300">
          ④ <code>S, A, B, C, D, E, F, G</code> 是怎么划分出来的？
        </p>
        <p className="text-slate-700 dark:text-slate-300">
          它<strong>不是</strong>提前按某种公式硬切的，而是像 BFS 队列一样<strong>按“首次发现新集合的顺序”临时领名字</strong>：起点叫 <code>S</code>（Start），之后每算出一个<strong>没见过且非空 <code>∅</code></strong> 的集合就顺手叫 <code>A → B → C → …</code>；已出现过的集合直接复用旧名；空集 <code>∅</code> 不起名。考试里改叫 <code>q0..q7</code> 或 <code>I0..I7</code> 也完全等价，只要集合元素和转移边同构就满分！
        </p>
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">诞生顺序（点击直达该步）：</span>
          {TABLE_ROWS.map((row) => {
            const origin =
              row.key === 'S'
                ? '起点'
                : row.key === 'A'
                  ? 'S·a'
                  : row.key === 'B'
                    ? 'S·b'
                    : row.key === 'C'
                      ? 'A·a'
                      : row.key === 'D'
                        ? 'A·b'
                        : row.key === 'E'
                          ? 'B·b'
                          : row.key === 'F'
                            ? 'C·b'
                            : 'E·b';
            return (
              <button
                key={row.key}
                type="button"
                onClick={() => jumpTo(row.iStep)}
                className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[10px] transition hover:border-cyan-500 hover:bg-cyan-500/15 ${
                  stepIdx === row.iStep
                    ? 'border-cyan-500 bg-cyan-500/20 font-bold text-cyan-800 dark:text-cyan-200'
                    : 'border-slate-300/80 bg-white/70 text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200'
                }`}
              >
                <span>{row.key}</span>
                <span className="text-[9px] text-slate-500 dark:text-slate-400">({origin})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Header + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
              交互动画 · 第 {stepIdx} / {STEPS.length - 1} 步
            </span>
            <h4 className="text-[12px] font-bold text-slate-800 dark:text-slate-100">
              子集构造法 · 逐步演示增广 NFA 怎么变成 8 个 DFA 状态
            </h4>
          </div>
          <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
            点「自动播放 / 下一步」看每一步如何高亮；也可以直接点下方转换表的任意格子跳过去！
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => jumpTo(Math.max(0, stepIdx - 1))}
            disabled={stepIdx === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            上一步
          </button>
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-2.5 py-1 text-[10px] font-semibold text-white transition hover:bg-cyan-500"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? '暂停' : stepIdx >= STEPS.length - 1 ? '重播' : '自动播放'}
          </button>
          <button
            type="button"
            onClick={() => jumpTo(Math.min(STEPS.length - 1, stepIdx + 1))}
            disabled={stepIdx >= STEPS.length - 1}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            下一步
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="重置到第 0 步"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-1 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-cyan-500 bg-cyan-500/20" />
          出发集合 I
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-rose-500 bg-rose-500/25" />
          吃字符 move(I, a/b)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-amber-500 bg-amber-500/25" />
          ε 边免费扩散
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-dashed border-emerald-500" />
          新增虚线 X' / Y'
        </span>
      </div>

      {/* Augmented NFA Animated SVG */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50/70 p-2 dark:border-slate-800 dark:bg-slate-900/50">
        <svg viewBox="0 0 650 246" className="mx-auto block w-full max-w-[660px] text-slate-700 dark:text-slate-300">
          <defs>
            <marker id="t11a-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor" opacity="0.55" />
            </marker>
            <marker id="t11a-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#f43f5e" />
            </marker>
            <marker id="t11a-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#f59e0b" />
            </marker>
          </defs>

          {/* Edges */}
          {ALL_EDGES.map((edge) => {
            const isMove = step.moveEdges.includes(edge.id);
            const isEps = step.epsEdges.includes(edge.id);
            const stroke = isMove ? '#f43f5e' : isEps ? '#f59e0b' : 'currentColor';
            const opacity = isMove || isEps ? 1 : 0.28;
            const width = isMove || isEps ? 2.6 : 1.3;
            const marker = isMove ? 'url(#t11a-arr-rose)' : isEps ? 'url(#t11a-arr-amber)' : 'url(#t11a-arr)';
            const labelColor = isMove ? '#f43f5e' : isEps ? '#f59e0b' : 'currentColor';
            return (
              <g key={edge.id}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke={stroke}
                  strokeOpacity={opacity}
                  strokeWidth={width}
                  strokeDasharray={!isMove && !isEps && edge.isDashed ? '4 3' : undefined}
                  className={isMove || isEps ? 't11-flow' : undefined}
                  markerEnd={marker}
                />
                <text
                  x={edge.lx}
                  y={edge.ly}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight={isMove || isEps ? '700' : '600'}
                  fill={labelColor}
                  opacity={isMove || isEps ? 1 : 0.55}
                  fontFamily="ui-monospace, Consolas, monospace"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {ALL_NODES.map((id) => {
            const pos = NODE_POS[id];
            const isFrom = step.fromNodes.includes(id);
            const isMove = step.moveNodes.includes(id);
            const isEps = step.epsNodes.includes(id);
            const isDashed = id === "X'" || id === "Y'";
            const isAccept = id === 'Y' || id === "Y'";

            let stroke = isDashed ? '#10b981' : 'currentColor';
            let fill = 'rgba(148,163,184,0.10)';
            let strokeWidth = 1.6;
            let textFill = 'currentColor';
            let haloColor: string | null = null;

            if (isMove) {
              stroke = '#f43f5e';
              fill = 'rgba(244,63,94,0.22)';
              strokeWidth = 2.6;
              haloColor = '#f43f5e';
              textFill = '#f43f5e';
            } else if (isEps) {
              stroke = '#f59e0b';
              fill = 'rgba(245,158,11,0.22)';
              strokeWidth = 2.6;
              haloColor = '#f59e0b';
              textFill = '#d97706';
            } else if (isFrom) {
              stroke = '#06b6d4';
              fill = 'rgba(6,182,212,0.20)';
              strokeWidth = 2.5;
              haloColor = '#06b6d4';
              textFill = '#0891b2';
            }

            return (
              <g key={id}>
                {haloColor && (
                  <circle cx={pos.x} cy={pos.y} r={24} fill="none" stroke={haloColor} strokeOpacity={0.35} strokeWidth={2.5} />
                )}
                {id === 'X' && (
                  <line x1={pos.x - 36} y1={pos.y} x2={pos.x - 22} y2={pos.y} stroke="#06b6d4" strokeOpacity={0.5} strokeWidth={1.6} />
                )}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={19}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeDasharray={isDashed && !isMove && !isEps && !isFrom ? '4 3' : undefined}
                />
                {isAccept && (
                  <circle cx={pos.x} cy={pos.y} r={14.5} fill="none" stroke={stroke} strokeWidth={1.2} />
                )}
                <text
                  x={pos.x}
                  y={pos.y + 4}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill={textFill}
                  fontFamily="ui-monospace, Consolas, monospace"
                >
                  {id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Step Explanation Card */}
      <div className="space-y-1 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-[11px] dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
            {step.badge}
          </span>
          <strong className="text-slate-900 dark:text-slate-100">{step.title}</strong>
        </div>
        <div className="grid gap-1 pt-1 text-[10.5px] sm:grid-cols-2">
          <p className="rounded bg-rose-500/10 px-2 py-1 font-mono text-rose-700 dark:text-rose-300">
            ① {step.formulaMove}
          </p>
          <p className="rounded bg-amber-500/10 px-2 py-1 font-mono text-amber-800 dark:text-amber-300">
            ② {step.formulaEps}
          </p>
        </div>
        <p className="pt-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
          → 结果：{step.resultText}
        </p>
        <p className="text-[10.5px] leading-relaxed text-slate-600 dark:text-slate-300">{step.note}</p>
      </div>

      {/* Interactive Subset Construction Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[440px] border-collapse text-left text-[10.5px]">
          <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
            <tr>
              <th className="border-b border-slate-200 px-2.5 py-1.5 font-semibold dark:border-slate-700">状态集 I（点击跳步）</th>
              <th className="border-b border-slate-200 px-2.5 py-1.5 font-semibold dark:border-slate-700">Ia = ε-Closure(move(I, a))</th>
              <th className="border-b border-slate-200 px-2.5 py-1.5 font-semibold dark:border-slate-700">Ib = ε-Closure(move(I, b))</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-950/40">
            {TABLE_ROWS.map((row) => {
              const discovered = stepIdx >= row.iStep;
              const aRevealed = stepIdx >= row.aStep;
              const bRevealed = stepIdx >= row.bStep;
              const activeI = step.rowKey === row.key && step.col === 'I';
              const activeA = step.rowKey === row.key && step.col === 'a';
              const activeB = step.rowKey === row.key && step.col === 'b';
              return (
                <tr key={row.key} className={!discovered ? 'opacity-30' : ''}>
                  <td
                    onClick={() => jumpTo(row.iStep)}
                    className={`cursor-pointer px-2.5 py-1 font-mono transition hover:bg-cyan-500/10 ${
                      activeI ? 'bg-cyan-500/15 font-bold text-cyan-700 dark:text-cyan-300' : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {row.isStart ? '→ ' : ''}
                    {row.key} = {row.set}
                    {row.isAccept && (
                      <span className="ml-1 rounded bg-emerald-500/15 px-1 text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                        终态
                      </span>
                    )}
                  </td>
                  <td
                    onClick={() => jumpTo(row.aStep)}
                    className={`cursor-pointer px-2.5 py-1 font-mono transition hover:bg-rose-500/10 ${
                      activeA ? 'bg-rose-500/15 font-bold text-rose-700 dark:text-rose-300' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {aRevealed ? row.aText : '…'}
                  </td>
                  <td
                    onClick={() => jumpTo(row.bStep)}
                    className={`cursor-pointer px-2.5 py-1 font-mono transition hover:bg-amber-500/10 ${
                      activeB ? 'bg-amber-500/15 font-bold text-amber-800 dark:text-amber-300' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {bRevealed ? row.bText : '…'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
