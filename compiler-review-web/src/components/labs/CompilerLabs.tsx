import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { ChapterId } from '../../data/chapters';
import { Ll1Simulator, LrSimulator } from './ParsingLabs';

/* Ch01：6 阶段编译流水线实时演示 */
const Ch01PipelineLab: React.FC = () => {
  const [stage, setStage] = useState(0);
  const stages = [
    { name: '① 词法分析', out: '(id, a)  (=)  (id, b)  (+)  (id, c)  (*)  (num, 2)  (;)', note: '把字符流切成一个个 Token 二元组，过滤空格与注释。' },
    { name: '② 语法分析', out: 'Assign(a, Add(b, Mul(c, 2)))', note: '按 CFG 构造抽象语法树（* 优先级高于 +）。' },
    { name: '③ 语义分析', out: '查符号表：a,b,c 均已声明且为 int → 类型检查通过 ✅', note: '查类型相容性、作用域唯一性、控制流合法性。' },
    { name: '④ 中间代码', out: '(*, c, 2, T1)  |  (+, b, T1, T2)  |  (=, T2, , a)', note: '生成与机器无关的四元式，解耦前后端（n+m）。' },
    { name: '⑤ 代码优化', out: '(<<, c, 1, T1)  |  (+, b, T1, T2)  |  (=, T2, , a)', note: '强度削弱：把乘 2 替换为更快的左移 1 位！' },
    { name: '⑥ 目标代码', out: 'MOV AX, c ; SHL AX, 1 ; ADD AX, b ; MOV a, AX', note: '分配寄存器，输出 80x86 汇编目标指令。' },
  ];
  return (
    <div className="space-y-3 rounded-2xl border border-cyan-200/80 bg-cyan-50/40 p-4 dark:border-cyan-900/60 dark:bg-cyan-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-900 dark:text-white">
          交互实验 · 一行 <code>a = b + c * 2;</code> 走完编译 6 大阶段
        </span>
        <span className="rounded bg-cyan-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">n×m → n+m</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {stages.map((s, i) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setStage(i)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
              stage === i ? 'bg-cyan-600 text-white' : 'bg-white text-slate-600 hover:bg-cyan-100 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-white bg-slate-950 p-3 font-mono text-xs text-emerald-300">
        {stages[stage].out}
      </div>
      <div className="text-xs text-slate-700 dark:text-slate-300">
        <strong>作用：</strong>{stages[stage].note}
      </div>
    </div>
  );
};

/* Ch02：正则式等价检验器（内置样题 8） */
const Ch02RegexLab: React.FC = () => {
  const [str, setStr] = useState('ababa');
  const r1 = /^(ab)*a$/;
  const r2 = /^a(ba)*$/;
  const m1 = r1.test(str);
  const m2 = r2.test(str);
  return (
    <div className="space-y-3 rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/20">
      <div className="text-xs font-bold text-slate-900 dark:text-white">
        交互实验 · 样题 8 正规式等价验证：<code>(ab)*a</code> vs <code>a(ba)*</code>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={str}
          onChange={(e) => setStr(e.target.value)}
          placeholder="输入测试串，如 a / aba / abab"
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        {['a', 'aba', 'ababa', 'ab', 'ba', 'aa'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStr(s)}
            className="rounded bg-white px-2 py-1 font-mono text-[11px] text-slate-700 hover:bg-indigo-100 dark:bg-slate-800 dark:text-slate-200"
          >
            {s}
          </button>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2 font-mono text-xs">
        <div className={`rounded-xl border p-2.5 ${m1 ? 'border-emerald-400 bg-emerald-50/80 dark:bg-emerald-950/40' : 'border-rose-300 bg-rose-50/70 dark:bg-rose-950/35'}`}>
          <code>^(ab)*a$</code> 匹配 &quot;{str}&quot;：<strong>{m1 ? '✅ 接受' : '❌ 拒绝'}</strong>
        </div>
        <div className={`rounded-xl border p-2.5 ${m2 ? 'border-emerald-400 bg-emerald-50/80 dark:bg-emerald-950/40' : 'border-rose-300 bg-rose-50/70 dark:bg-rose-950/35'}`}>
          <code>^a(ba)*$</code> 匹配 &quot;{str}&quot;：<strong>{m2 ? '✅ 接受' : '❌ 拒绝'}</strong>
        </div>
      </div>
      <div className="text-[11px] text-slate-600 dark:text-slate-400">
        试遍所有样本你会发现两者判定结果<strong>永远一致</strong>——均只接受以 a 开头结尾、ab 交替的奇数长串！
      </div>
    </div>
  );
};

/* Ch04：符号表作用域与静态语义错误检查 */
const Ch04ScopeLab: React.FC = () => {
  const [step, setStep] = useState(0);
  const cases = [
    { line: 'int x = 1; int y = 2;', table: '[全局] x:int, y:int', err: '无错误 ✅' },
    { line: '{ float x = 3.5;  // 内层遮蔽外层 x', table: '[全局] y:int | [块1] x:float', err: '合法：内层 x 屏蔽外层 int x ✅' },
    { line: '  int x = 9; // 同块重复声明', table: '[全局] y:int | [块1] x:float', err: '❌ 静态语义错误（唯一性检查）：同一作用域重复定义 x' },
    { line: '  z = x + "hi"; // 未声明 & 类型不符', table: '[全局] y:int | [块1] x:float', err: '❌ 静态语义错误：z 未声明；float 不能与 string 相加' },
    { line: '  break; // 不在循环体内', table: '[全局] y:int | [块1] x:float', err: '❌ 静态语义错误（控制流检查）：break 必须在循环内' },
  ];
  return (
    <div className="space-y-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-900 dark:text-white">交互实验 · 嵌套作用域符号表 &amp; 静态语义检查</span>
        <div className="flex gap-1">
          {cases.map((_, i) => (
            <button key={i} type="button" onClick={() => setStep(i)} className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${step === i ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
              L{i + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-sky-300">{cases[step].line}</div>
      <div className="grid gap-2 sm:grid-cols-2 text-xs">
        <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900"><strong>当前栈式符号表：</strong><code>{cases[step].table}</code></div>
        <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900"><strong>检查结论：</strong>{cases[step].err}</div>
      </div>
    </div>
  );
};

/* Ch05：官方样题 4 & 5 逆波兰式栈演算器 */
const RPN_DEMO = {
  s4: {
    label: '样题 4：-a+b*(-c+d) → a@bc@d+*+',
    steps: [
      { tok: '-c', res: 'c@', note: '单目负号统一记作 @，放在操作数后面' },
      { tok: '-c + d', res: 'c@d+', note: '右操作数 d 接上，二元 + 放后面' },
      { tok: 'b * (-c+d)', res: 'bc@d+*', note: '乘号优先级高于外层 +' },
      { tok: '-a', res: 'a@', note: '左半部分单目取负' },
      { tok: '合并', res: 'a@bc@d+*+', note: '最终把外层 + 放末尾，括号全部消失！' },
    ],
  },
  s5: {
    label: '样题 5：ab+cde3-/+8*+ → 复原中缀',
    steps: [
      { tok: 'a b +', res: '(a+b)', note: '遇 + 弹出栈顶 b 和 a' },
      { tok: 'e 3 -', res: '(e-3)', note: '遇 - 弹出 3 和 e' },
      { tok: 'd (e-3) /', res: 'd/(e-3)', note: '遇 / 弹出 (e-3) 和 d' },
      { tok: 'c d/(e-3) +', res: 'c+d/(e-3)', note: '遇 + 弹出' },
      { tok: '… 8 *', res: '(c+d/(e-3))*8', note: '遇 * 加上外括号保优先级' },
      { tok: '最后 +', res: '(a+b)+(c+d/(e-3))*8', note: '✅ 完美复原中缀表达式！' },
    ],
  },
} as const;

const Ch05RpnLab: React.FC = () => {
  const [mode, setMode] = useState<'s4' | 's5'>('s4');
  const [idx, setIdx] = useState(0);
  const demo = RPN_DEMO[mode];
  const cur = demo.steps[idx] ?? demo.steps[0];
  return (
    <div className="space-y-3 rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg bg-white p-0.5 text-[11px] dark:bg-slate-900">
          <button type="button" onClick={() => { setMode('s4'); setIdx(0); }} className={`rounded-md px-2.5 py-1 font-semibold ${mode === 's4' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-300'}`}>样题 4：中缀→后缀</button>
          <button type="button" onClick={() => { setMode('s5'); setIdx(0); }} className={`rounded-md px-2.5 py-1 font-semibold ${mode === 's5' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-300'}`}>样题 5：后缀→中缀</button>
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="rounded border border-slate-200 bg-white p-1 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800"><ChevronLeft className="h-3.5 w-3.5" /></button>
          <span className="px-1.5 font-mono text-xs">{idx + 1}/{demo.steps.length}</span>
          <button type="button" onClick={() => setIdx((i) => Math.min(demo.steps.length - 1, i + 1))} disabled={idx === demo.steps.length - 1} className="rounded bg-amber-600 p-1 text-white disabled:opacity-40"><ChevronRight className="h-3.5 w-3.5" /></button>
        </div>
      </div>
      <div className="text-xs font-bold text-slate-900 dark:text-white">{demo.label}</div>
      <div className="grid gap-2 sm:grid-cols-2 font-mono text-xs">
        <div className="rounded-xl bg-white/95 p-3 dark:bg-slate-950/70">
          <div className="font-sans text-[10px] text-slate-500">当前子步</div>
          <div className="mt-1 font-bold text-amber-700 dark:text-amber-300">{cur.tok}</div>
        </div>
        <div className="rounded-xl bg-slate-950 p-3 text-emerald-300">
          <div className="font-sans text-[10px] text-slate-400">当前生成结果</div>
          <div className="mt-1 font-bold">{cur.res}</div>
        </div>
      </div>
      <div className="text-xs text-slate-600 dark:text-slate-300">💡 {cur.note}</div>
    </div>
  );
};

/* Ch06：运行时活动记录（栈帧）展示 */
const Ch06FrameLab: React.FC = () => {
  const [depth, setDepth] = useState(2);
  const frames = [
    { name: 'main()', body: '局部变量: a=5 | 静态区全局共享' },
    { name: 'fact(3)', body: '参数 n=3 | 返回地址→main | 控制链→main' },
    { name: 'fact(2)', body: '参数 n=2 | 返回地址→fact(3) | 控制链→fact(3)' },
  ];
  return (
    <div className="space-y-3 rounded-2xl border border-purple-200/80 bg-purple-50/40 p-4 dark:border-purple-900/60 dark:bg-purple-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-900 dark:text-white">交互实验 · 递归调用栈式活动记录（Stack Frame）</span>
        <div className="flex gap-1">
          <button type="button" onClick={() => setDepth((d) => Math.max(1, d - 1))} className="rounded bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">出栈 return</button>
          <button type="button" onClick={() => setDepth((d) => Math.min(3, d + 1))} className="rounded bg-purple-600 px-2.5 py-1 text-[11px] font-semibold text-white">压栈调用</button>
        </div>
      </div>
      <div className="flex flex-col-reverse gap-1.5">
        {frames.slice(0, depth).map((f, i) => (
          <div key={f.name} className={`rounded-xl border-2 px-3 py-2 font-mono text-xs ${i === depth - 1 ? 'border-purple-500 bg-white shadow-sm dark:bg-slate-950' : 'border-purple-200 bg-white/70 opacity-80 dark:border-purple-900 dark:bg-slate-950/50'}`}>
            <div className="flex items-center justify-between">
              <strong className="text-purple-700 dark:text-purple-300">{f.name}</strong>
              {i === depth - 1 && <span className="rounded bg-purple-600 px-1.5 py-0.5 text-[10px] text-white">栈顶 SP</span>}
            </div>
            <div className="mt-0.5 font-sans text-[11px] text-slate-600 dark:text-slate-300">{f.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* Ch07：官方样题 6 基本块 B1–B5 + SVG 程序流图（CFG） */
const Ch07CfgLab: React.FC = () => (
  <div className="space-y-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
    <div className="flex items-center gap-2">
      <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">样题 6</span>
      <span className="text-xs font-bold text-slate-900 dark:text-white">官方样题划分出的 5 个基本块（B1–B5）与 SVG 程序流图（含回边循环）</span>
    </div>
    <div className="grid gap-3 md:grid-cols-[1.2fr_1fr]">
      <div className="grid gap-1.5 sm:grid-cols-2 font-mono text-[10px]">
        {[
          { id: 'B1', code: 'read(A,B); F=1; C=A*A; D=B*B; if C<D goto L1' },
          { id: 'B2', code: 'E=A*A; F=F+1; E=E+F; write(E); halt' },
          { id: 'B3', code: 'L1: E=B*B; F=F+2; E=E+F; write(E); if E>100 goto L2' },
          { id: 'B4', code: 'halt' },
          { id: 'B5', code: 'L2: F=F-1; goto L1  (回边 → B3!)' },
        ].map((b) => (
          <div key={b.id} className={`rounded-lg border p-2 ${b.id === 'B3' || b.id === 'B5' ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/35' : 'border-white bg-white/90 dark:border-slate-800 dark:bg-slate-950/60'}`}>
            <div className="font-bold text-emerald-700 dark:text-emerald-300">{b.id}</div>
            <div className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">{b.code}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center rounded-xl border border-white bg-white/95 p-2 dark:border-slate-800 dark:bg-slate-950/70">
        <svg viewBox="0 0 280 185" className="w-full max-w-[260px] text-[11px] font-bold">
          <defs>
            <marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 z" fill="#64748b" />
            </marker>
            <marker id="arrHot" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 z" fill="#f59e0b" />
            </marker>
          </defs>
          <line x1="120" y1="36" x2="72" y2="72" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arr)" />
          <line x1="150" y1="36" x2="198" y2="72" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arr)" />
          <line x1="190" y1="104" x2="145" y2="140" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arr)" />
          <line x1="212" y1="104" x2="225" y2="140" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arr)" />
          {/* 回边 B5 -> B3 */}
          <path d="M 250 156 Q 272 120 232 90" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="4 2" markerEnd="url(#arrHot)" />
          <text x="260" y="122" className="fill-amber-600 text-[9px]">回边</text>

          {[
            { id: 'B1', x: 105, y: 8, f: '#0284c7' },
            { id: 'B2', x: 35, y: 74, f: '#475569' },
            { id: 'B3', x: 172, y: 74, f: '#d97706' },
            { id: 'B4', x: 105, y: 142, f: '#475569' },
            { id: 'B5', x: 196, y: 142, f: '#d97706' },
          ].map((n) => (
            <g key={n.id}>
              <rect x={n.x} y={n.y} width="54" height="28" rx="8" fill={n.f} />
              <text x={n.x + 27} y={n.y + 18} textAnchor="middle" fill="#fff">{n.id}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  </div>
);

/* Ch08：官方样题 7 四元式 → 80x86 汇编逐行追踪器 */
const ASM_TRACE = [
  { asm: 'MOV AX, A', ax: 'A', bx: '-', dx: '-', note: '把 A 装入 AX' },
  { asm: 'SUB AX, B', ax: 'A-B (=T)', bx: '-', dx: '-', note: '计算 T = A - B' },
  { asm: 'MOV BX, AX', ax: 'T', bx: 'T', dx: '-', note: '暂存 T 到 BX（腾出 AX 给下句）' },
  { asm: 'MOV AX, C', ax: 'C', bx: 'T', dx: '-', note: '装入 C' },
  { asm: 'ADD AX, D', ax: 'C+D (=S)', bx: 'T', dx: '-', note: '计算 S = C + D' },
  { asm: 'MOV S, AX', ax: 'S', bx: 'T', dx: '-', note: '寄存器不够了，把 S 溢出存回内存' },
  { asm: 'MOV AX, E', ax: 'E', bx: 'T', dx: '-', note: '装入 E' },
  { asm: 'SUB AX, F', ax: 'E-F (=W)', bx: 'T', dx: '-', note: '计算 W = E - F' },
  { asm: 'XOR DX, DX', ax: 'W', bx: 'T', dx: '0', note: '★必写！DIV 前把 DX 清零防溢出' },
  { asm: 'DIV BX', ax: 'W/T (=U)', bx: 'T', dx: '余数', note: 'DX:AX / BX → 商在 AX' },
  { asm: 'MUL S', ax: 'U*S (=V)', bx: 'T', dx: '高位', note: 'AX * S → 结果低位在 AX' },
  { asm: 'MOV V, AX', ax: 'V', bx: 'T', dx: '高位', note: '✅ V 是出口活跃变量，写回内存！' },
];

const Ch08AsmLab: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const cur = ASM_TRACE[idx];
  return (
    <div className="space-y-3 rounded-2xl border border-rose-200/80 bg-rose-50/40 p-4 dark:border-rose-900/60 dark:bg-rose-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Cpu className="h-3 w-3" /> 样题 7 · 80x86 步进追踪
          </span>
          <span className="text-xs font-bold text-slate-900 dark:text-white">T=A-B, S=C+D, W=E-F, U=W/T, V=U*S</span>
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="rounded border border-slate-200 bg-white p-1 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800"><ChevronLeft className="h-3.5 w-3.5" /></button>
          <span className="px-1.5 font-mono text-xs">{idx + 1}/{ASM_TRACE.length}</span>
          <button type="button" onClick={() => setIdx((i) => Math.min(ASM_TRACE.length - 1, i + 1))} disabled={idx === ASM_TRACE.length - 1} className="rounded bg-rose-600 p-1 text-white disabled:opacity-40"><ChevronRight className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => setIdx(0)} className="rounded border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800"><RotateCcw className="h-3.5 w-3.5" /></button>
        </div>
      </div>
      <div className="grid gap-2 md:grid-cols-[1.2fr_1fr]">
        <div className="max-h-56 overflow-y-auto rounded-xl bg-slate-950 p-2.5 font-mono text-[11px]">
          {ASM_TRACE.map((row, i) => (
            <div
              key={row.asm}
              onClick={() => setIdx(i)}
              className={`cursor-pointer rounded px-2 py-0.5 transition ${
                i === idx ? 'bg-rose-600 font-bold text-white' : i < idx ? 'text-emerald-300/80' : 'text-slate-400 hover:text-white'
              }`}
            >
              {String(i + 1).padStart(2, '0')}. {row.asm}
            </div>
          ))}
        </div>
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
            <div className="rounded-lg bg-white p-2 shadow-2xs dark:bg-slate-900"><div className="text-[10px] text-slate-500">AX</div><div className="font-bold text-sky-600 dark:text-sky-400">{cur.ax}</div></div>
            <div className="rounded-lg bg-white p-2 shadow-2xs dark:bg-slate-900"><div className="text-[10px] text-slate-500">BX</div><div className="font-bold text-indigo-600 dark:text-indigo-400">{cur.bx}</div></div>
            <div className="rounded-lg bg-white p-2 shadow-2xs dark:bg-slate-900"><div className="text-[10px] text-slate-500">DX</div><div className="font-bold text-amber-600 dark:text-amber-400">{cur.dx}</div></div>
          </div>
          <div className="rounded-xl border border-rose-200 bg-white/95 p-3 dark:border-rose-900 dark:bg-slate-950/70">
            <div className="font-bold text-rose-700 dark:text-rose-300">寄存器描述说明</div>
            <p className="mt-1 text-slate-700 dark:text-slate-300">{cur.note}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ChapterLab: React.FC<{ chapterId: ChapterId }> = ({ chapterId }) => {
  switch (chapterId) {
    case 'ch01':
      return <Ch01PipelineLab />;
    case 'ch02':
      return <Ch02RegexLab />;
    case 'ch03':
      return (
        <div className="space-y-4">
          <Ll1Simulator />
          <LrSimulator />
        </div>
      );
    case 'ch04':
      return <Ch04ScopeLab />;
    case 'ch05':
      return <Ch05RpnLab />;
    case 'ch06':
      return <Ch06FrameLab />;
    case 'ch07':
      return <Ch07CfgLab />;
    case 'ch08':
      return <Ch08AsmLab />;
  }
};

export { ArrowRight, Layers, Sparkles };
