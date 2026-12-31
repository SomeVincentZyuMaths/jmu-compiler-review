import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

interface BlankGroup {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  label: string;
  options: { id: string; text: string }[];
  correctId: string;
}

interface ClozeConfig {
  badge: string;
  segments: (string | { blank: 'A' | 'B' | 'C' | 'D' | 'E' })[];
  blanks: BlankGroup[];
}

const T45_1_CONFIG: ClozeConfig = {
  badge: '互动填空选择 · T45(1)（点击选项填入对应空位，即时判对错）',
  segments: [
    '在编译程序中，语法分析分为自顶向下分析和自底向上分析两类。',
    { blank: 'A' },
    ' 和 LL(1) 分析法属于自顶向下分析；',
    { blank: 'B' },
    ' 和 LR 分析法属于自底向上分析。自顶向下分析试图为输入符号串构造一个 ',
    { blank: 'C' },
    '；自底向上分析试图为输入符号串构造一个 ',
    { blank: 'D' },
    '。采用自顶向下分析方法时，要求文法中不含有 ',
    { blank: 'E' },
    '。',
  ],
  blanks: [
    {
      key: 'A',
      label: 'A（自顶向下）',
      options: [
        { id: '①', text: '深度分析法' },
        { id: '②', text: '宽度优先分析法' },
        { id: '③', text: '算符优先分析法' },
        { id: '④', text: '递归子程序分析法' },
      ],
      correctId: '④',
    },
    {
      key: 'B',
      label: 'B（自底向上）',
      options: [
        { id: '①', text: '深度分析法' },
        { id: '②', text: '宽度优先分析法' },
        { id: '③', text: '算符优先分析法' },
        { id: '④', text: '递归子程序分析法' },
      ],
      correctId: '③',
    },
    {
      key: 'C',
      label: 'C（自顶向下构造）',
      options: [
        { id: '①', text: '语法树' },
        { id: '②', text: '有向无环图' },
        { id: '③', text: '最左推导' },
        { id: '④', text: '最右推导' },
      ],
      correctId: '③',
    },
    {
      key: 'D',
      label: 'D（自底向上构造）',
      options: [
        { id: '①', text: '语法树' },
        { id: '②', text: '有向无环图' },
        { id: '③', text: '最左推导' },
        { id: '④', text: '最右推导' },
      ],
      correctId: '④',
    },
    {
      key: 'E',
      label: 'E（文法不含）',
      options: [
        { id: '①', text: '右递归' },
        { id: '②', text: '左递归' },
        { id: '③', text: '直接右递归' },
        { id: '④', text: '直接左递归' },
      ],
      correctId: '②',
    },
  ],
};

const T45_2_CONFIG: ClozeConfig = {
  badge: '互动填空选择 · T45(2)（点击选项填入对应空位，即时判对错）',
  segments: [
    '自底向上语法分析采用 ',
    { blank: 'A' },
    ' 分析法，常用的是算符优先分析法和 LR 分析法。LR 分析法是寻找右句型的 ',
    { blank: 'B' },
    '；而算符优先分析法是寻找右句型的 ',
    { blank: 'C' },
    '。LR 分析法中分析能力最强的是 ',
    { blank: 'D' },
    '；分析能力最弱的是 ',
    { blank: 'E' },
    '。',
  ],
  blanks: [
    {
      key: 'A',
      label: 'A（分析法）',
      options: [
        { id: '①', text: '递归' },
        { id: '②', text: '回溯' },
        { id: '③', text: '枚举' },
        { id: '④', text: '移进-归约' },
      ],
      correctId: '④',
    },
    {
      key: 'B',
      label: 'B（LR 寻找）',
      options: [
        { id: '①', text: '短语' },
        { id: '②', text: '素短语' },
        { id: '③', text: '最左素短语' },
        { id: '④', text: '句柄' },
      ],
      correctId: '④',
    },
    {
      key: 'C',
      label: 'C（算符优先寻找）',
      options: [
        { id: '①', text: '短语' },
        { id: '②', text: '素短语' },
        { id: '③', text: '最左素短语' },
        { id: '④', text: '句柄' },
      ],
      correctId: '③',
    },
    {
      key: 'D',
      label: 'D（能力最强）',
      options: [
        { id: '①', text: 'SLR(1)' },
        { id: '②', text: 'LR(0)' },
        { id: '③', text: 'LR(1)' },
        { id: '④', text: 'LALR(1)' },
      ],
      correctId: '③',
    },
    {
      key: 'E',
      label: 'E（能力最弱）',
      options: [
        { id: '①', text: 'SLR(1)' },
        { id: '②', text: 'LR(0)' },
        { id: '③', text: 'LR(1)' },
        { id: '④', text: 'LALR(1)' },
      ],
      correctId: '②',
    },
  ],
};

const ClozeQuizView: React.FC<{ config: ClozeConfig }> = ({ config }) => {
  const [picks, setPicks] = useState<Partial<Record<'A' | 'B' | 'C' | 'D' | 'E', string>>>({});

  const correctCount = config.blanks.filter((b) => picks[b.key] === b.correctId).length;
  const allDone = correctCount === config.blanks.length;

  return (
    <div className="mt-2.5 space-y-3 rounded-xl border border-indigo-500/30 bg-white/95 p-3.5 shadow-sm dark:bg-slate-950/75">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10.5px] font-bold text-indigo-700 dark:text-indigo-300">
          {config.badge}
        </span>
        <div className="flex items-center gap-2">
          <span
            className={`font-mono text-[11px] font-bold ${
              allDone ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {allDone ? `✓ 全部答对 (${correctCount}/5)` : `已对 ${correctCount}/5`}
          </span>
          <button
            type="button"
            onClick={() => setPicks({})}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10.5px] text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            <RotateCcw className="h-3 w-3" />
            重置
          </button>
        </div>
      </div>

      {/* Stem with inline live blank slots */}
      <p className="rounded-lg border border-slate-200 bg-slate-50/80 p-3 text-xs leading-loose text-slate-800 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
        {config.segments.map((seg, idx) => {
          if (typeof seg === 'string') return <React.Fragment key={idx}>{seg}</React.Fragment>;
          const b = config.blanks.find((x) => x.key === seg.blank)!;
          const pickedId = picks[seg.blank];
          const pickedOpt = b.options.find((o) => o.id === pickedId);
          const isOk = pickedId === b.correctId;
          return (
            <span
              key={idx}
              className={`mx-0.5 inline-flex items-center gap-1 rounded-md border-b-2 px-2 py-0.5 font-semibold transition-all ${
                !pickedId
                  ? 'border-indigo-400 bg-indigo-500/10 font-mono text-indigo-700 dark:text-indigo-300'
                  : isOk
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
              }`}
            >
              <span>{pickedOpt ? `${pickedOpt.id}${pickedOpt.text}` : ` ${seg.blank} `}</span>
              {pickedId && (isOk ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />)}
            </span>
          );
        })}
      </p>

      {/* Option rows grouped by blank */}
      <div className="space-y-1.5">
        {config.blanks.map((b) => {
          const pickedId = picks[b.key];
          return (
            <div
              key={b.key}
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200/70 bg-slate-50/50 px-2.5 py-1.5 dark:border-slate-800/80 dark:bg-slate-900/40"
            >
              <span className="min-w-[116px] text-[10.5px] font-bold text-slate-700 dark:text-slate-200">
                {b.label}：
              </span>
              <div className="flex flex-wrap gap-1.5">
                {b.options.map((opt) => {
                  const selected = pickedId === opt.id;
                  const isOk = selected && opt.id === b.correctId;
                  const isBad = selected && opt.id !== b.correctId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPicks((prev) => ({ ...prev, [b.key]: opt.id }))}
                      className={`rounded-md border px-2 py-0.5 text-[10.5px] font-medium transition ${
                        isOk
                          ? 'border-emerald-500 bg-emerald-600 font-bold text-white'
                          : isBad
                            ? 'border-rose-500 bg-rose-600 font-bold text-white'
                            : 'border-slate-300/80 bg-white text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-indigo-500/70 dark:hover:bg-indigo-950/50'
                      }`}
                    >
                      {opt.id} {opt.text}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Hw3T45Part1Quiz: React.FC = () => <ClozeQuizView config={T45_1_CONFIG} />;
export const Hw3T45Part2Quiz: React.FC = () => <ClozeQuizView config={T45_2_CONFIG} />;
