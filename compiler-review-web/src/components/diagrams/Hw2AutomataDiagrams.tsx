import React from 'react';

interface SvgWrapProps {
  title: string;
  subtitle?: string;
  viewBox: string;
  maxWidth?: string;
  children: React.ReactNode;
}

const SvgWrap: React.FC<SvgWrapProps> = ({
  title,
  subtitle,
  viewBox,
  maxWidth = '640px',
  children,
}) => (
  <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700/80 dark:bg-slate-950/90">
    <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
      <figcaption className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
        {title}
      </figcaption>
      {subtitle && (
        <span className="text-[10px] text-slate-500 dark:text-slate-400">{subtitle}</span>
      )}
    </div>
    <svg
      viewBox={viewBox}
      className="mx-auto block h-auto w-full text-slate-800 dark:text-slate-200"
      style={{ maxWidth }}
      role="img"
      aria-label={title}
    >
      <defs>
        <marker
          id="hw2-arrow"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="currentColor" />
        </marker>
        <marker
          id="hw2-arrow-cyan"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#06b6d4" />
        </marker>
        <marker
          id="hw2-arrow-emerald"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#10b981" />
        </marker>
      </defs>
      {children}
    </svg>
  </figure>
);

const StateNode: React.FC<{
  cx: number;
  cy: number;
  label: string;
  r?: number;
  accept?: boolean;
  start?: boolean;
  accent?: 'default' | 'cyan' | 'emerald' | 'amber' | 'dashed';
}> = ({ cx, cy, label, r = 20, accept, start, accent = 'default' }) => {
  const stroke =
    accent === 'cyan'
      ? '#06b6d4'
      : accent === 'emerald'
        ? '#10b981'
        : accent === 'amber'
          ? '#f59e0b'
          : 'currentColor';
  const fill =
    accent === 'cyan'
      ? 'rgba(6,182,212,0.14)'
      : accent === 'emerald'
        ? 'rgba(16,185,129,0.15)'
        : accent === 'amber'
          ? 'rgba(245,158,11,0.14)'
          : 'rgba(148,163,184,0.10)';
  return (
    <g>
      {start && (
        <line
          x1={cx - r - 30}
          y1={cy}
          x2={cx - r - 3}
          y2={cy}
          stroke="#06b6d4"
          strokeWidth={2}
          markerEnd="url(#hw2-arrow-cyan)"
        />
      )}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={fill}
        stroke={stroke}
        strokeWidth={2}
        strokeDasharray={accent === 'dashed' ? '4 3' : undefined}
      />
      {accept && (
        <circle
          cx={cx}
          cy={cy}
          r={r - 4.5}
          fill="none"
          stroke={accent === 'default' ? '#10b981' : stroke}
          strokeWidth={1.6}
        />
      )}
      <text
        x={cx}
        y={cy + 4.5}
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="700"
        fill="currentColor"
        fontFamily="ui-monospace, Consolas, monospace"
      >
        {label}
      </text>
    </g>
  );
};

const EdgeLabel: React.FC<{ x: number; y: number; text: string; color?: string }> = ({
  x,
  y,
  text,
  color,
}) => (
  <g>
    <rect
      x={x - Math.max(8, text.length * 4.6)}
      y={y - 9}
      width={Math.max(16, text.length * 9.2)}
      height={16}
      rx={4}
      className="fill-white/95 dark:fill-slate-950/95"
    />
    <text
      x={x}
      y={y + 3}
      textAnchor="middle"
      fontSize="11.5"
      fontWeight="700"
      fill={color ?? '#38bdf8'}
      fontFamily="ui-monospace, Consolas, monospace"
    >
      {text}
    </text>
  </g>
);

/** T1(4) 偶数个 0 的 DFA */
export const T1EvenZeroGraph: React.FC = () => (
  <SvgWrap
    title="图 2-36 · T1(4) 状态转换图（接受含偶数个 0 的二进制串）"
    subtitle="双圈 = 终态 · 箭头进入 = 初态"
    viewBox="0 0 360 155"
    maxWidth="400px"
  >
    {/* X 自环 1 */}
    <path
      d="M 105 70 C 90 22, 140 22, 125 70"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      markerEnd="url(#hw2-arrow)"
    />
    <EdgeLabel x={115} y={24} text="1" />

    {/* Y 自环 1 */}
    <path
      d="M 245 70 C 230 22, 280 22, 265 70"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      markerEnd="url(#hw2-arrow)"
    />
    <EdgeLabel x={255} y={24} text="1" />

    {/* X -> Y (0) */}
    <path
      d="M 134 80 Q 185 52 236 80"
      fill="none"
      stroke="#06b6d4"
      strokeWidth={1.8}
      markerEnd="url(#hw2-arrow-cyan)"
    />
    <EdgeLabel x={185} y={60} text="0" color="#06b6d4" />

    {/* Y -> X (0) */}
    <path
      d="M 236 102 Q 185 130 134 102"
      fill="none"
      stroke="#10b981"
      strokeWidth={1.8}
      markerEnd="url(#hw2-arrow-emerald)"
    />
    <EdgeLabel x={185} y={124} text="0" color="#10b981" />

    <StateNode cx={115} cy={90} label="X" start accept accent="emerald" />
    <StateNode cx={255} cy={90} label="Y" />
    <text x={115} y={136} textAnchor="middle" fontSize="10" className="fill-slate-500">
      偶数个 0
    </text>
    <text x={255} y={136} textAnchor="middle" fontSize="10" className="fill-slate-500">
      奇数个 0
    </text>
  </SvgWrap>
);

/** T1(10) DFA aa(a|b)* */
export const T1DoubleAGraph: React.FC = () => (
  <SvgWrap
    title="T1(10) · DFA 状态转换图 → aa(a|b)*"
    subtitle="必须先读两个 a 到 s2，之后 a/b 任意"
    viewBox="0 0 380 120"
    maxWidth="420px"
  >
    <line x1={100} y1={68} x2={176} y2={68} stroke="currentColor" strokeWidth={1.8} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={138} y={56} text="a" />

    <line x1={216} y1={68} x2={288} y2={68} stroke="currentColor" strokeWidth={1.8} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={252} y={56} text="a" />

    <path
      d="M 298 48 C 282 8, 336 8, 320 48"
      fill="none"
      stroke="#10b981"
      strokeWidth={1.8}
      markerEnd="url(#hw2-arrow-emerald)"
    />
    <EdgeLabel x={309} y={16} text="a, b" color="#10b981" />

    <StateNode cx={80} cy={68} label="s0" start />
    <StateNode cx={196} cy={68} label="s1" />
    <StateNode cx={309} cy={68} label="s2" accept accent="emerald" />
  </SvgWrap>
);

/** T4 (ab)*a 与 a(ba)* 等价展开链 */
export const T4EquivalenceGraph: React.FC = () => (
  <SvgWrap
    title="T4 · (ab)*a 与 a(ba)* 生成完全相同的奇数长度串"
    subtitle="b 只能夹在两个 a 之间"
    viewBox="0 0 540 126"
    maxWidth="560px"
  >
    {/* Row 1: (ab)*a */}
    <text x={14} y={38} fontSize="11.5" fontWeight="700" fill="#06b6d4" fontFamily="ui-monospace, Consolas, monospace">
      (ab)*a
    </text>
    <rect x={80} y={20} width={54} height={28} rx={6} fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth={1.4} />
    <text x={107} y={38} textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">ε + a</text>
    <text x={146} y={38} fontSize="11" className="fill-slate-400">→</text>
    <rect x={160} y={20} width={72} height={28} rx={6} fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth={1.4} />
    <text x={196} y={38} textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">ab + a</text>
    <text x={244} y={38} fontSize="11" className="fill-slate-400">→</text>
    <rect x={258} y={20} width={92} height={28} rx={6} fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth={1.4} />
    <text x={304} y={38} textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">abab + a</text>

    {/* Row 2: a(ba)* */}
    <text x={14} y={96} fontSize="11.5" fontWeight="700" fill="#10b981" fontFamily="ui-monospace, Consolas, monospace">
      a(ba)*
    </text>
    <rect x={80} y={78} width={54} height={28} rx={6} fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth={1.4} />
    <text x={107} y={96} textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">a + ε</text>
    <text x={146} y={96} fontSize="11" className="fill-slate-400">→</text>
    <rect x={160} y={78} width={72} height={28} rx={6} fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth={1.4} />
    <text x={196} y={96} textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">a + ba</text>
    <text x={244} y={96} fontSize="11" className="fill-slate-400">→</text>
    <rect x={258} y={78} width={92} height={28} rx={6} fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth={1.4} />
    <text x={304} y={96} textAnchor="middle" fontSize="11" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">a + baba</text>

    {/* Equal results column */}
    <line x1={107} y1={48} x2={107} y2={78} stroke="#64748b" strokeDasharray="3 3" />
    <line x1={196} y1={48} x2={196} y2={78} stroke="#64748b" strokeDasharray="3 3" />
    <line x1={304} y1={48} x2={304} y2={78} stroke="#64748b" strokeDasharray="3 3" />
    <EdgeLabel x={107} y={63} text="a" color="#f59e0b" />
    <EdgeLabel x={196} y={63} text="aba" color="#f59e0b" />
    <EdgeLabel x={304} y={63} text="ababa" color="#f59e0b" />

    <rect x={374} y={32} width={152} height={60} rx={10} fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth={1.4} />
    <text x={450} y={56} textAnchor="middle" fontSize="11" fontWeight="700" fill="#f59e0b">
      L((ab)*a) = L(a(ba)*)
    </text>
    <text x={450} y={76} textAnchor="middle" fontSize="10.5" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">
      {'{ a, aba, ababa, … }'}
    </text>
  </SvgWrap>
);

/** T11 纯净原题图：图 2-37 习题 2.11 的 NFA M（无 X' / Y'，严格对照官方 PDF P15） */
export const T11OriginalNfaGraph: React.FC = () => (
  <SvgWrap
    title="图 2-37 · 原题 NFA M（X 为初态，Y 为终态）"
    subtitle="纯净原图（不含答题时新增的 X' / Y'），已对照官方第 2 章答案 PDF P15 核对"
    viewBox="0 0 540 246"
    maxWidth="600px"
  >
    {/* X -a-> 1 */}
    <line x1={102} y1={104} x2={160} y2={76} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={131} y={82} text="a" />

    {/* X -b-> 2 */}
    <line x1={102} y1={126} x2={162} y2={156} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={131} y={152} text="b" />

    {/* 1 -a-> 2 */}
    <line x1={182} y1={88} x2={182} y2={143} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={196} y={116} text="a" />

    {/* 1 -a-> 3 */}
    <line x1={202} y1={66} x2={282} y2={58} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={240} y={53} text="a" />

    {/* 1 -b-> Y */}
    <line x1={201} y1={74} x2={435} y2={112} stroke="currentColor" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={318} y={87} text="b" />

    {/* 3 self-loop b */}
    <path d="M 293 38 C 280 4, 326 4, 313 38" fill="none" stroke="currentColor" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={303} y={12} text="b" />

    {/* 3 -ε-> Y */}
    <path d="M 322 54 Q 395 56 441 100" fill="none" stroke="#f59e0b" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={388} y={61} text="ε" color="#f59e0b" />

    {/* Y -a-> 3 */}
    <path d="M 436 106 Q 370 88 320 65" fill="none" stroke="#06b6d4" strokeWidth={1.6} markerEnd="url(#hw2-arrow-cyan)" />
    <EdgeLabel x={376} y={84} text="a" color="#06b6d4" />

    {/* 2 -b-> 4 */}
    <line x1={202} y1={164} x2={292} y2={164} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={247} y={154} text="b" />

    {/* 4 -ε-> 2 */}
    <path d="M 294 172 Q 248 192 200 172" fill="none" stroke="#f59e0b" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={247} y={189} text="ε" color="#f59e0b" />

    {/* 4 self-loop a */}
    <path d="M 304 184 C 292 218, 334 218, 322 184" fill="none" stroke="currentColor" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={313} y={214} text="a" />

    {/* 4 -b-> Y */}
    <line x1={332} y1={159} x2={435} y2={122} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={384} y={148} text="b" />

    {/* Y -ε-> 2 */}
    <path d="M 445 133 C 410 236, 240 242, 188 184" fill="none" stroke="#f59e0b" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={390} y={216} text="ε" color="#f59e0b" />

    {/* Nodes */}
    <StateNode cx={82} cy={115} label="X" start />
    <StateNode cx={182} cy={68} label="1" />
    <StateNode cx={182} cy={164} label="2" />
    <StateNode cx={303} cy={56} label="3" />
    <StateNode cx={313} cy={164} label="4" />
    <StateNode cx={456} cy={115} label="Y" accept accent="emerald" />
  </SvgWrap>
);

/** T11 答题第 (1) 步增广图：NFA M（子集法新增虚线 X' / Y' 初终态） */
export const T11NfaGraph: React.FC = () => (
  <SvgWrap
    title="第 1 步 · 增广 NFA M（新增虚线初态 X' 与终态 Y'）"
    subtitle="子集法标准预处理：X' 经 ε 指向 X，Y 经 ε 指向 Y' · 对照官方答案 PDF P16 核对"
    viewBox="0 0 650 250"
    maxWidth="660px"
  >
    {/* X' -ε-> X */}
    <line x1={74} y1={115} x2={122} y2={115} stroke="#06b6d4" strokeWidth={1.6} strokeDasharray="4 3" markerEnd="url(#hw2-arrow-cyan)" />
    <EdgeLabel x={98} y={102} text="ε" color="#06b6d4" />

    {/* X -a-> 1 */}
    <line x1={162} y1={104} x2={220} y2={76} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={191} y={82} text="a" />

    {/* X -b-> 2 */}
    <line x1={162} y1={126} x2={222} y2={156} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={191} y={152} text="b" />

    {/* 1 -a-> 2 */}
    <line x1={242} y1={88} x2={242} y2={143} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={256} y={116} text="a" />

    {/* 1 -a-> 3 */}
    <line x1={262} y1={66} x2={342} y2={58} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={300} y={53} text="a" />

    {/* 1 -b-> Y */}
    <line x1={261} y1={74} x2={495} y2={112} stroke="currentColor" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={378} y={87} text="b" />

    {/* 3 self-loop b */}
    <path d="M 353 38 C 340 4, 386 4, 373 38" fill="none" stroke="currentColor" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={363} y={12} text="b" />

    {/* 3 -ε-> Y */}
    <path d="M 382 54 Q 455 56 501 100" fill="none" stroke="#f59e0b" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={448} y={61} text="ε" color="#f59e0b" />

    {/* Y -a-> 3 */}
    <path d="M 496 106 Q 430 88 380 65" fill="none" stroke="#06b6d4" strokeWidth={1.6} markerEnd="url(#hw2-arrow-cyan)" />
    <EdgeLabel x={436} y={84} text="a" color="#06b6d4" />

    {/* 2 -b-> 4 */}
    <line x1={262} y1={164} x2={352} y2={164} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={307} y={154} text="b" />

    {/* 4 -ε-> 2 */}
    <path d="M 354 172 Q 308 192 260 172" fill="none" stroke="#f59e0b" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={307} y={189} text="ε" color="#f59e0b" />

    {/* 4 self-loop a */}
    <path d="M 364 184 C 352 218, 394 218, 382 184" fill="none" stroke="currentColor" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={373} y={214} text="a" />

    {/* 4 -b-> Y */}
    <line x1={392} y1={159} x2={495} y2={122} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={444} y={148} text="b" />

    {/* Y -ε-> 2 */}
    <path d="M 505 133 C 470 236, 300 242, 248 184" fill="none" stroke="#f59e0b" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={450} y={216} text="ε" color="#f59e0b" />

    {/* Y -ε-> Y' */}
    <line x1={536} y1={115} x2={578} y2={115} stroke="#10b981" strokeWidth={1.6} strokeDasharray="4 3" markerEnd="url(#hw2-arrow-emerald)" />
    <EdgeLabel x={556} y={102} text="ε" color="#10b981" />

    {/* Nodes */}
    <StateNode cx={54} cy={115} label="X'" accent="dashed" />
    <StateNode cx={142} cy={115} label="X" start />
    <StateNode cx={242} cy={68} label="1" />
    <StateNode cx={242} cy={164} label="2" />
    <StateNode cx={363} cy={56} label="3" />
    <StateNode cx={373} cy={164} label="4" />
    <StateNode cx={516} cy={115} label="Y" accept accent="emerald" />
    <StateNode cx={600} cy={115} label="Y'" accept accent="dashed" />
  </SvgWrap>
);

/** T11 答案图：等价 8 状态 DFA M' (S, A, B, C, D, E, F, G) */
export const T11DfaGraph: React.FC = () => (
  <SvgWrap
    title="习题 2.11 答案 · 等价 8 状态 DFA M'（S 为初态，C / D / F / G 为终态）"
    subtitle="双圈状态均为含 Y' 的终态子集 · 对照官方 P23 核对"
    viewBox="0 0 620 296"
    maxWidth="640px"
  >
    {/* S(90,135) -> A(200,82) [a] */}
    <line x1={108} y1={126} x2={182} y2={91} stroke="#06b6d4" strokeWidth={1.7} markerEnd="url(#hw2-arrow-cyan)" />
    <EdgeLabel x={144} y={99} text="a" color="#06b6d4" />
    {/* S -> B(200,192) [b] */}
    <line x1={108} y1={144} x2={182} y2={182} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={144} y={173} text="b" />

    {/* A -> C(345,56) [a] */}
    <line x1={219} y1={78} x2={324} y2={60} stroke="#06b6d4" strokeWidth={1.7} markerEnd="url(#hw2-arrow-cyan)" />
    <EdgeLabel x={270} y={60} text="a" color="#06b6d4" />
    {/* A -> D(345,134) [b] */}
    <line x1={218} y1={91} x2={325} y2={128} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={270} y={120} text="b" />

    {/* B -> E(345,212) [b] */}
    <line x1={220} y1={194} x2={324} y2={210} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={272} y={214} text="b" />

    {/* C self-loop a */}
    <path d="M 335 37 C 322 4, 368 4, 355 37" fill="none" stroke="#06b6d4" strokeWidth={1.6} markerEnd="url(#hw2-arrow-cyan)" />
    <EdgeLabel x={345} y={13} text="a" color="#06b6d4" />
    {/* C -> F(505,82) [b] */}
    <line x1={365} y1={60} x2={484} y2={78} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={425} y={60} text="b" />

    {/* D -> C [a] */}
    <line x1={345} y1={113} x2={345} y2={78} stroke="#06b6d4" strokeWidth={1.7} markerEnd="url(#hw2-arrow-cyan)" />
    <EdgeLabel x={358} y={96} text="a" color="#06b6d4" />
    {/* D -> E [b] */}
    <line x1={345} y1={155} x2={345} y2={190} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={358} y={173} text="b" />

    {/* E self-loop a */}
    <path d="M 335 232 C 322 264, 368 264, 355 232" fill="none" stroke="#06b6d4" strokeWidth={1.6} markerEnd="url(#hw2-arrow-cyan)" />
    <EdgeLabel x={345} y={258} text="a" color="#06b6d4" />
    {/* E -> G(505,192) [b] */}
    <line x1={365} y1={210} x2={484} y2={195} stroke="currentColor" strokeWidth={1.7} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={425} y={214} text="b" />

    {/* F self-loop a,b */}
    <path d="M 523 72 C 562 46, 574 106, 525 89" fill="none" stroke="#10b981" strokeWidth={1.7} markerEnd="url(#hw2-arrow-emerald)" />
    <EdgeLabel x={573} y={80} text="a, b" color="#10b981" />

    {/* G -> F [a] */}
    <line x1={505} y1={171} x2={505} y2={104} stroke="#06b6d4" strokeWidth={1.7} markerEnd="url(#hw2-arrow-cyan)" />
    <EdgeLabel x={491} y={138} text="a" color="#06b6d4" />
    {/* G self-loop b */}
    <path d="M 524 185 C 562 162, 572 220, 524 201" fill="none" stroke="#10b981" strokeWidth={1.7} markerEnd="url(#hw2-arrow-emerald)" />
    <EdgeLabel x={570} y={193} text="b" color="#10b981" />

    {/* Nodes */}
    <StateNode cx={90} cy={135} label="S" start accent="cyan" />
    <StateNode cx={200} cy={82} label="A" />
    <StateNode cx={200} cy={192} label="B" />
    <StateNode cx={345} cy={56} label="C" accept accent="emerald" />
    <StateNode cx={345} cy={134} label="D" accept accent="emerald" />
    <StateNode cx={345} cy={212} label="E" />
    <StateNode cx={505} cy={82} label="F" accept accent="emerald" />
    <StateNode cx={505} cy={192} label="G" accept accent="emerald" />

    {/* Tiny subset legend */}
    <text x={310} y={284} textAnchor="middle" fontSize="10" className="fill-slate-500" fontFamily="ui-monospace, Consolas, monospace">
      S={'{X\',X}'}  A={'{1}'}  B={'{2}'}  C={'{2,3,Y,Y\'}'}  D={'{2,Y,Y\'}'}  E={'{2,4}'}  F={'{2,3,4,Y,Y\'}'}  G={'{2,4,Y,Y\'}'}
    </text>
  </SvgWrap>
);

/** T13(3) 反例图：只需 2 个状态即可接受 {x, y, z} */
export const T13CounterExampleGraph: React.FC = () => (
  <SvgWrap
    title="T13(3) 反例 · 只需 2 个状态就能接受有限集 L={x, y, z}"
    subtitle="打脸“状态数至少为 3+1=4”"
    viewBox="0 0 340 120"
    maxWidth="380px"
  >
    <path d="M 116 50 Q 170 22 224 50" fill="none" stroke="currentColor" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={170} y={32} text="x" />
    <line x1={120} y1={62} x2={218} y2={62} stroke="currentColor" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={170} y={61} text="y" />
    <path d="M 116 74 Q 170 102 224 74" fill="none" stroke="currentColor" strokeWidth={1.6} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={170} y={92} text="z" />
    <StateNode cx={100} cy={62} label="q0" start />
    <StateNode cx={240} cy={62} label="q1" accept accent="emerald" />
  </SvgWrap>
);

/** T14 DFA 00(0|1)* */
export const T14DfaGraph: React.FC = () => (
  <SvgWrap
    title="T14 · DFA 五元组对应状态转换图（以两个 0 开始）"
    subtitle="对应选项 B 图② · C ② 00(0|1)*"
    viewBox="0 0 380 120"
    maxWidth="420px"
  >
    <line x1={100} y1={68} x2={176} y2={68} stroke="currentColor" strokeWidth={1.8} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={138} y={56} text="0" />
    <line x1={216} y1={68} x2={288} y2={68} stroke="currentColor" strokeWidth={1.8} markerEnd="url(#hw2-arrow)" />
    <EdgeLabel x={252} y={56} text="0" />
    <path
      d="M 298 48 C 282 8, 336 8, 320 48"
      fill="none"
      stroke="#10b981"
      strokeWidth={1.8}
      markerEnd="url(#hw2-arrow-emerald)"
    />
    <EdgeLabel x={309} y={16} text="0, 1" color="#10b981" />
    <StateNode cx={80} cy={68} label="q0" start />
    <StateNode cx={196} cy={68} label="q1" />
    <StateNode cx={309} cy={68} label="q2" accept accent="emerald" />
  </SvgWrap>
);

/** T1(6) 为什么 DFA 适用于词法分析（C），而不适用于语法分析（B）？ */
export const T1DfaVsPdaGraph: React.FC = () => (
  <SvgWrap
    title="T1(6) 必记对比 · 为什么 DFA 适用于「C. 词法分析」，搞不定「B. 语法分析」？"
    subtitle="DFA 没有栈，记不住任意深度的括号/块嵌套！"
    viewBox="0 0 640 206"
    maxWidth="660px"
  >
    {/* Left box: DFA for Lexing */}
    <rect x={12} y={14} width={296} height={178} rx={12} fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth={1.5} />
    <text x={28} y={36} fontSize="11.5" fontWeight="700" fill="#10b981">
      ✓ 词法分析（C）→ DFA 完美胜任
    </text>
    <text x={28} y={53} fontSize="10" className="fill-slate-500">
      例：标识符 [a-zA-Z_][a-zA-Z_0-9]*（如 count1）
    </text>
    <line x1={82} y1={124} x2={176} y2={124} stroke="#10b981" strokeWidth={1.8} markerEnd="url(#hw2-arrow-emerald)" />
    <EdgeLabel x={129} y={112} text="字母/_" color="#10b981" />
    <path d="M 188 104 C 174 68, 222 68, 208 104" fill="none" stroke="#10b981" strokeWidth={1.8} markerEnd="url(#hw2-arrow-emerald)" />
    <EdgeLabel x={198} y={78} text="字母/数字/_" color="#10b981" />
    <StateNode cx={64} cy={124} label="s0" r={18} start />
    <StateNode cx={198} cy={124} label="s1" r={18} accept accent="emerald" />
    <text x={160} y={172} textAnchor="middle" fontSize="10.5" fill="currentColor">
      只需 2 个固定状态，不需要数“前面有几个字符”
    </text>

    {/* Right box: Syntax Analysis needs PDA (Stack) */}
    <rect x={332} y={14} width={296} height={178} rx={12} fill="rgba(244,63,94,0.08)" stroke="#f43f5e" strokeWidth={1.5} />
    <text x={348} y={36} fontSize="11.5" fontWeight="700" fill="#f43f5e">
      ✗ 语法分析（B）→ DFA 搞不定，需 PDA(+栈)
    </text>
    <text x={348} y={53} fontSize="10" className="fill-slate-500">
      例：合法括号嵌套 ((())) 或 if {'{ if { ... } }'}
    </text>

    {/* DFA failure mini line */}
    <text x={350} y={84} fontSize="10.5" fontWeight="700" fill="#f43f5e">DFA 有限状态：</text>
    <text x={350} y={101} fontSize="10" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">
      {'( → 1个  (( → 2个  ((( → 3个 … N个？爆！'}
    </text>

    {/* PDA with stack */}
    <text x={350} y={128} fontSize="10.5" fontWeight="700" fill="#06b6d4">PDA / CFG（加一个栈）：</text>
    <rect x={352} y={136} width={104} height={24} rx={5} fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth={1.3} />
    <text x={404} y={152} textAnchor="middle" fontSize="10" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">
      遇 '(' → push
    </text>
    <text x={468} y={152} textAnchor="middle" fontSize="11" className="fill-slate-400">⇄</text>
    <rect x={480} y={136} width={104} height={24} rx={5} fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth={1.3} />
    <text x={532} y={152} textAnchor="middle" fontSize="10" fill="currentColor" fontFamily="ui-monospace, Consolas, monospace">
      遇 ')' → pop
    </text>
  </SvgWrap>
);

/** T1(7) 乔姆斯基谱系（Chomsky Hierarchy）0～3 型文法嵌套包含图 */
export const T1ChomskyHierarchyGraph: React.FC = () => (
  <SvgWrap
    title="T1(7) 核心模型 · 乔姆斯基谱系（Chomsky Hierarchy）嵌套套娃图"
    subtitle="数字越小 → 限制越少 → 表达能力越强；数字越大 → 限制越多 → 构造越简单、跑得越快"
    viewBox="0 0 640 286"
    maxWidth="680px"
  >
    {/* Type 0 */}
    <rect x={16} y={12} width={608} height={224} rx={16} fill="rgba(148,163,184,0.10)" stroke="#94a3b8" strokeWidth={1.6} />
    <text x={32} y={33} fontSize="11.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
      0 型文法 · 短语结构文法（PSG / 无限制文法）
    </text>
    <text x={608} y={33} textAnchor="end" fontSize="10.5" className="fill-slate-500 dark:fill-slate-400">
      等价：图灵机（TM）· 递归可枚举语言
    </text>

    {/* Type 1 */}
    <rect x={44} y={46} width={552} height={176} rx={14} fill="rgba(139,92,246,0.10)" stroke="#8b5cf6" strokeWidth={1.6} />
    <text x={60} y={67} fontSize="11.5" fontWeight="700" fill="#8b5cf6">
      1 型文法 · 上下文有关文法（CSG）
    </text>
    <text x={580} y={67} textAnchor="end" fontSize="10.5" className="fill-violet-500/90 dark:fill-violet-300/90">
      等价：线性界限自动机（LBA）· |α| ≤ |β|
    </text>

    {/* Type 2 */}
    <rect x={76} y={80} width={488} height={128} rx={12} fill="rgba(6,182,212,0.11)" stroke="#06b6d4" strokeWidth={1.7} />
    <text x={92} y={101} fontSize="11.5" fontWeight="700" fill="#06b6d4">
      2 型文法 · 上下文无关文法（CFG）
    </text>
    <text x={548} y={101} textAnchor="end" fontSize="10.5" className="fill-cyan-600 dark:fill-cyan-300">
      等价：下推自动机（PDA = FA + 栈）· 语法分析
    </text>

    {/* Type 3 */}
    <rect x={112} y={116} width={416} height={76} rx={10} fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth={2} />
    <text x={320} y={140} textAnchor="middle" fontSize="12" fontWeight="700" fill="#10b981">
      3 型文法 · 正则文法（RG） / 正规式（RE）
    </text>
    <text x={320} y={159} textAnchor="middle" fontSize="10.5" fill="currentColor">
      等价：有限自动机（DFA / NFA）· 词法分析（标识符 / 数字）
    </text>
    <text x={320} y={177} textAnchor="middle" fontSize="10" className="fill-emerald-600 dark:fill-emerald-300" fontFamily="ui-monospace, Consolas, monospace">
      反例：aⁿbⁿ / 嵌套括号 ((())) → 3 型写不出，需 2 型（S → aSb | ε）
    </text>

    {/* Bottom summary bar */}
    <rect x={16} y={248} width={608} height={28} rx={8} fill="rgba(244,63,94,0.09)" stroke="rgba(244,63,94,0.45)" strokeWidth={1.2} />
    <text x={320} y={266} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#f43f5e">
      真子集链：3型（正则）⊂ 2型（CFG）⊂ 1型（CSG）⊂ 0型（PSG）  |  C 项说“正则强于 CFG”，正好说反！
    </text>
  </SvgWrap>
);

/** T14 原题 B 项供选择的 4 张状态转换图（①/②/③/④），严格对照第 2 讲 PDF P173 */
const MiniT14Option: React.FC<{
  ox: number;
  oy: number;
  badge: string;
  q0ToQ2?: string;
  q1ToQ2: string;
}> = ({ ox, oy, badge, q0ToQ2, q1ToQ2 }) => {
  const q0x = ox + 86;
  const q0y = oy + 42;
  const q1x = ox + 196;
  const q1y = oy + 42;
  const q2x = ox + 141;
  const q2y = oy + 104;
  return (
    <g>
      <rect x={ox + 6} y={oy + 6} width={256} height={148} rx={10} fill="rgba(148,163,184,0.06)" stroke="rgba(148,163,184,0.35)" strokeWidth={1.2} />
      <text x={ox + 22} y={oy + 29} fontSize="13" fontWeight="700" fill="currentColor">
        {badge}
      </text>

      {/* q0 -0-> q1 */}
      <line x1={q0x + 17} y1={q0y} x2={q1x - 19} y2={q1y} stroke="currentColor" strokeWidth={1.5} markerEnd="url(#hw2-arrow)" />
      <EdgeLabel x={(q0x + q1x) / 2} y={q0y - 9} text="0" />

      {/* optional q0 -> q2 */}
      {q0ToQ2 && (
        <>
          <line x1={q0x + 11} y1={q0y + 13} x2={q2x - 14} y2={q2y - 13} stroke="currentColor" strokeWidth={1.5} markerEnd="url(#hw2-arrow)" />
          <EdgeLabel x={q0x + 15} y={q0y + 42} text={q0ToQ2} />
        </>
      )}

      {/* q1 -> q2 */}
      <line x1={q1x - 11} y1={q1y + 13} x2={q2x + 14} y2={q2y - 13} stroke="currentColor" strokeWidth={1.5} markerEnd="url(#hw2-arrow)" />
      <EdgeLabel x={q1x - 15} y={q1y + 42} text={q1ToQ2} />

      {/* q2 self-loop 0,1 */}
      <path d={`M ${q2x - 9} ${q2y + 16} C ${q2x - 20} ${q2y + 44}, ${q2x + 20} ${q2y + 44}, ${q2x + 9} ${q2y + 16}`} fill="none" stroke="currentColor" strokeWidth={1.4} markerEnd="url(#hw2-arrow)" />
      <EdgeLabel x={q2x} y={q2y + 46} text="0, 1" />

      {/* nodes */}
      <StateNode cx={q0x} cy={q0y} label="q0" r={16} start />
      <StateNode cx={q1x} cy={q1y} label="q1" r={16} />
      <StateNode cx={q2x} cy={q2y} label="q2" r={16} accept />
    </g>
  );
};

export const T14OptionsGridGraph: React.FC = () => (
  <SvgWrap
    title="T14 原题选项 B · 供选择的 4 张状态转换图（① / ② / ③ / ④）"
    subtitle="对照第 2 讲 PDF P173 复刻 · 根据题目 δ 定义逐条核对选出唯一正确的图"
    viewBox="0 0 560 326"
    maxWidth="620px"
  >
    <MiniT14Option ox={10} oy={2} badge="①" q0ToQ2="0" q1ToQ2="1" />
    <MiniT14Option ox={282} oy={2} badge="②" q1ToQ2="0" />
    <MiniT14Option ox={10} oy={164} badge="③" q0ToQ2="1" q1ToQ2="0" />
    <MiniT14Option ox={282} oy={164} badge="④" q1ToQ2="1" />
  </SvgWrap>
);
