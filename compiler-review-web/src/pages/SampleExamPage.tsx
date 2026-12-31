import React, { useEffect } from 'react';
import { Award, ArrowLeft, ExternalLink } from 'lucide-react';
import type { AppRoute } from '../data/chapters';
import { Ll1Simulator, LrSimulator } from '../components/labs/ParsingLabs';
import { ChapterLab } from '../components/labs/CompilerLabs';

interface SampleExamPageProps {
  onNavigate: (r: AppRoute) => void;
}

const SampleCard: React.FC<{
  num: number;
  title: string;
  tag: string;
  practiceHref?: string;
  practiceLabel?: string;
  children: React.ReactNode;
}> = ({ num, title, tag, practiceHref, practiceLabel, children }) => (
  <article
    id={`sample-${num}`}
    data-toc-title={`样题 ${num} · ${title}`}
    className="scroll-mt-20 space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/75"
  >
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <a
          href={`#/samples?s=${num}`}
          className="inline-flex h-7 items-center justify-center rounded-lg bg-rose-600 px-2.5 font-mono text-xs font-bold text-white transition hover:bg-rose-500"
        >
          样题 {num}
        </a>
        <h3 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">{title}</h3>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {practiceHref && practiceLabel && (
          <a
            href={practiceHref}
            className="inline-flex items-center gap-1 rounded-md border border-indigo-300/80 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
          >
            <ExternalLink className="h-3 w-3" />
            {practiceLabel}
          </a>
        )}
        <span className="rounded-md bg-cyan-100 px-2 py-0.5 text-[11px] font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
          {tag}
        </span>
      </div>
    </div>
    {children}
  </article>
);

export const SampleExamPage: React.FC<SampleExamPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    const scrollToSample = () => {
      const qs = window.location.hash.includes('?') ? window.location.hash.split('?')[1] : '';
      const s = new URLSearchParams(qs).get('s');
      if (s) {
        window.setTimeout(() => {
          document.getElementById(`sample-${s}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    };
    scrollToSample();
    window.addEventListener('hashchange', scrollToSample);
    return () => window.removeEventListener('hashchange', scrollToSample);
  }, []);

  return (
  <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => onNavigate('hub')}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        返回总览
      </button>
      <div className="flex items-center gap-2.5">
        <Award className="h-7 w-7 text-rose-600" />
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          官方试卷样题全解（全部 9 题 + 互动模拟器）
        </h1>
      </div>
      <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
        完全对照《总复习-2》P291–P362 原题与官方答案，直接练熟闭卷笔试的 30 分综合大题！点击下方题号直达对应样题：
      </p>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <a
            key={n}
            href={`#/samples?s=${n}`}
            className="rounded-lg border border-rose-300/70 bg-rose-50 px-2.5 py-1 font-mono text-xs font-bold text-rose-700 transition hover:bg-rose-600 hover:text-white dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-600 dark:hover:text-white"
          >
            样题 {n}
          </a>
        ))}
      </div>
    </div>

    <SampleCard num={1} title="消除左递归 + 递归下降语法分析程序" tag="第 3 章 · 综合必考" practiceHref="#/practice?tab=homework&hw=3&q=T10" practiceLabel="同类练习：HW3 T10">
      <div className="grid gap-3 md:grid-cols-2 text-xs">
        <div className="rounded-xl bg-slate-50 p-3.5 font-mono dark:bg-slate-950/70">
          <div className="mb-1.5 font-sans font-bold text-slate-800 dark:text-slate-200">（1）消除直接左递归：</div>
          <pre className="leading-relaxed text-emerald-700 dark:text-emerald-300">{`E  → T E'
E' → + T E' | - T E' | ε
T  → F T'
T' → * F T' | / F T' | ε
F  → ( E ) | i`}</pre>
        </div>
        <div className="rounded-xl bg-slate-950 p-3.5 font-mono text-[11px] text-sky-200 overflow-x-auto">
          <div className="mb-1.5 font-sans text-xs font-bold text-slate-300">（2）递归下降程序核心函数：</div>
          <pre>{`void E() { T(); E_prime(); }
void E_prime() {
  if (token == '+') { match('+'); T(); E_prime(); }
  else if (token == '-') { match('-'); T(); E_prime(); }
}
void T() { F(); T_prime(); }
void T_prime() {
  if (token == '*') { match('*'); F(); T_prime(); }
  else if (token == '/') { match('/'); F(); T_prime(); }
}
void F() {
  if (token == '(') {
    match('('); E();
    if (token == ')') match(')'); else error();
  } else if (token == 'i') match('i');
  else error();
}`}</pre>
        </div>
      </div>
    </SampleCard>

    <SampleCard num={2} title="LL(1) 文法判定 + 预测分析表 + i+i*i# 分析过程" tag="第 3 章 · 综合必考" practiceHref="#/practice?tab=homework&hw=3&q=T10" practiceLabel="LL(1) 同源：HW3 T10">
      <div className="rounded-xl bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
        <strong>（1）判定理由：</strong>①不含左递归；②各候选式 FIRST 不相交（<code>{'{+}∩{ε}=Φ'}</code>、<code>{'{*}∩{ε}=Φ'}</code>）；③含 ε 的非终结符 <code>E&apos;</code>、<code>T&apos;</code> 其 <code>FIRST</code> 与 <code>FOLLOW</code> 不相交（<code>{'{+,ε}∩{#}=Φ'}</code>、<code>{'{*,ε}∩{+,#}=Φ'}</code>）→ <strong>是 LL(1) 文法！</strong>
      </div>
      <Ll1Simulator />
    </SampleCard>

    <SampleCard num={3} title="LR(0)/SLR(1) 冲突判定 + LR 分析表 + i+i*i# 分析过程" tag="第 3 章 · 综合必考" practiceHref="#/practice?tab=homework&hw=3&q=T20" practiceLabel="SLR(1) 同源：HW3 T20">
      <div className="rounded-xl bg-indigo-50/70 p-3 text-xs leading-relaxed text-indigo-950 dark:bg-indigo-950/30 dark:text-indigo-200">
        <strong>（1）判定理由：</strong>DFA 中 <code>I2 / I4 / I7</code> 存在“移进-归约”冲突，故<strong>不是 LR(0)</strong>。考察冲突集合：<code>FOLLOW(S&apos;)∩{'{+}'} = Φ</code>、<code>FOLLOW(E)∩{'{*}'} = Φ</code>、<code>FOLLOW(E)∩{'{*}'} = Φ</code>（注：教材答案口径对应检查 <code>FOLLOW(E)∩{'{*}'}</code> 与 <code>FOLLOW(S&apos;)∩{'{+}'}</code> 均为空集，表 3 中 <code>I4</code> 的 <code>r2</code> 填在 <code>+/#</code>、<code>I7</code> 的 <code>r1</code> 填在 <code>+/#</code> 均无冲突）→ <strong>是 SLR(1) 文法！</strong>
      </div>
      <LrSimulator />
    </SampleCard>

    <SampleCard num={4} title="写出表达式 -a+b*(-c+d) 的逆波兰式" tag="第 5 章 · 单目负号 @" practiceHref="#/practice?tab=homework&hw=5&q=T1(4)" practiceLabel="同类题：HW5 T1(4)">
      <div className="rounded-xl bg-slate-50 p-3.5 font-mono text-xs dark:bg-slate-950/70">
        <div>-c → c@ &nbsp;|&nbsp; -c+d → c@d+ &nbsp;|&nbsp; b*(-c+d) → bc@d+* &nbsp;|&nbsp; -a → a@</div>
        <div className="mt-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">标准答案：a @ b c @ d + * +</div>
      </div>
    </SampleCard>

    <SampleCard num={5} title="把逆波兰式 ab+cde3-/+8*+ 复原成中缀表达式" tag="第 5 章 · 逆波兰互动" practiceHref="#/practice?tab=homework&hw=5&q=T18" practiceLabel="作业原题：HW5 T18">
      <ChapterLab chapterId="ch05" />
      <div className="rounded-xl bg-emerald-50/70 px-3.5 py-2 font-mono text-sm font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
        标准答案：(a+b)+(c+d/(e-3))*8
      </div>
    </SampleCard>

    <SampleCard num={6} title="划分基本块并作出程序流图（CFG）" tag="第 7 章 · 综合必考" practiceHref="#/practice?tab=homework&hw=7&q=T3" practiceLabel="作业原题：HW7 T3">
      <ChapterLab chapterId="ch07" />
    </SampleCard>

    <SampleCard num={7} title="四元式序列 → 80x86 目标代码（AX/BX 可用，V 出口活跃）" tag="第 8 章 · 综合必考" practiceHref="#/practice?tab=homework&hw=8&q=T2" practiceLabel="作业原题：HW8 T2">
      <ChapterLab chapterId="ch08" />
    </SampleCard>

    <SampleCard num={8} title="正规式 (ab)*a 与 a(ba)* 是否等价？说明理由" tag="第 2 章 · 简答常考" practiceHref="#/practice?tab=homework&hw=2&q=T4" practiceLabel="作业原题：HW2 T4">
      <div className="rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
        <p><strong>结论：二者等价。</strong></p>
        <p className="mt-1">① <code>(ab)*a</code>：生成 <code>a, aba, ababa, …</code>（以 a 开头和结尾、b 只出现在两个 a 之间的奇数长串）；</p>
        <p>② <code>a(ba)*</code>：生成 <code>a, aba, ababa, …</code>（规律完全相同）。</p>
        <p className="mt-1">两者生成的语言集合完全一致，故等价。</p>
      </div>
    </SampleCard>

    <SampleCard num={9} title="写出赋值语句 a = b*(-c) + b*(-c) 的四元式序列" tag="第 5 章 · 单目负号 @" practiceHref="#/practice?tab=homework&hw=5&q=T11" practiceLabel="四元式练习：HW5 T11">
      <pre className="rounded-xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-300 overflow-x-auto">{`(0) (@, c, , T1)      // T1 = -c
(1) (*, b, T1, T2)    // T2 = b * (-c)
(2) (@, c, , T3)      // T3 = -c
(3) (*, b, T3, T4)    // T4 = b * (-c)
(4) (+, T2, T4, T5)   // T5 = b*(-c) + b*(-c)
(5) (=, T5, , a)      // a = T5`}</pre>
    </SampleCard>
  </div>
  );
};
