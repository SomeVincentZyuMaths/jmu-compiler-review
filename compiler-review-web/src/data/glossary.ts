import type { ChapterId } from './chapters';

export interface GlossaryItem {
  term: string;
  fullEn: string;
  zhMeaning: string;
  breakdown?: string;
  example?: string;
  tip?: string;
}

export const GLOSSARY: Record<ChapterId, GlossaryItem[]> = {
  ch01: [
    { term: 'Pass（遍）', fullEn: 'Compiler Pass', zhMeaning: '对源程序/中间表示完整扫描处理一次', example: '单遍编译速度快但吃内存；多遍便于结构清晰和内存受限机器。' },
    { term: 'Front-End / Back-End', fullEn: 'Compiler Front-End & Back-End', zhMeaning: '前端（依赖源语言）/ 后端（依赖目标机）', example: 'n 种语言 × m 种芯片只需写 n+m 个前后端。' },
    { term: 'Token', fullEn: 'Lexical Token', zhMeaning: '单词符号二元组（种别码, 属性值）', example: 'int count = 3; 拆成 (关键字,int) (标识符,count) (常数,3)…' },
    { term: 'IR', fullEn: 'Intermediate Representation', zhMeaning: '中间表示/中间代码', breakdown: 'I(中间) · R(表示)', example: '如四元式、逆波兰式、LLVM IR。' },
  ],
  ch02: [
    { term: 'DFA', fullEn: 'Deterministic Finite Automaton', zhMeaning: '确定的有穷自动机', breakdown: 'D(确定：单后继/无ε) · F(有穷) · A(自动机)', example: '状态机读入 1 个字符只有唯一确定的下一状态。' },
    { term: 'NFA', fullEn: 'Non-deterministic Finite Automaton', zhMeaning: '不确定的有穷自动机', breakdown: 'N(不确定：可多后继/有ε) · F(有穷) · A(自动机)', tip: '任何 NFA 都能用子集构造法转为等价的 DFA。' },
    { term: 'ε-closure', fullEn: 'Epsilon Closure', zhMeaning: 'ε 闭包（只走 ε 边能到达的状态集）', example: 'NFA 确定化子集构造法的核心运算之一。' },
    { term: 'Lex / Flex', fullEn: 'Lexical Analyzer Generator', zhMeaning: '词法分析器自动生成工具', tip: '源文件三段式：定义段 %% 规则段 %% 用户子程序段。' },
    { term: 'Σ* / Σ+', fullEn: 'Kleene Closure / Positive Closure', zhMeaning: '闭包（含 ε）/ 正闭包（不含 ε，至少 1 次）', example: '若 Σ={a,b}，则 ε ∈ Σ*，但 ε ∉ Σ+。' },
  ],
  ch03: [
    { term: 'CFG', fullEn: 'Context-Free Grammar', zhMeaning: '上下文无关文法（四元组 Vt, Vn, P, S）', breakdown: 'C(上下文) · F(无关) · G(文法)', example: '产生式左部必须仅是一个非终结符 A → α。' },
    { term: 'LL(1)', fullEn: 'Left-to-right, Leftmost derivation, 1 lookahead', zhMeaning: '自上而下预测分析', breakdown: '第1个L=从左扫输入 · 第2个L=最左推导 · 1=向前看1个符', tip: '严禁左递归！' },
    { term: 'LR(0) / SLR(1)', fullEn: 'Left-to-right, Rightmost derivation in reverse', zhMeaning: '自下而上规范归约分析', breakdown: 'L=左扫 · R=最右推导逆过程 · S=Simple(用 FOLLOW 集解冲突)', tip: '能力：LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ LR(1)。' },
    { term: 'FIRST / FOLLOW', fullEn: 'FIRST set & FOLLOW set', zhMeaning: '首终结符集 / 后继终结符集', example: 'LL(1) 填表时 ε 产生式填进 FOLLOW 列；SLR(1) 归约动作填进 FOLLOW 列。' },
    { term: 'Handle（句柄）', fullEn: 'Handle of a Right-Sentential Form', zhMeaning: '最左直接短语（规范归约唯一抓手）', tip: '每个无二义性文法的规范句型句柄都是唯一的。' },
    { term: 'YACC / Bison', fullEn: 'Yet Another Compiler Compiler', zhMeaning: '语法分析器自动生成工具（采用 LALR(1)）', breakdown: 'Y(Yet) · A(Another) · C(Compiler) · C(Compiler)' },
  ],
  ch04: [
    { term: 'Symbol Table', fullEn: 'Symbol Table（符号表）', zhMeaning: '记录标识符名称、类型、作用域、地址的字典', tip: '编译程序绝大多数时间花在表格管理上！' },
    { term: 'Static Semantics', fullEn: 'Static Semantic Checking', zhMeaning: '编译期可检查的上下文相关语义', example: '类型不匹配、重复声明、break 不在循环内。' },
    { term: 'Hash Table', fullEn: 'Hash Table（杂凑表）', zhMeaning: '平均 O(1) 最常用的符号表组织结构' },
  ],
  ch05: [
    { term: 'RPN', fullEn: 'Reverse Polish Notation', zhMeaning: '逆波兰式（后缀表达式）', breakdown: 'R(逆) · P(波兰) · N(记法)', example: '-a+b*(-c+d) → a@bc@d+*+（本课负号记作 @！）。' },
    { term: 'Quadruple', fullEn: 'Quadruple (op, arg1, arg2, result)', zhMeaning: '四元式（最常用中间代码）', example: '(@, c, , T1) 表示 T1 = -c；(=, T5, , a) 表示 a = T5。' },
    { term: 'Triple', fullEn: 'Triple (op, arg1, arg2)', zhMeaning: '三元式（不显式使用临时变量）', tip: '缺点：移动一条指令会破坏其他三元式的下标引用，不利于优化。' },
    { term: 'SDT', fullEn: 'Syntax-Directed Translation', zhMeaning: '语法制导翻译（结合属性文法）', breakdown: 'S(语法) · D(制导) · T(翻译)', example: '中间代码生成的核心依据。' },
  ],
  ch06: [
    { term: 'Activation Record', fullEn: 'Activation Record / Stack Frame', zhMeaning: '活动记录（函数调用栈帧）', example: '含返回地址、参数、局部变量、控制链、访问链/DISPLAY 表。' },
    { term: 'Control / Access Link', fullEn: 'Dynamic (Control) Link vs Static (Access) Link', zhMeaning: '控制链（动态链）/ 访问链（静态链）', tip: '控制链指调用者，访问链指词法外层过程。' },
    { term: 'DISPLAY', fullEn: 'Display Table', zhMeaning: '快速定位嵌套外层活动记录的数组', tip: '没有 DISPLAY 表说明语言不支持过程嵌套定义（如 C）。' },
    { term: 'LIFO / GC', fullEn: 'Last-In First-Out / Garbage Collection', zhMeaning: '后进先出（栈式分配）/ 垃圾回收（堆式回收）' },
  ],
  ch07: [
    { term: 'Basic Block', fullEn: 'Basic Block（基本块）', zhMeaning: '顺序执行的极大语句序列（一入一出）', tip: '3 入口：首句、被 goto 跳到的句、紧跟 goto 之后的句。' },
    { term: 'CFG（流图）', fullEn: 'Control Flow Graph', zhMeaning: '程序流图（顶点=基本块，边=跳转方向）', tip: '注意与第 3 章上下文无关文法 CFG 区分，看语境！' },
    { term: 'DOM', fullEn: 'Dominator（必经结点）', zhMeaning: '从入口到 n 必经的结点 d（d dom n）', example: '回边 a→b 要求 b dom a。' },
    { term: 'DAG', fullEn: 'Directed Acyclic Graph', zhMeaning: '有向无环图（基本块局部优化与代码生成利器）', example: '天然合并基本块内的公共子表达式！' },
  ],
  ch08: [
    { term: 'Live / Next-Use', fullEn: 'Liveness & Next-Use Information', zhMeaning: '活跃信息与引用信息', tip: '反向数据流分析；基本块从下往上扫描计算。' },
    { term: 'AX / BX / DX', fullEn: '80x86 General Registers', zhMeaning: '16 位通用寄存器（乘除默认用 DX:AX）', tip: '执行 DIV BX 前务必先写 XOR DX, DX 清零高 16 位！' },
    { term: 'Reg / Addr Descriptor', fullEn: 'Register & Address Descriptor', zhMeaning: '寄存器描述器 / 地址描述器', example: '动态追踪“寄存器里装了谁”和“变量的最新值在哪儿”。' },
  ],
};
