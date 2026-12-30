export interface HwProblem {
  code: string;
  type: string;
  /** 简洁标题 */
  title: string;
  /** 完整抄录的原题目（无需再切回 PDF） */
  fullPrompt: string;
  /** 默认展示的解题思路 / 思考引导 */
  hints: string[];
  /** 以下为参考答案区（默认隐藏，点击按钮才展开） */
  answer: string;
  explain?: string;
  codeBlock?: {
    caption: string;
    code: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
  pitfall?: string;
}

export interface HomeworkSet {
  id: string;
  num: number;
  title: string;
  chapterRef: string;
  deadline: string;
  assigned: string;
  focus: string;
  problems: HwProblem[];
}

export interface FileGuideItem {
  file: string;
  lines: string;
  todo: string;
}

export interface LabStep {
  title: string;
  /** 默认展示：编码思路 / 自然语言指点 */
  approach: string;
  /** 默认展示：文件 + 行号 + 要写什么 */
  fileGuides?: FileGuideItem[];
  /** 默认展示：部分提示代码 / 伪代码骨架（非完整答案） */
  pseudoCode?: {
    caption: string;
    code: string;
  };
  examLink: string;
  keyPoints: string[];
  /** 默认隐藏：点击“查看参考代码”后才展开 */
  referenceCode?: {
    caption: string;
    code: string;
  };
}

export interface LabGuide {
  id: string;
  num: number;
  title: string;
  deadline: string;
  envAndTools: string;
  /** 完整抄录的实验原文要求（已脱敏示例学号姓名） */
  rawRequirement: string;
  bigPicture: string;
  realFiles: string[];
  steps: LabStep[];
  pitfall: string;
}

export const HOMEWORK_SETS: HomeworkSet[] = [
  {
    id: 'hw1',
    num: 1,
    title: '第 1 次作业 · 编译概述',
    chapterRef: '第 1 章',
    deadline: '2026-09-13 23:59',
    assigned: 'T1, T4, T5, T7',
    focus: '编译/解释异同、遍(Pass)、前后端划分、6 阶段 + 两大公共成分',
    problems: [
      {
        code: 'T1',
        type: '单选题 (1)-(5)',
        title: '编译程序基本概念 5 选 1',
        fullPrompt: `(1) 下列叙述中正确的是______。
A．编译程序是将高级语言程序翻译成等价的机器语言程序的程序
B．机器语言因其使用过于困难，所以现在计算机根本不使用机器语言
C．汇编语言是计算机唯一能够直接识别并接受的语言
D．高级语言接近人们的自然语言，但其依赖具体机器的特性是无法改变的

(2) 将编译程序分成若干个“遍”是为了______。
A．提高编译程序的执行效率
B．使编译程序的结构更加清晰
C．利用有限的机器内存并提高机器的执行效率
D．利用有限的机器内存但降低了机器的执行效率

(3) 构造编译程序应掌握______。
A．源程序    B．目标语言    C．编译方法    D．以上三项

(4) 编译程序绝大多数时间花在______上。
A．出错处理    B．词法分析    C．目标代码生成    D．表格管理

(5) 编译程序是对______。
A．汇编程序的翻译    B．高级语言程序的解释执行    C．机器语言的执行    D．高级语言的翻译`,
        hints: [
          '第 (1) 题先排除把“汇编”当成硬件唯一语言、或说“不用机器语言”的明显错项。',
          '第 (2) 题记住：分多遍要反复读写中间文件，所以会“降低速度”换“省内存”。',
          '第 (4) 题回忆“六个阶段全程都要查同一个东西”——符号表！',
        ],
        answer: '(1) A · (2) D · (3) D · (4) D · (5) D',
        table: {
          headers: ['小题', '答案', '核心解析'],
          rows: [
            ['(1) 叙述正确的是', 'A', '机器语言才是硬件唯一直接识别的语言；汇编需汇编器；高级语言独立于具体机器'],
            ['(2) 分成若干“遍”目的', 'D', '利用有限内存（缓解内存不足），但多次读写中间文件降低执行效率'],
            ['(3) 构造编译器应掌握', 'D', '源语言 + 目标语言 + 编译方法（以上三项）'],
            ['(4) 绝大多数时间花在', 'D', '表格管理（各阶段频繁查填符号表）'],
            ['(5) 编译程序是对', 'D', '高级语言的翻译'],
          ],
        },
      },
      {
        code: 'T4',
        type: '名词解释',
        title: '8 个核心术语定义',
        fullPrompt: '4、解释下列术语：翻译程序，编译程序，解释程序，源程序，目标程序，遍，前端，后端。',
        hints: [
          '先把“翻译程序”当总家族（编译 / 汇编 / 解释都在里面）。',
          '解释程序一定要写死踩分句：“不生成完整的目标程序，边解释边执行”。',
          '前后端按“依赖谁”来切：前端靠源语言（词→语→义→中），后端靠目标机（优化→目标代码）。',
        ],
        answer:
          '① 翻译程序（Translator）：把一种语言（源语言 Source Language）程序转换为另一种语言（目标语言 Target Language）等价程序的程序（含编译 Compiler、汇编 Assembler、解释程序 Interpreter）。\n② 编译程序（Compiler）：将高级语言（High-level Language）源程序完整翻译成机器语言（Machine Language）/ 汇编语言（Assembly Language）目标程序。\n③ 解释程序（Interpreter）：对源程序边解释边执行，不生成完整目标程序。\n④ 源程序（Source Program）：用高级语言写的待翻译程序。\n⑤ 目标程序（Target Program / Object Program）：编译程序输出的机器语言或汇编语言程序。\n⑥ 遍（Pass）：对源程序 / 中间表示（Intermediate Representation, IR）完整扫描处理一次。\n⑦ 前端（Front-End）：主要依赖源语言、与目标机无关（词法 Lexical、语法 Syntax、语义 Semantic、中间代码生成 Intermediate Code Generation、部分优化 Optimization）。\n⑧ 后端（Back-End）：依赖目标机、与源语言无关（代码优化 Code Optimization、目标代码生成 Target Code Generation）。',
        table: {
          headers: ['术语', '知名开源项目举例（语言不限）', '一句话对应'],
          rows: [
            ['翻译程序 / 转译器 (Translator / Transpiler)', '`microsoft/TypeScript`、`babel/babel`、`swc-project/swc`', '把 TS / 新版 JS 等价转译为旧版或纯 JS，广义上的语言翻译'],
            ['编译程序 (Compiler)', '`llvm/llvm-project` (Clang)、`gcc-mirror/gcc`、`rust-lang/rust`、`golang/go`、`ziglang/zig`', '提前把高级语言完整编译为原生可执行程序（AOT）'],
            ['汇编程序 (Assembler)', '`netwide-assembler/nasm`、GNU `as` (binutils)、LLVM `MC`', '把汇编助记符翻译成 `.o/.obj` 机器码目标文件'],
            ['解释程序 (Interpreter)', '`python/cpython`、`lua/lua`、`ruby/ruby`、`bellard/quickjs`', '先转轻量字节码再由 VM 主循环逐条解释执行'],
            ['混合 / 双模 (AOT + JIT)', '`dart-lang/sdk`、`v8/v8`、`openjdk/jdk` (HotSpot)、`oracle/graal`、`pypy/pypy`', '同时结合解释、JIT 运行时编译与 AOT 静态编译'],
            ['遍 (Pass)', 'LLVM `PassManager` (`opt`)、GCC `GIMPLE/RTL`、Go `internal/ssa/compile.go`', '对 IR 完整扫描做一次分析或变换（如死代码消除/常量折叠）'],
            ['前端 (Front-End)', 'Clang、`dotnet/roslyn` (C#)、`JetBrains/kotlin` (K2 FIR)、`oxc-project/oxc` (JS/TS)', '负责词法/语法/语义分析，产出 AST 或高层 IR'],
            ['后端 (Back-End)', 'LLVM CodeGen (`Target/X86`/`AArch64`/`RISCV`)、`bytecodealliance/wasmtime` (Cranelift)', '把中层 IR 优化并生成目标 CPU / Wasm 机器码'],
          ],
        },
      },
      {
        code: 'T5',
        type: '简答题',
        title: '编译 vs 解释异同点 & 编译执行过程',
        fullPrompt: '5、高级语言程序有哪两种执行方式？阐述其主要异同点。描述编译方式执行程序的过程。',
        hints: [
          '先答“相同点”（都要词/语/义分析、都把高级语言变成机器行为），别漏分！',
          '不同点抓住 4 维：产不产目标程序、执行时机、运行速度、修改后是否重编。',
          '执行过程按 C 语言 gcc 全链路顺着写 5 步：预处理 → 编译 → 汇编 → 链接 → 运行。',
        ],
        answer:
          '两种执行方式：编译方式（Compilation）、解释方式（Interpretation）。\n相同点：都完成高级语言到机器行为的转换，都要做词法、语法、语义分析。\n不同点：编译方式完整翻译并产目标程序、运行快、改后必须重编；解释方式不产目标程序、边翻译边执行、运行慢、改后直接运行。\n编译 5 步：预处理（Preprocess，产出 `.i`）→ 编译（Compile，词/语/义/中间代码/优化，产出汇编文本 `.s`/`.asm`）→ 汇编（Assemble，产出目标文件 `.o`/`.obj`）→ 链接（Link，合并库生成可执行文件）→ 运行（Run，OS 加载交 CPU 执行）。',
      },
      {
        code: 'T7',
        type: '简答题',
        title: '编译程序主要构成成分与功能',
        fullPrompt: '7、编译程序有哪些主要构成成分？各自的主要功能是什么？',
        hints: [
          '背口诀：“6 个流水线工人 + 2 个全程后勤”（词/语/义/中/优/目 + 表格管理 + 错误处理）。',
          '每条都用“输入是什么 → 干什么 → 输出是什么”三段式写，拿满分最稳。',
        ],
        answer:
          '① 词法分析器（Lexical Analyzer / Lexer / Scanner）：输入源程序字符流（Character Stream），切分并识别单词符号（Token：关键字 Keyword、标识符 Identifier、常数 Constant/Literal、界符 Delimiter 等）。\n② 语法分析器（Syntax Analyzer / Parser）：接收单词流（Token Stream），分析语法结构、构造语法树（Syntax Tree / Parse Tree）并检查语法错误（Syntax Error）。\n③ 语义分析器（Semantic Analyzer）：进行静态语义检查（Static Semantic Analysis，如类型检查 Type Checking、未声明引用 Undeclared Reference 等）。\n④ 中间代码生成器（Intermediate Code Generator）：生成与机器无关的中间代码 / 中间表示（Intermediate Code / Intermediate Representation, IR，如四元式 Quadruple、逆波兰式 Reverse Polish Notation / RPN）。\n⑤ 代码优化器（Code Optimizer）：对中间代码做等价变换（Equivalent Transformation），提高时空效率（Time & Space Efficiency）。\n⑥ 目标代码生成器（Target Code Generator / Codegen）：将中间代码翻译成目标机器指令（Target Machine Instructions，如汇编代码 Assembly Code / 机器码 Machine Code）。\n⑦ 表格管理程序（Symbol Table Manager / Table Management）：管理符号表（Symbol Table），记录标识符（Identifier）的名字（Name）、类型（Type）、地址（Address / Offset）等信息，供各阶段频繁查询修改。\n⑧ 错误处理程序（Error Handler）：在各阶段发现错误后报告位置（Location）、类型（Error Type）并尽量恢复（Error Recovery）以继续编译。',
      },
    ],
  },
  {
    id: 'hw2',
    num: 2,
    title: '第 2 次作业 · 词法分析与有穷自动机',
    chapterRef: '第 2 章',
    deadline: '2026-09-21 23:59',
    assigned: 'T1, T2, T4, T11, T13, T14, T15, T17',
    focus: '正规式等价、NFA→DFA 子集法、DFA 判别与语言描述、前缀/后缀计数',
    problems: [
      {
        code: 'T1',
        type: '单选题 (1)-(10)',
        title: '词法分析与有穷自动机选择 10 题',
        fullPrompt: `(1) 词法分析所依据的是____。 A.语义规则 B.构词规则 C.语法规则 D.等价变换规则
(2) 词法分析器的输入是____。 A.单词符号串 B.源程序 C.语法单位 D.目标程序
(3) 词法分析器的输出是____。 A.单词的种别编码 B.单词的种别编码和自身的值 C.符号表位置 D.单词自身值
(4) 状态转换图（X 初/终态，读 0 在 X/Y 切换，读 1 自环）接受的字集为____。
    A.以 0 开头 B.以 0 结尾 C.含奇数个 0 D.含偶数个 0
(5) 对任一 NFA M，____一个 DFA M' 使 L(M)=L(M')。 A.一定不存在 B.一定存在 C.可能存在 D.可能不存在
(6) DFA 适用于____。 A.定理证明 B.语法分析 C.词法分析 D.语义加工
(7) 用正规表达式描述词法，不正确的是____。
    A.词法规则简单足够描述 B.比 CFG 简洁直观 C.描述能力强于 CFG D.FA 比 PDA 简单高效
(8) 与 (a|b)*(a|b) 等价的正规式是____。 A.(a|b)(a|b)* B.a*|b* C.(ab)*(a|b)* D.(a|b)*
(9) 状态转换图实现中，____一般对应循环语句。 A.不含回路分叉结点 B.含回路的状态结点 C.终态结点 D.都不是
(10) DFA M=({s0,s1,s2},{a,b},f,s0,{s2})，f(s0,a)=s1, f(s1,a)=s2, f(s2,a)=s2, f(s2,b)=s2，正规式为____。
    A.(a|b)* B.aa(a|b)* C.(a|b)*aa D.a(a|b)*a`,
        hints: [
          '第 (4) 题用“状态含义”看：X=偶数个 0（初态也是终态，空串 0 个也是偶数）。',
          '第 (7) 题记住乔姆斯基谱系：正则语言 ⊂ 上下文无关语言，所以正则更弱。',
          '第 (8) 题最快秒杀法：拿空串 `ε` 和 `"ab"` 代入排错！',
        ],
        answer: '(1)B (2)B (3)B (4)D (5)B (6)C (7)C (8)A (9)B (10)B',
        table: {
          headers: ['小题', '答案', '踩分点'],
          rows: [
            ['(1) 依据', 'B', '构词规则'],
            ['(2)-(3) 输入/输出', 'B / B', '输入源程序字符串，输出二元组 (种别编码, 单词自身值)'],
            ['(4) 偶数个 0', 'D', 'X 代表已读偶数个 0，Y 代表奇数个 0'],
            ['(5)-(6) NFA/DFA', 'B / C', '任意 NFA 必有等价 DFA；DFA 用于词法分析'],
            ['(7) 错误项', 'C', '正规式描述能力弱于上下文无关文法'],
            ['(8) 等价式', 'A', '至少含 1 个 a/b，不能匹配 ε'],
            ['(9) 回路结点', 'B', '对应 while/for 循环'],
            ['(10) 语言', 'B', '必须以 aa 开头：aa(a|b)*'],
          ],
        },
      },
      {
        code: 'T2',
        type: '简答题',
        title: '扫描器定义与功能',
        fullPrompt: '2、什么是扫描器？扫描器的功能是什么？',
        hints: ['扫描器 = 词法分析器。功能按“过滤 → 切词 → 输出 → 报错 → 填表” 5 点写。'],
        answer:
          '扫描器就是词法分析器（编译第 1 阶段）。功能：① 过滤空格/换行/注释；② 识别单词（标识符/关键字/常数/运算符/界符）；③ 输出二元组 (种别编码, 属性值)；④ 进行简单词法错误检查；⑤ 将标识符填入符号表。',
      },
      {
        code: 'T4',
        type: '证明/辨析',
        title: '判断 (ab)*a 与 a(ba)* 等价',
        fullPrompt: '4、正规式 (ab)*a 与正规式 a(ba)* 是否等价？请说明理由。',
        hints: ['把 `*` 分别取 0, 1, 2, 3 次列出前 4 个串，对比长度奇偶和首尾字符。'],
        answer:
          '等价！两者都生成 { a, aba, ababa, … }——即所有以 a 开头和结尾、b 只出现在两个 a 之间的奇数长度串。',
      },
      {
        code: 'T11',
        type: '算法计算（重头戏）',
        title: '子集法 NFA M → 等价 DFA M\'',
        fullPrompt: '11、将图 2-37 所示的非确定有限自动机 (NFA M) 变换成等价的确定有限自动机 (DFA M\')。其中，X 为初态，Y 为终态。',
        hints: [
          '第 1 步先加唯一新初态 `X\'`（经 ε 到 `X`）和新终态 `Y\'`（`Y` 经 ε 到 `Y\'`）。',
          '第 2 步从 `ε-Closure(X\')` 开始列 3 列表（状态集 `I` / `Ia` / `Ib`）。',
          '每次先算 `move(I, a)`，再对结果套一层 `ε-Closure(...)`！新集合放进第一列继续展开直到收敛。',
          '最后把含 `Y\'` 的集合都标为终态，重命名为 S, A, B, C, ... 即可。',
        ],
        answer:
          '收敛后得到 8 个状态集合（S–G，双圈终态含 Y\'）：\n• S={X\',X}（初态），a→A({1}), b→B({2})\n• A={1}，a→C({2,3,Y,Y\'}), b→D({2,Y,Y\'})\n• B={2}，a→∅, b→E({2,4})\n• C={2,3,Y,Y\'}（终态），a→C, b→F({2,3,4,Y,Y\'})\n• D={2,Y,Y\'}（终态），a→C, b→E\n• E={2,4}，a→E, b→G({2,4,Y,Y\'})\n• F={2,3,4,Y,Y\'}（终态），a→F, b→F\n• G={2,4,Y,Y\'}（终态），a→F, b→G',
        pitfall: '算 move(I, a) 后别漏 ε-Closure，且所有含 `Y\'` 的集合都必须标为终态！',
      },
      {
        code: 'T13',
        type: '判断题 (1)-(5)',
        title: '有穷自动机与正则语言判断 5 题',
        fullPrompt: `13、判断对错（√ / ×）：
(1) 有穷自动机识别的语言是正规语言。
(2) 若 r1 和 r2 是 Σ 上的正则表达式，则 r1|r2 也是。
(3) 设 M 是一个 NFA，并且 L(M)={x,y,z}，则 M 的状态数至少为 4 个。
(4) 令 Σ={a,b}，则所有以 b 开头的字构成的正规集的正则表达式为 b*(a|b)*。
(5) 对任何一个 NFA M，都存在一个 DFA M'，使得 L(M')=L(M)。`,
        hints: [
          '第 (3) 题试着画 2 个状态 `q0` 和 `q1`，从 `q0` 画三条边 `x, y, z` 都指向 `q1`！',
          '第 (4) 题用 `"a"` 测试一下 `b*(a|b)*` 能不能匹配。',
        ],
        answer: '(1)√ · (2)√ · (3)× · (4)× · (5)√',
        explain:
          '(3) 错：L={x,y,z} 只需 2 个状态（q0 经 x/y/z 到终态 q1）；(4) 错：应为 `b(a|b)*`，不能用 `b*` 否则会匹配 `a`。',
      },
      {
        code: 'T14',
        type: '综合选择',
        title: '由 DFA 五元组反推性质、状态图、正则与语言',
        fullPrompt: `14、有穷自动机 M=(Q, VT, δ, q0, Qf)，其中 VT={0,1}, Q={q0,q1,q2}, Qf={q2}，δ(q0,0)=q1, δ(q1,0)=q2, δ(q2,1)=q2, δ(q2,0)=q2。
A. M 是一个___有穷状态自动机（①歧义 ②非歧义 ③确定 ④非确定）
B. 对应状态转换图（选图②）
C. 接受语言的正则表达式（①(0|1)* ②00(0|1)* ③(0|1)*00 ④0(0|1)*0）
D. 其含义为（①0/1 串 ②0 开头结尾 ③两个 0 结尾 ④两个 0 开始）`,
        hints: ['每个 `(状态, 输入)` 最多只有一个后继 → 确定（DFA）；从 `q0` 必须连续读两个 `0` 才能进终态 `q2`，进 `q2` 后 `0/1` 任意自环。'],
        answer: 'A: ③确定 · B: 图② · C: ② 00(0|1)* · D: ④以两个 0 开始的 0/1 串',
      },
      {
        code: 'T15 & T17',
        type: '规则与计数',
        title: 'C 语言词法规则 + 字符串前缀/后缀个数',
        fullPrompt: `15、查阅自己熟悉的高级语言规范（如 C 或 Java），确定字符集、数字常量构成形式和标识符词法规则。
17、一个长度为 n 的字符串，前缀和后缀分别有多少个？如果字符串为 abcd，分别是哪些？`,
        hints: ['T17 别忘了“空串 `ε`”和“字符串自身”都是合法前缀/后缀，所以个数是 `n+1` 而不是 `n` 或 `n-1`！'],
        answer:
          'T15：C 标识符 `[a-zA-Z_][a-zA-Z_0-9]*`（不与关键字重名、区分大小写）；整型分十/八(0)/十六(0x)；实型分小数与指数(E/e)。\nT17：长度 n 的串前缀和后缀各 n+1 个。`abcd` 前缀：ε, a, ab, abc, abcd；后缀：ε, d, cd, bcd, abcd。',
      },
    ],
  },
  {
    id: 'hw3',
    num: 3,
    title: '第 3 次作业 · 语法分析 ★王牌重灾区',
    chapterRef: '第 3 章',
    deadline: '2026-10-25 23:59',
    assigned: 'T1, T9, T10, T20, T22, T36, T39, T44, T45',
    focus: '消左递归/提左因子、LL(1) 构造与栈跟踪、SLR(1) 冲突、LR 四族对比',
    problems: [
      {
        code: 'T9',
        type: '文法改造 + 递归下降',
        title: '消左递归、提左因子并写递归子程序',
        fullPrompt: `9、考虑文法 G[S]:
  S → (T) | a+S | a
  T → T,S | S
消除文法的左递归及提取公共左因子，然后对每个非终结符写出不带回溯的递归子程序。`,
        hints: [
          '看 `S` 的两个候选 `a+S` 和 `a`：共同开头是 `a`，提出左因子 `S → aS\'`，剩下 `S\' → +S | ε`。',
          '看 `T → T,S | S`：直接左递归！套公式 `A → Aα | β` ⇒ `A → βA\', A\' → αA\' | ε`。',
          '写子程序时每个非终结符一个 `void` 函数，遇到 `ε` 分支就是“不匹配时直接 return”。',
        ],
        answer: '改造后：\nS → (T) | aS\'\nS\' → +S | ε\nT → ST\'\nT\' → ,ST\' | ε',
        codeBlock: {
          caption: '不带回溯的递归下降参考代码',
          code: `void S()       { if (tok=='(') { match('('); T(); match(')'); } else if (tok=='a') { match('a'); S_prime(); } else error(); }
void S_prime() { if (tok=='+') { match('+'); S(); } /* else ε */ }
void T()       { S(); T_prime(); }
void T_prime() { if (tok==',') { match(','); S(); T_prime(); } /* else ε */ }`,
        },
      },
      {
        code: 'T10',
        type: 'LL(1) 三连问（必考模板）',
        title: '等价 LL(1) 文法 + 分析表 + aadl# 栈分析',
        fullPrompt: `10、已知文法 G[A]:
  A → aAB | a
  B → Bb | d
(1) 试给出与 G[A] 等价的 LL(1) 文法 G'[A]；
(2) 构造 G'[A] 的 LL(1) 分析表；
(3) 给出输入串 aadl# 的分析过程。`,
        hints: [
          '`A` 提左因子 `a` → `A → aA\', A\' → AB | ε`；`B` 消左递归 → `B → dB\', B\' → bB\' | ε`。',
          '注意 `A\'` 能推空 `ε`，所以填表时要把 `A\'→ε` 填进 `FOLLOW(A\')` 的列里！',
          '分析栈压右部要**倒序压栈**（`A\'→AB` 压入后栈顶是 `A` 而不是 `B`）；看到输入出现 `l` 直接查空表项报错！',
        ],
        answer: '(1) A → aA\', A\' → AB | ε, B → dB\', B\' → bB\' | ε',
        table: {
          headers: ['步', '分析栈', '剩余输入', '动作'],
          rows: [
            ['1', '#A', 'aadl#', 'A → aA\''],
            ['2', '#A\'a', 'aadl#', 'a 匹配'],
            ['3', '#A\'', 'adl#', 'A\' → AB'],
            ['4', '#BA', 'adl#', 'A → aA\''],
            ['5', '#BA\'a', 'adl#', 'a 匹配'],
            ['6', '#BA\'', 'dl#', 'A\' → ε'],
            ['7', '#B', 'dl#', 'B → dB\''],
            ['8', '#B\'d', 'dl#', 'd 匹配'],
            ['9', '#B\'', 'l#', '出错（M[B\', l] 为空）'],
          ],
        },
        pitfall: '栈底 `#` 在左、栈顶在右，千万别正序压栈导致先匹配 B！',
      },
      {
        code: 'T20',
        type: 'SLR(1) 分析表',
        title: 'G[E] 构造 SLR(1) 并判断能否构造 LR(0)',
        fullPrompt: `20、试构造下述文法的 SLR(1) 分析表：
  G[E]: E → E+T | T
        T → F*T | F
        F → (E) | a
该文法能否构造 LR(0) 分析表？`,
        hints: [
          '先扩广文法 `(0) E\'→E`，画出识别活前缀的 DFA 状态。',
          '只要发现某个项目集里同时躺着一个归约项目（点在末尾）和一个移进项目（点后是终结符），LR(0) 就立刻挂掉！',
          '再算 `FOLLOW(E)` 和 `FOLLOW(T)`，看看能不能把移进符号和归约展望符隔开（SLR(1)）。',
        ],
        answer:
          '不能构造 LR(0)！因为状态 1（`E\'→E·` 与 `E→E·+T`）和状态 3（`T→F·` 与 `T→F·*T`）同时存在移进-归约冲突。引入 FOLLOW 集后可顺利构造 SLR(1) 分析表。',
      },
      {
        code: 'T22',
        type: '高频简答',
        title: 'LR(0)、SLR(1)、LR(1)、LALR(1) 对比',
        fullPrompt: '22、LR(0)、SLR(1)、LR(1) 及 LALR(1) 有何共同特征？它们的本质区别是什么？',
        hints: [
          '共同特征写 4 点：自底向上移进-归约、双栈（状态+符号）、ACTION/GOTO 表、识别活前缀做规范归约。',
          '本质区别抓住一根主线：**“归约时到底看谁？”**（不看 / 看全局 FOLLOW / 合并同心展望符 / 看精确项目展望符）+ 状态数。',
        ],
        answer:
          '包含关系：`LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ LR(1)`。合并同心集得到 LALR(1) 时状态数同 LR(0)，不会新增移进-归约冲突，但可能新增归约-归约冲突。',
        table: {
          headers: ['方法', '项目格式', '归约依据', '冲突 / 状态数'],
          rows: [
            ['LR(0)', '无展望符', '无条件归约', '最弱；有移进-归约就冲突'],
            ['SLR(1)', '无展望符', '全局 FOLLOW(A)', '状态数同 LR(0)，可能误判冲突'],
            ['LALR(1)', '合并同心 LR(1) 集', '合并后展望符', '状态数同 LR(0)，可能新增归约-归约冲突'],
            ['LR(1)', '核心项目 + 专属展望符', '精确展望符匹配', '最强；状态数最庞大'],
          ],
        },
      },
      {
        code: 'T36 & T39',
        type: '对比 + 推导',
        title: '自上而下 vs 自下而上 + 最左/最右推导',
        fullPrompt: `36、自上而下语法分析和自下而上语法分析的主要差别是什么？
39、已知文法 G[S]: S → (L) | a, L → L,S | S。
属于 L(G[S]) 的句子是 A；(a,a) 的最左推导是 B，最右推导是 C。
A: ①a  ②a,a  ③(L)  ④(L,a)
B,C: ① S⇒(L)⇒(L,S)⇒(L,a)⇒(S,a)⇒(a,a)
     ② S⇒(L)⇒(L,S)⇒(S,S)⇒(S,a)⇒(a,a)
     ③ S⇒(L)⇒(L,S)⇒(S,S)⇒(a,S)⇒(a,a)`,
        hints: ['句子必须**全部由终结符组成**（排除含 L 的句型！）；最左推导每步替换最左非终结符，最右推导每步替换最右非终结符。'],
        answer: 'T36：自上而下=从 S 做最左推导（根→叶，LL(1)）；自下而上=从输入串找句柄规范归约（叶→根，LR）。\nT39：A=① a；B(最左)=③；C(最右)=①。',
      },
      {
        code: 'T44 & T45',
        type: '判断 (8) + 填空 (2)',
        title: '语法分析核心结论判断与填空',
        fullPrompt: `44、判断对错（√ / ×）：
(1) 存在有左递归规则的文法是 LL(1) 的。
(2) 任何算符优先文法的句型中不会有两个相邻的非终结符号。
(3) 算符优先文法中任何两个相邻终结符号之间至少满足 ≐, <·, ·> 之一。
(4) 任何 LL(1) 文法都是无二义性的。
(5) 每一个 SLR(1) 文法也都是 LR(1) 文法。
(6) 存在一种算法，能判定任何 CFG 是否是 LL(1) 的。
(7) 任何一个 LL(1) 文法都是一个 LR(1) 文法，反之亦然。
(8) LR(1) 中的 1 是指选用 A→α 时看当前符号是否在 First(α) 中。

45、(1) ___和 LL(1) 属自顶向下；___和 LR 属自底向上；分别构造___和___；自顶向下要求不含___。
    (2) 自底向上采用___；LR 找___，算符优先找___；LR 中最强的是___，最弱的是___。`,
        hints: [
          'T44(7) 一看到“反之亦然”立刻警觉！LR(1) 比 LL(1) 强得多。',
          'T44(8) 混淆了 LL(1) 和 LR(1)——`First(α)` 是 LL(1) 预测用的。',
        ],
        answer:
          'T44：(1)× (2)√ (3)× (4)√ (5)√ (6)√ (7)× (8)×\nT45(1)：④递归子程序、③算符优先、③最左推导、④最右推导、②左递归\nT45(2)：④移进-归约、④句柄、③最左素短语、③LR(1)、②LR(0)',
      },
    ],
  },
  {
    id: 'hw4',
    num: 4,
    title: '第 4 次作业 · 语义分析与符号表',
    chapterRef: '第 4 章',
    deadline: '2026-11-01 23:59',
    assigned: 'T1, T2, T6, T7, T8',
    focus: '符号表组织、静态层次、静态 vs 动态语义错误、嵌套作用域分析',
    problems: [
      {
        code: 'T1',
        type: '单选题 (1)-(5)',
        title: '符号表与错误处理选择 5 题',
        fullPrompt: `(1) 符号表的组织方式中不包括____方式。 A.按标识符种属 B.按标识符名字 C.直接 D.间接
(2) 分程序结构高级语言中，编译程序使用____来区别标识符的作用域。 A.函数名 B.静态层次 C.动态层次 D.行号
(3) ____符号表常组织成二叉树形式。 A.线性 B.无序 C.散列 D.有序
(4) 在目标代码生成阶段，符号表用于____。 A.目标代码生成 B.语义检查 C.语法检查 D.地址分配
(5) 错误的局部化是指____。 A.理解成局部错误 B.局部纠正 C.跳过错误所在语法单位继续分析 D.立即停止`,
        hints: ['名字是表里存的“字段”，不是表的组织方式；分程序静态作用域编译期只看静态嵌套层次。'],
        answer: '(1)B · (2)B · (3)D · (4)D · (5)C',
        explain: '(3) 有序符号表用二叉搜索树；(5) 错误局部化=跳过出错单位继续往后扫，一次编译尽可能多报错。',
      },
      {
        code: 'T2 & T6 & T7',
        type: '简答题',
        title: '符号表作用 · 静态语义 4 项 · 动态语义错误',
        fullPrompt: `2、在编译过程中为什么要建立符号表？
6、静态语义检查包括哪些内容？并举例说明且会提示哪些错误。
7、程序出现了死循环、除数为 0 等，这种错误是在哪些阶段检查出来的？`,
        hints: ['静态语义检查背 4 个关键词：类型、标识符、控制流、一致性；“除零/死循环”编译期不知道变量值，只能在运行时查。'],
        answer:
          'T2：存放名字/类型/作用域/地址，供语义检查、存储分配与区分同名标识符。\nT6：① 类型检查（实数赋整型）；② 标识符检查（未声明/重定义）；③ 控制流检查（缺 return）；④ 一致性检查（实参形参个数不符）。\nT7：动态语义错误，运行阶段发现（死循环一般由人工/超时观察）。',
      },
      {
        code: 'T8',
        type: '作用域与报错分析',
        title: '嵌套 C 代码的符号表、作用域与报错',
        fullPrompt: `8、写出下面程序的符号表，列出变量的作用域，并指出会发现哪些错误：
int x;
main() {
  int a;
  while(a) { char x; if(x>y){ a=a+x; func1=a*y; } printf("Hello world!"); }
}
char y;
int func1(int a, int b) {
  do {
    char x; int *y;
    if(x>y) { if(y) { int z; printf("Input numbers"); y=y-1; continue; } a=a+x; }
  } ...
  printf("the result is %d", *var1);
}`,
        hints: [
          '先画嵌套层级树：全局(0) → main/func1(1) → while/do-while(2) → 最内 if(3)。',
          '找报错按 4 类扫：左值是否合法（`func1=...`）、类型相容（`char` vs `int*`）、未声明（`var1`）、未初始化指针运算（`y-1`）。',
        ],
        answer:
          '层级：0 层（全局 `int x`, `char y`, `main`, `func1`）→ 1 层（`main` 内 `a`；`func1` 形参 `a, b`）→ 2 层（`while` 内 `char x` 屏蔽全局 `x`；`do-while` 内 `char x, int *y` 屏蔽全局）→ 3 层（`if` 内 `int z`）。\n错误：① `func1 = a*y` 给函数名非法赋值；② `func1` 内 `if(x>y)` 字符与指针类型不兼容；③ `y=y-1` 未初始化指针直接运算；④ `var1` 未声明引用；⑤ `main()` 缺返回值类型。',
      },
    ],
  },
  {
    id: 'hw5',
    num: 5,
    title: '第 5 次作业 · 中间代码生成',
    chapterRef: '第 5 章',
    deadline: '2026-11-22 23:59',
    assigned: 'T1, T10, T11, T14, T15, T18',
    focus: '逆波兰式（注意 @ 单目负号）、四元式翻译 while/for、属性文法术语',
    problems: [
      {
        code: 'T1',
        type: '单选题 (1)-(10)',
        title: '中间代码与逆波兰式选择 10 题',
        fullPrompt: `(1) 中间代码的优点：A.省空间 B.编译短 C.结构逻辑更简单明确 D.省内存且短
(2) 四元式之间的联系靠：A.指示器 B.临时变量 C.符号表 D.程序变量
(3) 间接三元式优点：A.采用间接码表便于优化 B.省空间不便于改 C.便于优化省空间 D.省空间不便于优化
(4) (¬A∨B)∧(C∨D) 的逆波兰式：A.¬AB∨∧CD∨ B.A¬B∨CD∨∧ C.AB∨¬CD∨∧ D.A¬B∨∧CD∨
(5) 后缀式____对应 a-(-b)*c（@ 为求负）：A.a-b@c* B.ab@-c* C.ab-c@* D.ab@c*-
(6) ab+cd+/ 对应中缀：A.a+b/c+d B.(a+b)/(c+d) C.a+b/(c+d) D.a+b+c/d
(7) (a+b)*c 的后缀式：A.ab*c+ B.abc*+ C.ab+c* D.abc+*
(8) 中间代码生成依据：A.语法 B.词法 C.语义规则 D.等价变换
(9) 四元式优点：A.不便优化便于更动 B.不便优化省空间 C.便于优化也便于更动 D.便于更动省空间
(10) S→bAb{print"1"}, A→(B{print"2"}, A→a{print"3"}, B→Aa){print"4"}，输入 b(((aa)a)a)b 自底向上输出：A.32224441 B.34242421 C.12424243 D.34442212`,
        hints: [
          '第 (5) 题先翻 `(-b)` → `b@`，再乘 `c` → `b@c*`，最后 `a - ...` → `ab@c*-`。',
          '第 (10) 题在脑里做移进-归约：每遇到最内层归约就打印对应数字，第一刀一定是 `A→a`（打 `3`），随后反复 `B→Aa)`（打 `4`）与 `A→(B`（打 `2`）！',
        ],
        answer: '(1)C (2)B (3)A (4)B (5)D (6)B (7)C (8)C (9)C (10)B',
      },
      {
        code: 'T10',
        type: '四元式翻译（while + if）',
        title: '折纸到珠峰高度（8848 m）程序转四元式',
        fullPrompt: `10. 有一张纸厚 0.5 mm，不断对折问多少次达到 8848 m (8848000 mm)。请将以下程序段翻译成四元式序列：
n=0, a=1;
h=0.5;
while( a ) {
  n++;
  h=h*2;
  if( h>=8848000 ) a=0;
}`,
        hints: [
          '先写 3 条初始化赋值（100–102），从 103 开始写 `while(a)` 条件真/假双出口（真进 105，假跳出口 116）。',
          '循环体内按 `n++`、`h=h*2` 拆成临时变量 `t1, t2`，`if` 真跳 `a=0`，**两边结尾都别忘 `j 103` 回跳条件判断**！',
        ],
        answer: '对折 24 次（0.5×2²⁴ = 8,388,608 < 8,848,000，25 次超过；官方解答近似写 24）。',
        codeBlock: {
          caption: '官方四元式序列（100–116）',
          code: `100  (:=, 0,   _,       n)
101  (:=, 1,   _,       a)
102  (:=, 0.5, _,       h)
103  (jtrue, a, _,    105)
104  (j,     _, _,    116)
105  (+,  n,   1,      t1)
106  (:=, t1,  _,       n)
107  (*,  h,   2,      t2)
108  (:=, t2,  _,       h)
109  (j>=, h, 8848000, 111)
110  (j,   _, _,      103)
111  (:=, 0,  _,       a)
112  (j,   _, _,      103)
116  // 程序出口`,
        },
      },
      {
        code: 'T11',
        type: '四元式翻译（for 循环）',
        title: '求自然底数 e 的 for 循环转四元式',
        fullPrompt: `11. 求自然对数的底数 e 的程序段如下，将该程序段翻译成四元式序列：
e=1, n=1;
for( i=1; 1/n>=0.000001; i++ ) {
  n=n*i;
  e=e+1/n;
}`,
        hints: ['`for(init; cond; step) body` 翻译顺序永远是：`init → cond（真进体/假跳出） → body → step → j cond`！'],
        answer: '循环体 106–112 完成后，末尾 `113 (j, _, _, 103)` 回跳条件判断。',
        codeBlock: {
          caption: '官方四元式序列（100–116）',
          code: `100  (:=, 1,  _, e)
101  (:=, 1,  _, n)
102  (:=, 1,  _, i)
103  (/,  1,  n, t1)
104  (j>=, t1, 0.000001, 106)
105  (j,  _,  _, 116)
106  (*,  n,  i, t2)
107  (:=, t2, _, n)
108  (/,  1,  n, t3)
109  (+,  e,  t3, t4)
110  (:=, t4, _, e)
111  (+,  i,  1, t5)
112  (:=, t5, _, i)
113  (j,  _,  _, 103)
116  // 程序出口`,
        },
      },
      {
        code: 'T14, T15, T18',
        type: '术语 + 简答 + 逆波兰复原',
        title: '属性文法术语 · 中间代码形式 · 逆波兰复原',
        fullPrompt: `14. 解释术语：属性、属性文法、继承属性、综合属性、语义子程序、语法制导的翻译、翻译模式。
15. 为什么要生成中间代码？常见的中间代码有哪几种形式？
18. 请把逆波兰式 ab+cde3-/+8*+ 复原成中缀表达式。`,
        hints: ['T18 用一个栈从左到右扫描：遇操作数入栈，遇双目运算符弹 2 个（**先弹右操作数，后弹左操作数！**），拼成 `(左 op 右)` 再压回去。'],
        answer:
          'T14：综合属性=右部向上算；继承属性=左部/左侧兄弟向下或向右传；翻译模式=把语义动作嵌入产生式右部规定执行时机。\nT15 原因：易移植、利优化、结构清晰、易调试。形式：逆波兰式、抽象语法树(AST)、三元式、间接三元式、四元式。\nT18：`(a + b) + (c + d / (e - 3)) * 8`。',
      },
    ],
  },
  {
    id: 'hw6',
    num: 6,
    title: '第 6 次作业 · 运行时存储组织',
    chapterRef: '第 6 章',
    deadline: '2026-11-29 23:59',
    assigned: 'T1, T7, T8, T11',
    focus: 'DISPLAY 表、连接数据、三种分配策略、四种参数传递方式',
    problems: [
      {
        code: 'T1',
        type: '单选题 (1)-(8)',
        title: '运行时存储与 DISPLAY 表选择 8 题',
        fullPrompt: `(1) 分配数据空间的基本策略分为：A.栈式和堆式 B.局部和整体 C.静态和动态 D.运行前分配
(2) DISPLAY 表中记录了：A.连接数据 B.嵌套层次 C.返回地址 D.入口地址
(3) P1 调用 P2 时，连接数据不包含：A.嵌套层次显示表 B.老 SP C.返回地址 D.全局 DISPLAY 地址
(4) 堆式分配申请释放遵守：A.先请先放 B.先请后放 C.后请先放 D.任意
(5) 栈式分配过程返回时应做：A.保护老 SP B.恢复老 SP C.保护老 TOP D.释放 TOP
(6) 若活动记录中没有 DISPLAY 表，说明：A.不许递归 B.不许嵌套定义 C.都不许 D.都允许
(7) 两个不同过程的活动，其生存期是：A.重叠不嵌套 B.不重叠却嵌套 C.重叠且嵌套 D.都不
(8) 动态存储分配含义是：A.运行阶段分配 B.编译阶段分配 C.编译分配运行可改 D.都不是`,
        hints: ['第 (1) 题别选 A（栈/堆是动态下面的二级分类！）；第 (6) 题记住“递归不需要 DISPLAY 表，嵌套定义过程才需要！”'],
        answer: '(1)C (2)B (3)A (4)D (5)B (6)B (7)C (8)A',
      },
      {
        code: 'T7 & T8 & T11',
        type: '三大必背简答',
        title: '三种分配策略 · 四种传参 · 编译与运行联系',
        fullPrompt: `7、常见的存储分配策略有哪几种？叙述何时使用何种存储分配策略。
8、常用的参数传递方式有哪几种？各种方式有什么区别？
11、为什么需要运行时存储分配？一个源程序是如何与运行时存储分配联系在一起的？`,
        hints: ['传名（call-by-name）就像文本替换，每次用到形参才重新算一遍实参表达式；传结果（copy-out）是结束时才拷回实参。'],
        answer:
          'T7：静态分配（全局/静态，编译期定死、不支持递归）；栈式动态（局部/形参/递归，LIFO 自动回收）；堆式动态（链表/树，按需任意顺序申请释放）。\nT8：① 传值（副本，C 默认）；② 传地址（共享单元）；③ 传名（文本替换、每次重算）；④ 传结果（入口拷入、返回拷回）。\nT11：因递归/动态数组大小编译期未知；编译器算好相对偏移并在目标代码里插入分配/释放/寻址指令，运行时执行这些指令。',
      },
    ],
  },
  {
    id: 'hw7',
    num: 7,
    title: '第 7 次作业 · 代码优化',
    chapterRef: '第 7 章',
    deadline: '2026-12-06 23:59',
    assigned: 'T1, T2, T3, T11',
    focus: '基本块划分 3 规则、CFG 流图、回边与必经结点、循环优化三板斧',
    problems: [
      {
        code: 'T1',
        type: '单选题 (1)-(10)',
        title: '优化目标、基本块与循环选择 10 题',
        fullPrompt: `(1) 优化可生成____目标代码：A.时间短 B.空间小 C.时间短空间大 D.时间短且空间小
(2) 不是针对循环的优化：A.强度削弱 B.删归纳变量 C.删多余运算 D.代码外提
(3) 基本块具有：A.一个入口一个出口 B.一入多出 C.多入一出 D.多入多出
(4) ____不能作为基本块入口：A.首句 B.条件转移目标 C.无条件转移下一条 D.无条件转移目标
(5) 基本块内优化：A.外提/删归纳 B.删多余运算/删无用赋值 C.强度削弱/外提 D.展开/合并
(6) 程序流图中循环是____的结点序列：A.非连通单入口 B.强连通多入口 C.非连通多入口 D.强连通单入口
(7) 必经结点二元关系不满足：A.自反性 B.传递性 C.反对称性 D.对称性
(8) 回边 a→b 组成的循环包含：A.a,b+到b不经a B.a,b+到a不经b C.仅a+到a不经b D.仅b+到b不经a
(9) “不变运算”要求每个运算对象：A.常数 B.循环内定值 C.循环外定值 D.常数或循环外定值
(10) 代码外提要求中错误的是：A.必经所有出口 B.L中他处未再定值 C.B和C必须是常量 D.引用点只由S到达`,
        hints: ['第 (4) 题注意官方答案选 C（无条件转移后的下一条顺序执行不到）；第 (8) 题回边 `a→b` 一定是“从 `a` 出发往回找能到达 `a` 且不穿过入口 `b`”。'],
        answer: '(1)D (2)C (3)A (4)C (5)B (6)D (7)D (8)B (9)D (10)C',
      },
      {
        code: 'T2 & T11',
        type: '简答 + 填空',
        title: '局部/循环/全局优化与循环三措施',
        fullPrompt: `2、何谓局部优化、循环优化和全局优化？优化工作在编译的哪个阶段进行？
11、填空：就优化范围来说，分___优化和___优化。循环优化属于___优化。循环优化主要采用的三项措施是___、___、___。`,
        hints: ['循环三板斧背死：代码外提、强度削弱、删除归纳变量。'],
        answer:
          'T2：局部=基本块内；循环=针对循环；全局=跨基本块/整个过程。主要在中间代码阶段完成。\nT11：局部、全局、全局；代码外提、强度削弱、删除归纳变量。',
      },
      {
        code: 'T3',
        type: '基本块划分 + CFG（样题 Q6 同源）',
        title: '划分 B1–B5 并画出程序流图',
        fullPrompt: `3、将下面程序划分为基本块并作出其程序流图：
read(A,B)
F=1
C=A*A
D=B*B
if C<D goto L1
E=A*A
F=F+1
E=E+F
write(E)
halt
L1: E=B*B
F=F+2
E=E+F
write(E)
if E>100 goto L2
halt
L2: F=F-1
goto L1`,
        hints: ['按 3 条入口规则找刀口：首句 `read`、`L1:`、`L2:`、`if C<D` 的下一条 `E=A*A`、`if E>100` 的下一条 `halt` → 刚好切出 5 块！'],
        answer:
          'B1（read→if C<D goto L1）→ B2（E=A*A→halt）；B1→B3（L1→if E>100 goto L2）；B3→B4（halt）；B3→B5（L2: F=F-1; goto L1）；回边 B5 → B3 构成循环 {B3, B5}。',
      },
    ],
  },
  {
    id: 'hw8',
    num: 8,
    title: '第 8 次作业 · 目标代码生成',
    chapterRef: '第 8 章',
    deadline: '2026-12-13 23:59',
    assigned: 'T1, T2, T6, T7',
    focus: '目标代码形式、80x86 汇编生成、DIV 前 XOR DX,DX、活跃信息反向数据流',
    problems: [
      {
        code: 'T1',
        type: '单选题 (1)-(3)',
        title: '代码生成器基本原则选择 3 题',
        fullPrompt: `(1) 评价一个代码生成器最重要的指标是：A.正确性 B.高效性 C.简洁性 D.维护性
(2) 目标代码通常有：A.可立即执行机器码 B.汇编语言代码 C.待装配机器码模块 D.A~C项
(3) 设计代码生成器要考虑：A.具体机器结构 B.指令格式 C.字长及寄存器个数种类 D.A~C项`,
        hints: ['没有正确性，速度再快都是错的！'],
        answer: '(1)A · (2)D · (3)D',
      },
      {
        code: 'T2',
        type: '汇编代码生成（样题 Q7 同源）',
        title: '用 AX/BX 为 5 条四元式生成 80x86 汇编',
        fullPrompt: `2、对下列四元式序列生成目标代码（其中 V 是基本块出口的活跃变量，R0/R1 即 AX/BX 是可用寄存器）：
T = A - B
S = C + D
W = E - F
U = W / T
V = U * S`,
        hints: [
          '只有 `AX`、`BX` 两个寄存器，而 `T, S, W` 三个临时结果要同时活到后面用，所以必须把至少一个（比如 `S`）溢出到内存 `MOV S, AX`！',
          '80x86 的无符号 `DIV BX` 默认除被除数是 `DX:AX`，所以 **`DIV` 前一定要先 `XOR DX, DX` 清零高 16 位！**（有符号 `IDIV` 用 `CWD`）',
        ],
        answer: 'V 在基本块出口活跃，最后必须写回内存 `MOV V, AX`。',
        codeBlock: {
          caption: '官方 80x86 目标代码',
          code: `MOV  AX, A
SUB  AX, B       ; AX = T
MOV  BX, AX      ; BX = T (保住 T)
MOV  AX, C
ADD  AX, D       ; AX = S
MOV  S, AX       ; 寄存器不够，S 溢出暂存内存
MOV  AX, E
SUB  AX, F       ; AX = W
XOR  DX, DX      ; 无符号除法 DIV 前清零 DX!
DIV  BX          ; AX = W / T = U
MUL  S           ; AX = U * S
MOV  V, AX       ; V 出口活跃，写回内存`,
        },
      },
      {
        code: 'T6 & T7',
        type: '简答题',
        title: '代码生成 7 大问题 & 引用/活跃信息实现',
        fullPrompt: `6、一个编译程序的目标代码生成阶段主要需要考虑哪些问题？
7、引用信息和活跃信息的作用是什么？如何实现？`,
        hints: ['T7 记住“反向数据流分析”4 个字：先求块内 `use/def`，再逆序迭代 `in/out` 到不动点。'],
        answer:
          'T6：① 选目标指令；② 寄存器分配与溢出；③ 指令顺序安排；④ 运行时地址分配；⑤ 适配硬件特征；⑥ 目标级局部优化；⑦ 控制流跳转处理。\nT7：引用信息记录定值前被引用；活跃信息记该点之后是否还会被用（用于删无用赋值与寄存器分配）。实现：反向数据流分析，迭代计算 `in`/`out` 直到收敛。',
      },
    ],
  },
];

export const LAB_GUIDES: LabGuide[] = [
  {
    id: 'lab1',
    num: 1,
    title: '实验一 · 词法分析（手写 DFA + 算法 2.2–2.5 + Flex）',
    deadline: '2026-11-18 23:59',
    envAndTools: 'MinGW64 (gcc) + Python 3 + win_flex_bison (flex)',
    rawRequirement: `1、请用 C 语言或 Python 语言，编写识别 Sample 语言整数、实数、字符常量、字符串常量的词法分析程序，具体要求见前面（输入格式和输出格式）。要求能够准确识别前面的正确和错误的测试文件。第 1 组：整数；第 2 组：实数；第 3 组：字符常量；第 4 组：字符串常量。

2、请用 C 语言或 Python 语言，编写算法 2.2、算法 2.3、算法 2.4、算法 2.5 程序，要求能够准确运行前面的测试文件。第 1 组：算法 2.2；第 2 组：算法 2.3；第 3 组：算法 2.4；第 4 组：算法 2.5。

3、请编写 Lex 描述文件，完成 Sample 语言的整数、实数、字符常量、字符串常量的词法分析，要求能够准确识别前面的正确和错误的测试文件。第 1 组：整数；第 2 组：实数；第 3 组：字符常量；第 4 组：字符串常量。`,
    bigPicture: '完整走通词法分析 3 条实现路线：手写状态转换图代码 → 把课本 NFA/DFA 算法写成程序 → 用 Flex 描述正则规则自动生成词法分析器。',
    realFiles: [
      'lexical_analyzer_id.l (60 行)',
      'lexical_analyzer_int / real / char / string (.c/.l)',
      'algorithm2-2.c (211 行) ~ algorithm2-5.c',
    ],
    steps: [
      {
        title: 'Part 1：手写 DFA 状态机（种别码 400 / 500 / 700 / 800）',
        approach: '不要一上来写一堆正则表达式！直接对照 PPT 状态转换图，用一个 `state` 整型变量 + `while ((ch = fgetc(fp)) != EOF)` + `switch(state)` 一比一翻译状态转移。遇到带 `*` 号的终态说明多读了一个分隔符，用 `ungetc` 或下标回退 1 位。',
        examLink: '直接对应第 2 章 T1(9)“含回路的状态结点 → 循环语句”和二元组 `(种别码, 属性值)`。',
        keyPoints: [
          '整数（400）：区分十进制 / 八进制 `0` 开头 / 十六进制 `0x/0X`',
          '实数（800）：若没有小数点也没有 `E/e`，按十进制整数 `400` 输出',
          '字符/字符串（500）：遇反斜杠 `\\` 单独进转义状态，放行 `\\n \\t \\\\ \\\' \\"` 等',
        ],
      },
      {
        title: 'Part 2：算法 2.2（NFA → DFA 子集法）怎么下手写',
        approach: '把状态集合表示成定长 `0/1` 位向量 `int set[MAX_STATE_CNT]`，这样判重和求并集就只是简单的 `for` 循环，完全不用写复杂链表或哈希！',
        fileGuides: [
          { file: 'algorithm2-2.c', lines: 'L10–L14', todo: '定义三维转移表 `nfa_trans[from][sym][k]`、计数表 `nfa_trans_cnt` 与符号表 `symbols`' },
          { file: 'algorithm2-2.c', lines: 'L34–L63', todo: '写 `epsilon_closure(src, res)`：把 `src` 里所有为 1 的状态压栈，顺着 `ε`（约定符号 `$`）边做 DFS' },
          { file: 'algorithm2-2.c', lines: 'L64–L82', todo: '写 `move(src, c, res)`：遍历 `src` 中所有状态，把经字符 `c` 能跳到的后继全部标为 1' },
          { file: 'algorithm2-2.c', lines: 'L146–L177', todo: '用 `for (cur_idx = 0; cur_idx < subset_count; cur_idx++)` 当队列 BFS 扩展新子集' },
          { file: 'algorithm2-2.c', lines: 'L178–L211', todo: '标记所有包含 NFA 终态的 DFA 子集为终态，并打印转换表' },
        ],
        pseudoCode: {
          caption: '核心主循环伪代码提示（照着写就能通）',
          code: `subset[0] = epsilon_closure({start_state}); subset_count = 1;
for cur in 0 .. subset_count - 1:
    for each symbol c in alphabet (except ε):
        next = epsilon_closure(move(subset[cur], c))
        if next not empty:
            id = find_or_append(subset, next)
            dfa_trans[cur][c] = id`,
        },
        examLink: '把第 2 章作业 T11 的手算子集法 1:1 翻译成程序。',
        keyPoints: ['注意别把 `ε`（代码里用 `$` 表示）放进 DFA 输出的输入符号循环里！'],
        referenceCode: {
          caption: '完整参考片段（`algorithm2-2.c` L34–L63 & L10–L14）',
          code: `#define MAX_STATE_CNT 20
#define MAX_SUBSET_CNT 50
int nfa_trans[MAX_STATE_CNT][MAX_SYMBOL_CNT][MAX_STATE_CNT];
int nfa_trans_cnt[MAX_STATE_CNT][MAX_SYMBOL_CNT];

void epsilon_closure(int *src_set, int *res_set) {
    memset(res_set, 0, sizeof(int) * MAX_STATE_CNT);
    int stack[MAX_STATE_CNT], top = -1;
    for (int i = 0; i < MAX_STATE_CNT; i++)
        if (src_set[i]) { res_set[i] = 1; stack[++top] = i; }
    int eps_idx = get_symbol_idx('$');
    while (top >= 0 && eps_idx != -1) {
        int cur = stack[top--];
        for (int k = 0; k < nfa_trans_cnt[cur][eps_idx]; k++) {
            int next = nfa_trans[cur][eps_idx][k];
            if (!res_set[next]) { res_set[next] = 1; stack[++top] = next; }
        }
    }
}`,
        },
      },
      {
        title: 'Part 3：Flex（`.l` 文件）三段式编码思路',
        approach: 'Flex 源文件固定用两个 `%%` 切三段：上段写头文件和辅助校验函数（`%{ ... %}`），中段写“正则模式 → C 动作”，下段写 `yywrap()` 和 `main()` 打开输入文件并调 `yylex()`。',
        fileGuides: [
          { file: 'lexical_analyzer_id.l', lines: 'L6–L18', todo: '编写 `is_valid_id(char *s)` 校验首字符为字母、其余为字母或数字' },
          { file: 'lexical_analyzer_id.l', lines: 'L21–L37', todo: '用 `%%` 包裹规则：跳过空行；按行读入后去掉末尾换行符，再调用校验并按 `700` 格式打印' },
          { file: 'lexical_analyzer_id.l', lines: 'L39–L60', todo: '`yywrap()` 返回 1 表示单文件结束；`main()` 用 `fopen(argv[1], "r")` 赋给 `yyin` 后调用 `yylex()`' },
        ],
        examLink: '理解词法生成器工业原理：你写声明规则，工具替你跑 RE→NFA→DFA→最小化。',
        keyPoints: ['`yytext` 自动指向当前匹配词素；编译命令通常为 `flex xxx.l && gcc lex.yy.c -o xxx.exe`'],
        referenceCode: {
          caption: '完整参考代码（`sample/lexical_analyzer_id.l`）',
          code: `%{
#include <stdio.h>
#include <string.h>
#include <ctype.h>
int is_valid_id(char *s) {
    if (!isalpha((unsigned char)s[0])) return 0;
    for (int i = 1; s[i] != '\\0'; i++)
        if (!isalnum((unsigned char)s[i])) return 0;
    return 1;
}
%}
line [^\\n]+(\\n)?
empty \\n
%%
{empty} {}
{line} {
    size_t len = strlen(yytext);
    if (len > 0 && yytext[len-1] == '\\n') yytext[len-1] = '\\0';
    if (is_valid_id(yytext)) printf("700    %s\\n", yytext);
    else                     printf("non-id    %s\\n", yytext);
}
%%
int yywrap() { return 1; }`,
        },
      },
    ],
    pitfall: 'Windows 下文本行尾是 `\\r\\n`，只剥 `\\n` 不剥 `\\r` 会导致合法 Token 被误判为错误！',
  },
  {
    id: 'lab2',
    num: 2,
    title: '实验二 · 自顶向下语法分析（递归下降 + LL(1) 预测分析）',
    deadline: '2026-12-02 23:59',
    envAndTools: 'C (gcc) + Python 3',
    rawRequirement: `请完成第一部分（递归下降 + 预测分析）和第二部分（算法 3.1 First 集、算法 3.2 Follow 集、算法 3.2a 判 LL(1)、算法 3.2b 递归下降、算法 3.3 预测分析程序、算法 3.4 构造预测表）的任务。

鼓励同学们完成第三部分挑战性实验（Sample 常量/变量/函数声明与赋值语句）的任务，完成的本次实验成绩加 20 分。
报告与打包命名示例：<学号>+<姓名>+第2次实验.docx / .zip。`,
    bigPicture: '把第 3 章前半段最硬核的算法全落地：算 First/Follow → 判 LL(1) → 构造预测表 → 写递归下降 & 表驱动预测分析程序。',
    realFiles: [
      'arithmetic_rec_descent.c (130 行)',
      'arithmetic_predictive.c',
      'algorithm3-1.py ~ algorithm3-4.py',
      'Const/Var/Func_DCL_Parsing_*.py',
    ],
    steps: [
      {
        title: '核心任务：照着消左递归文法写递归下降程序',
        approach: '写法超级机械化，记住两条铁律就能 10 分钟写完：① 每一条产生式左部的非终结符 = 1 个 C 函数；② `E\' → +TE\' | ε` 就是 `if (token == \'+\') { match(\'+\'); T(); E_prime(); }`（`ε` 分支就是什么都不做直接 return）。',
        fileGuides: [
          { file: 'arithmetic_rec_descent.c', lines: 'L21–L40', todo: '`nextToken()`：跳过空格/换行，同时维护 `line`/`col` 和出错前的 `err_line`/`err_col`' },
          { file: 'arithmetic_rec_descent.c', lines: 'L41–L60', todo: '`match(char a)` 核对当前字符并前进；`error()` 打印精确行列号并退出' },
          { file: 'arithmetic_rec_descent.c', lines: 'L61–L90', todo: '按文法 `E→TE\'`, `E\'→+TE\'|ε`, `T→FT\'`, `T\'→*FT\'|ε` 写 4 个函数' },
          { file: 'arithmetic_rec_descent.c', lines: 'L91–L107', todo: '写 `F()` 处理 `(E)` 括号匹配与数字终结符' },
          { file: 'arithmetic_rec_descent.c', lines: 'L108–L130', todo: '`main()` 预读第 1 个 token，调用 `E()` 后检查是否到达 `EOF`/结束符 `#`' },
        ],
        examLink: '直接对应第 3 章作业 T9（写无回溯递归子程序）！',
        keyPoints: ['写完 `E()` 千万别忘了在 `main()` 里判断“是否有多余尾巴字符没吃完”'],
        referenceCode: {
          caption: '完整参考片段（`arithmetic_rec_descent.c` L41–L107）',
          code: `void match(char a) { if (token == a) nextToken(); else error(); }
void E()       { T(); E_prime(); }
void E_prime() { if (token == '+') { match('+'); T(); E_prime(); } }
void T()       { F(); T_prime(); }
void T_prime() { if (token == '*') { match('*'); F(); T_prime(); } }
void F() {
    if (token == '(') { match('('); E(); if (token == ')') match(')'); else error(); }
    else if (isdigit(token)) match(token);
    else error();
}`,
        },
      },
      {
        title: '第二部分：First / Follow 不动点迭代 + 预测分析表',
        approach: '用 Python `dict[str, set[str]]` 存 `FIRST` 和 `FOLLOW`，外层套 `while changed:` 反复扫所有产生式，直到一轮扫描没有任何集合新增元素为止（不动点算法）。构造预测表时只要某个 `(非终结符, 终结符)` 格子里被填入超过 1 条产生式，就说明**不是 LL(1) 文法**！',
        examLink: '牢记 FOLLOW 的 3 条规则：初态加 `#`、`A→αBβ` 加 `FIRST(β)-{ε}`、结尾或 `β⇒*ε` 加 `FOLLOW(A)`。',
        keyPoints: ['挑战任务把同一套框架套用到 `const`/`var`/`func` 声明语句即可拿加分'],
      },
    ],
    pitfall: '表驱动 LL(1) 栈程序里，右部 `+TE\'` 入栈时务必**倒序压入**（先 `E\'`、再 `T`、最后 `+`）！',
  },
  {
    id: 'lab3',
    num: 3,
    title: '实验三 · 自底向上语法分析（LR 四族 + 算符优先 + Bison/Yacc）',
    deadline: '2026-12-16 23:59',
    envAndTools: 'C (gcc) + Python 3 + win_flex_bison (bison/yacc)',
    rawRequirement: `请完成第一部分（LR(0)/SLR(1)/LR(1)/LALR(1) 及算符优先程序）、第二部分（算法 3.5a~3.15 全套建表与分析算法）和第三部分（Yacc/Bison 语法分析程序）的任务。

鼓励同学们完成第四部分挑战性实验（布尔/if/for/do-while 语法分析）的任务，完成的本次实验成绩加 20 分。
报告与打包命名示例：<学号>+<姓名>+第3次实验.docx / .zip。`,
    bigPicture: '完整对比自底向上两大家族：LR(0)/SLR(1)/LR(1)/LALR(1) 自动机与分析表 + 算符优先关系表/函数 + 工业级生成器 `arithmetic_plus_plus.y`。',
    realFiles: [
      'g[3.6]_Parsing_lr0.c ~ g[3.10]_Parsing_slr1_ambiguous.c',
      'algorithm3-5a~3-15.py',
      'arithmetic_plus_plus.y (113 行)',
    ],
    steps: [
      {
        title: 'Part 1 & 2：双栈驱动 LR 分析器编码思路',
        approach: '同时维护 `state_stack` 与 `sym_stack` 两个栈（初始压入 `0` 和 `#`）。每轮取栈顶状态 `s` 和当前输入 `a`，查 `ACTION[s, a]`：是 `shift t` 就把 `a` 和 `t` 分别压栈并前移输入；是 `reduce k` 就按产生式 `k` 的右部长度 `len` **同时弹出两个栈 `len` 次**，再把左部 `A` 和 `GOTO[新栈顶状态, A]` 压回！',
        examLink: '直接对应第 3 章作业 T20、T22、T44 与样题 Q3（SLR(1) 栈演示）。',
        keyPoints: ['遇到 ε 产生式归约时 `len = 0`，不弹栈直接查 GOTO 压入新状态'],
      },
      {
        title: 'Part 3：Bison / Yacc（`arithmetic_plus_plus.y`）编码指点',
        approach: '先用 `%left` / `%nonassoc` 声明运算符优先级与结合性（排在后面的优先级更高！），再用 `error NEWLINE { yyerrok; yyclearin; }` 给每行加“错误恢复”，这样一行写错了不会导致整份测试文件直接中断。',
        fileGuides: [
          { file: 'arithmetic_plus_plus.y', lines: 'L15–L18', todo: '声明 `%token` 与 `%left PLUS MINUS` / `%left MUL DIV` / `%nonassoc UMINUS`' },
          { file: 'arithmetic_plus_plus.y', lines: 'L25–L39', todo: '在 `line` 规则中写正常输出分支与 `error NEWLINE` 错误恢复分支' },
          { file: 'arithmetic_plus_plus.y', lines: 'L40–L56', todo: '写 `E/T/U/F` 产生式，单目负号用 `%prec UMINUS` 提升优先级' },
          { file: 'arithmetic_plus_plus.y', lines: 'L65–L95', todo: '手写简化 `yylex()` 把字符映射为 Token 枚举值并同步缓存整行用于报错打印' },
        ],
        examLink: '完美串联第 3 章二义性消解与第 4 章 T1(5)“错误局部化”。',
        keyPoints: ['`yyerrok` 通知解析器重置错误状态，`yyclearin` 丢弃引起出错的当前前瞻符号'],
        referenceCode: {
          caption: '完整参考片段（`arithmetic_plus_plus.y` L15–L56）',
          code: `%token PLUS MINUS MUL DIV LPAREN RPAREN ID NEWLINE
%left PLUS MINUS
%left MUL DIV
%nonassoc UMINUS
%%
line : E NEWLINE     { line_buf[line_pos] = '\\0'; printf("expr = %s      Syntax OK\\n", line_buf); reset_line(); }
     | error NEWLINE { line_buf[line_pos] = '\\0'; printf("expr = %s      Syntax Error\\n", line_buf); reset_line(); yyerrok; yyclearin; }
     | NEWLINE       { reset_line(); }
     ;
E : U | E PLUS T | E MINUS T ;
T : T MUL F | T DIV F | F ;
U : MINUS T %prec UMINUS | T ;
F : LPAREN E RPAREN | ID ;`,
        },
      },
    ],
    pitfall: '手写 LR 归约时最常见 Bug：只弹了符号栈没弹状态栈（或者 `len` 算错 1），查出来的 `GOTO` 立刻全乱！',
  },
  {
    id: 'lab4',
    num: 4,
    title: '实验四 · 语义分析 + 优化 + 目标代码 + 完整 Sample 编译器',
    deadline: '2026-12-30 23:59',
    envAndTools: 'C (gcc) + Python 3 + DOSBox / uasm64',
    rawRequirement: `请分别编写 Sample 语言（增加一维数组）的语法分析、语义分析（生成中间代码）、目标代码生成（生成汇编语言程序）的程序，并进行测试（测试程序包括 if-else、for、while、do-while、一维数组、函数等元素）。`,
    bigPicture: '终极大合体！在实验二/三的语法骨架上注入语义计算与符号表，并串起算法 7.1–7.3b（优化）、算法 8.1–8.5（代码生成）与完整 Sample 编译器。',
    realFiles: [
      'arithmetic_rec_descent_semantics.c (114 行)',
      'algorithm7-1.py ~ algorithm7-3b.py',
      'algorithm8-1.py ~ algorithm8-5.py',
      'sample_syntax.py → sample_semantics.py → sample_object.py',
    ],
    steps: [
      {
        title: 'Part 1：把实验二 `void E_prime()` 改成带继承属性的求值函数',
        approach: '不要重新写一个栈！只需给实验二 `arithmetic_rec_descent.c` 的 5 个函数加上 `double` 返回值，并给 `E_prime` 和 `T_prime` **增加一个参数 `double inherit`** 把左侧已算出的值顺着递归传下去。左结合 `a+b+c` 就会自然算成 `((a+b)+c)`！',
        fileGuides: [
          { file: 'arithmetic_rec_descent_semantics.c', lines: 'L7–L11', todo: '把函数原型改为返回 `double`，`E_prime`/`T_prime` 接收 `double inherit`' },
          { file: 'arithmetic_rec_descent_semantics.c', lines: 'L21–L37', todo: '`E()` 先算 `t = T()` 再 `return E_prime(t)`；`E_prime` 遇 `+` 递归 `E_prime(inherit + t)`，否则直接返回 `inherit`' },
          { file: 'arithmetic_rec_descent_semantics.c', lines: 'L38–L54', todo: '同理把 `T()` 和 `T_prime(inherit)` 写成乘法累积传递' },
          { file: 'arithmetic_rec_descent_semantics.c', lines: 'L55–L75', todo: '`F()` 遇括号递归调 `E()`，遇数字返回 `*p - \'0\'`' },
        ],
        pseudoCode: {
          caption: '实验二 → 实验四 的最小改造提示',
          code: `// 实验二（纯语法）: void E_prime() { if ('+') { match('+'); T(); E_prime(); } }
// 实验四（加继承属性）: 左侧结果通过参数 inherit 传下去！
double E_prime(double inherit) {
    if (*p == '+') { match('+'); t = T(); return E_prime(inherit + t); }
    return inherit;
}`,
        },
        examLink: '一眼看透第 5 章作业 T14“继承属性 vs 综合属性”在真实代码里长啥样。',
        keyPoints: ['声明语句翻译重在填写符号表 + 拦截重复定义/类型错误', '控制流语句（if/for/while/do-while）核心是生成四元式与跳转地址回填（Backpatching）'],
        referenceCode: {
          caption: '完整参考片段（`arithmetic_rec_descent_semantics.c` L21–L54）',
          code: `double E() {
    double t = T();
    return E_prime(t);
}
double E_prime(double inherit) {
    if (*p == '+') {
        match('+');
        double t = T();
        return E_prime(inherit + t);
    }
    return inherit;
}
double T() {
    double f = F();
    return T_prime(f);
}
double T_prime(double inherit) {
    if (*p == '*') {
        match('*');
        double f = F();
        return T_prime(inherit * f);
    }
    return inherit;
}`,
        },
      },
      {
        title: 'Part 2 & 3：算法 7.1–7.3b（优化）与 8.1–8.5（代码生成）',
        approach: '① `algorithm7-1.py`：先用正则剥离行号并建 `line_no_map`，再按 3 条入口规则标 `is_leader[]` 切分基本块；② `7-2` 用哈希表记录节点三元组 `(op, left, right)` 实现公共子表达式复用；③ `8-1` **从基本块最后一句倒着往前扫**维护每个变量的 `(活跃, 下次引用行号)`！',
        examLink: '完美对应样题 Q6（基本块 + 回边）与样题 Q7 / 作业 8 T2（80x86 汇编生成）！',
        keyPoints: ['最后把 `sample_syntax.py` → `sample_semantics.py` → `sample_object.py` 串联起来，就是完整的 Sample 编译器'],
      },
    ],
    pitfall: '实现 `if-else`、`while`、`for` 四元式时最易写错跳转行号——一定要先记下占位四元式下标，等真正生成目标语句时再回填地址！',
  },
];
