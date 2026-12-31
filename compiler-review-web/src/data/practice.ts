export type DiagramKey =
  | 't1-even-zero'
  | 't1-dfa-vs-pda'
  | 't1-chomsky'
  | 't1-double-a'
  | 't4-equiv'
  | 't11-nfa-raw'
  | 't11-nfa'
  | 't11-subset-demo'
  | 't11-dfa'
  | 't13-counter'
  | 't14-options'
  | 't14-dfa'
  | 'hw3-t10-ll1'
  | 'hw3-t45-1'
  | 'hw3-t45-2';

export interface HwProblem {
  code: string;
  type: string;
  /** 简洁标题 */
  title: string;
  /** 完整抄录的原题目（无需再切回 PDF） */
  fullPrompt: string;
  /** 原题区展示的图（不剧透） */
  promptDiagram?: DiagramKey;
  /** 默认展示的解题思路 / 思考引导 */
  hints: string[];
  /** 以下为参考答案区（默认隐藏，点击按钮才展开） */
  answer: string;
  explain?: string;
  /** 参考答案区前置图（如解题第 1 步预处理图，点击展开后可见） */
  answerPrepDiagram?: DiagramKey;
  /** 参考答案区展示的图（点击展开后可见） */
  answerDiagram?: DiagramKey;
  codeBlock?: {
    caption: string;
    code: string;
  };
  table?: {
    caption?: string;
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
        code: 'T1(1)',
        type: '单选题',
        title: '编译程序基本叙述判断',
        fullPrompt: `(1) 下列叙述中正确的是______。
A．编译程序是将高级语言程序翻译成等价的机器语言程序的程序
B．机器语言因其使用过于困难，所以现在计算机根本不使用机器语言
C．汇编语言是计算机唯一能够直接识别并接受的语言
D．高级语言接近人们的自然语言，但其依赖具体机器的特性是无法改变的`,
        hints: ['先排除把“汇编”当成硬件唯一语言、或说“不用机器语言”的明显错项。'],
        answer: 'A',
        explain: '机器语言才是硬件唯一直接识别的语言，底层仍在执行；汇编需要汇编器翻译；高级语言独立于具体机器、可移植。',
      },
      {
        code: 'T1(2)',
        type: '单选题',
        title: '分成若干“遍（Pass）”的目的',
        fullPrompt: `(2) 将编译程序分成若干个“遍”是为了______。
A．提高编译程序的执行效率
B．使编译程序的结构更加清晰
C．利用有限的机器内存并提高机器的执行效率
D．利用有限的机器内存但降低了机器的执行效率`,
        hints: ['分多遍要反复读写中间文件，所以会“降低速度”换“省内存”。'],
        answer: 'D',
        explain: '划分多遍主要为了缓解内存不足（也能使结构更清晰），但每遍读写中间文件会降低执行效率。',
      },
      {
        code: 'T1(3)',
        type: '单选题',
        title: '构造编译程序应掌握的要素',
        fullPrompt: `(3) 构造编译程序应掌握______。
A．源程序    B．目标语言    C．编译方法    D．以上三项`,
        hints: ['从“翻译什么 → 翻成什么 → 怎么翻”三个维度想。'],
        answer: 'D',
        explain: '构造编译器需同时掌握源程序（源语言）、目标语言、编译方法三方面。',
      },
      {
        code: 'T1(4)',
        type: '单选题',
        title: '编译程序绝大多数时间花在哪里？',
        fullPrompt: `(4) 编译程序绝大多数时间花在______上。
A．出错处理    B．词法分析    C．目标代码生成    D．表格管理`,
        hints: ['回忆“六个阶段全程都要频繁查填同一个东西”——符号表！'],
        answer: 'D',
        explain: '各阶段都要频繁查找和填入符号表，因此绝大多数时间消耗在表格管理上。',
      },
      {
        code: 'T1(5)',
        type: '单选题',
        title: '编译程序的工作对象',
        fullPrompt: `(5) 编译程序是对______。
A．汇编程序的翻译    B．高级语言程序的解释执行    C．机器语言的执行    D．高级语言的翻译`,
        hints: ['区分编译（翻译高级语言）vs 汇编（翻译汇编语言）vs 解释（边译边执）。'],
        answer: 'D',
        explain: '编译程序的功能是对高级语言源程序进行翻译，生成等价的目标程序。',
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
        table: {
          caption: '专有名词英文词源 & 词根拆解（辅助理解与记忆）',
          headers: ['专有名词', '英文词根拆解', '词源故事 & 同源词', '怎么辅助理解'],
          rows: [
            [
              '**Lexical / Lexer / Scanner**\n词法 / 词法分析器 / 扫描器',
              '`lex-`（词）+ `-ical`（……的）\n`Lexer` = `lex` + `-er`（执行者简写）\n`Scan` + `-er`（执行者）',
              '`lex-` 来自古希腊语 `lexis`（词、表达），源自 `legein`（说、读、挑选）。同源词：`lexicon`（词典）、`lexeme`（词素）、`dyslexia`（阅读障碍）。`Scanner` 来自拉丁语 `scandere`（攀登 → 逐格扫描）。',
              '先**逐字扫描**字符流，把连在一起的字母串切成词典里的一个个“**词**”。顺手区分：`Lexeme` 是源码原串，`Token` 是贴完标签后的记号。',
            ],
            [
              '**Token**\n单词符号 / 记号',
              '单词本体（不可再拆）',
              '源自古英语 `tacen`（记号、标志、凭证），与德语 `Zeichen`（符号）同源，也和英语 `teach`（指点/出示）同根。',
              '像游乐场/地铁的**代币凭证**：语法分析器像检票机，只关心 `<ID>`、`<NUM>` 这类标签，不用重新读每个字符。',
            ],
            [
              '**Keyword / Identifier**\n关键字 / 标识符',
              '`key`（钥匙/关键）+ `word`（词）\n`idem`（相同）+ `-ficare`（使成为）+ `-er`',
              '`Identifier` 来自拉丁语 `idem`（同一个）+ `-ficare`（造出/确认），字面即“让人认出是同一个东西”。同源词：`identity`（身份）、`identical`（完全相同的）。',
              '`Keyword` 是语言预留的“**钥匙词**”（`if`/`while`）；`Identifier` 是你给变量/函数起的“**身份证名**”。',
            ],
            [
              '**Literal / Delimiter**\n字面量 / 界符',
              '`littera`（字母、字面）+ `-al`\n`de-`（划开）+ `limes`（边界）+ `-er`',
              '`Literal` 来自拉丁语 `littera`（字母、文字），同源词：`literature`（文学）、`literacy`（识字）。`Delimiter` 来自拉丁语 `de-` + `limes`（疆界），同源词：`limit`（限制）。',
              '`Literal` 就是直接写在代码**字面上**的值（`42`、`"hi"`）；`Delimiter` 是把代码切开的**边界符**（`;`、`,`、`{}`）。',
            ],
            [
              '**Syntax / Parser**\n语法 / 语法分析器',
              '`syn-`（一起）+ `tax-`（排列）\n`pars`（部分）→ `parse` + `-er`',
              '`Syntax` 来自古希腊语 `syntaxis`（共同排列的秩序）。同源词：`sync`（同步）、`synthesis`（合成）、`taxonomy`（分类学）。`Parser` 来自拉丁语 `pars`（部分），原指把句子拆成词性成分；同源词：`part`、`partial`。',
              '`Syntax` 管词**怎么按秩序排在一起**才合法；`Parser` 把句子拆成**主谓宾结构树**（`Parse Tree`）。',
            ],
            [
              '**Semantic**\n语义',
              '`sema`（记号/含义）+ `-ntic`（……的）',
              '来自古希腊语 `semantikos`（有意义的、能指示的），词根 `sema` 表示“信号、含义”。同源词：`semaphore`（信号旗、操作系统里的**信号量**）、`semiology`（符号学）。',
              '语法只管“句子通不通”，语义才管“**有没有意义/合不合理**”（如 `int x = "abc"` 类型错误、变量未声明）。',
            ],
            [
              '**Intermediate Representation (IR)**\n中间代码 / 中间表示',
              '`inter-`（之间）+ `medius`（中间）+ `-ate`\n`re-`（再）+ `present`（呈现）',
              '`inter-` + `medius` = 处在两头之间的。同源词：`interface`（接口）、`Internet`（网间网）、`media`（媒介）。`Representation` 即“换一种形式重新呈现”。',
              '夹在“高级语言前端”和“CPU 机器码后端”之间的**通用普通话/世界语**，把前后端解耦。',
            ],
            [
              '**Quadruple / RPN**\n四元式 / 逆波兰式',
              '`quattuor`（四）+ `-plus`（重/倍）\n`Reverse` + `Polish` + `Notation`',
              '`Quadruple` 来自拉丁语 `quattuor`（四），同源词：`quad`（四核/象限）、`quarter`（1/4）、`triple`（三元式）。`Polish` 指波兰数学家 Jan Łukasiewicz（他发明前缀波兰式，把运算符反过来放后面就叫**逆波兰式**）。',
              '四元式就是 **4 个格子一组的指令条** `(op, arg1, arg2, result)`；RPN 就是“**后缀表达式**”，天然用栈求值。',
            ],
            [
              '**Code Optimizer**\n代码优化器',
              '`optimus`（最好的）+ `-ize`（使……化）+ `-er`',
              '来自拉丁语 `optimus`（`bonus`“好”的最高级，意为“最好的”）。同源词：`optimal`（最优的）、`optimism`（乐观主义）。',
              '前提是**等价变换**（结果不变），在此基础上尽量改得**最快、最省内存**。',
            ],
            [
              '**Target / Codegen**\n目标代码生成器',
              '`targe`（小圆盾 → 靶子）\n`Code` + `gen-`（产生）+ `-er`',
              '`Target` 来自古法语 `targe`（练箭时用的圆盾靶子）。`Generator` 来自拉丁语 `generare`（生育、产生）；同源词：`gene`（基因）、`generate`（生成）、`engine`（引擎）。`Codegen` 是工程常用简写。',
              '编译器瞄准的那台目标机器就是**靶子**，`Codegen` 把中间代码“**生产**”成该机器的汇编/机器码。',
            ],
            [
              '**Symbol Table Manager**\n表格管理程序',
              '`syn-`（一起）+ `bol-`（抛/投）\n`tabula`（木板 → 表格）',
              '`Symbol` 来自古希腊语 `symbolon`：古人把一块信物掰成两半，以后**合到一起**就能认出对方；`ballein`（抛）同源词有 `ballistic`（弹道）、`problem`（抛到面前的难题）。`Table` 来自拉丁语 `tabula`（木板、清单）。',
              '标识符在词法、语法、语义、代码生成里反复碰头，靠这张“**信物对账表**”统一查改它的名字、类型、地址。',
            ],
            [
              '**Error Handler / Recovery**\n错误处理 / 恢复',
              '`errare`（走岔路）\n`hand`（手）+ `-le` + `-er`\n`recuperare`（重新找回）',
              '`Error` 来自拉丁语 `errare`（偏离正道、游荡），同源词：`err`、`erratic`。`Recovery` 来自拉丁语 `recuperare` → 古法语 `recovrer`（重新拿回，**不是** `re-` + `cover`！）。',
              '代码“**走岔路**”时，`Handler` 伸手“**接住**”并报错，再 `Recovery` **找回正轨**继续往下检查，避免一错就停。',
            ],
          ],
        },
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
        code: 'T1(1)',
        type: '单选题',
        title: '词法分析所依据的规则',
        fullPrompt: `(1) 词法分析所依据的是____。
A．语义规则    B．构词规则    C．语法规则    D．等价变换规则`,
        hints: ['三阶段一一对应：词法→构词、语法→语法、语义→语义。'],
        answer: 'B',
        explain: '词法分析依据构词规则（常用正规式描述）。',
      },
      {
        code: 'T1(2)',
        type: '单选题',
        title: '词法分析器的输入',
        fullPrompt: `(2) 词法分析器的输入是____。
A．单词符号串    B．源程序    C．语法单位    D．目标程序`,
        hints: ['词法分析是编译的第一站，面前摆着什么？'],
        answer: 'B',
        explain: '词法分析器输入是源程序字符串（字符流），输出单词符号串。',
      },
      {
        code: 'T1(3)',
        type: '单选题',
        title: '词法分析器的输出',
        fullPrompt: `(3) 词法分析器的输出是____。
A．单词的种别编码
B．单词的种别编码和自身的值
C．单词在符号表中的位置
D．单词自身值`,
        hints: ['既要告诉语法分析器“这是哪类词（如标识符）”，也要告诉它“具体叫什么（如 count）”。'],
        answer: 'B',
        explain: '输出二元组：`(单词种别编码, 单词自身的值)`。',
      },
      {
        code: 'T1(4)',
        type: '单选题',
        title: '图 2-36 状态转换图接受的字集',
        fullPrompt: `(4) 状态转换图（见图 2-36）接受的字集为____。
A．以 0 开头的二进制数组成的集合
B．以 0 结尾的二进制数组成的集合
C．含奇数个 0 的二进制数组成的集合
D．含偶数个 0 的二进制数组成的集合`,
        promptDiagram: 't1-even-zero',
        hints: ['看 `X` 既是初态又是终态，空串（0 个 `0`）直接接受；每读一个 `0` 翻转 `X⇄Y`，读 `1` 不变。'],
        answer: 'D',
        explain: 'X 代表已读到偶数个 0，Y 代表奇数个 0；1 为自环不改变奇偶性。',
      },
      {
        code: 'T1(5)',
        type: '单选题',
        title: 'NFA 与 DFA 的等价性',
        fullPrompt: `(5) 对于任一给定的 NFA M，____一个 DFA M'，使 L(M)=L(M')。
A．一定不存在    B．一定存在    C．可能存在    D．可能不存在`,
        hints: ['子集构造法（算法 2.2）是不是对所有 NFA 都管用？'],
        answer: 'B',
        explain: 'NFA 与 DFA 识别能力完全等价，任何 NFA 一定存在等价的 DFA。',
      },
      {
        code: 'T1(6)',
        type: '单选题',
        title: 'DFA 适用于哪个阶段？',
        fullPrompt: `(6) DFA 适用于____。
A．定理证明    B．语法分析    C．词法分析    D．语义加工`,
        hints: ['想清楚：DFA 只有有限个状态、没有栈！能数无限层括号嵌套吗？'],
        answer: 'C',
        answerDiagram: 't1-dfa-vs-pda',
        explain: 'DFA 用于**词法分析**（构词规则无需记忆嵌套深度）；**语法分析**必须用带栈的 PDA/CFG！',
      },
      {
        code: 'T1(7)',
        type: '单选题',
        title: '正则表达式描述词法（找错项）',
        fullPrompt: `(7) 下面用正规表达式描述词法的论述中，不正确的是____。
A．词法规则简单，采用正规表达式已足以描述
B．正规表达式的表示比上下文无关文法更加简洁、直观和易于理解
C．正规表达式描述能力强于上下文无关文法
D．有限自动机的构造比下推自动机简单且分析效率高`,
        hints: ['乔姆斯基谱系：正则语言（DFA） ⊂ 上下文无关语言（PDA/CFG），谁更强？', '小心命题陷阱：不要把“更简洁/更高效”误以为“表达能力更强”。'],
        answer: 'C',
        answerDiagram: 't1-chomsky',
        explain:
          '逐项精解（本题选**错误项 C**）：\n• **A 正确**：词法单位（标识符、常数、关键字、界符）一般不含“任意深度嵌套”，正则表达式（Regular Expression）完全足够描述。\n• **B 正确**：同一规则用正则写更简洁直观。例如标识符用正则只需 `[a-zA-Z_][a-zA-Z0-9_]*` 一行；若用 CFG 要写 `Id → Letter Rest`、`Rest → Letter Rest | Digit Rest | ε` 好几条产生式。\n• **C 错误（答案！）**：完全说反了！按**乔姆斯基谱系**，正则语言（3 型）是上下文无关语言（2 型）的**真子集（3 型 ⊂ 2 型）**，正则表达能力**弱于** CFG。杀手级反例：`a^n b^n`（如任意层嵌套括号 `((()))`）正则写不出来（DFA 只有有限个状态，数不清任意大的 `n`），但 CFG 只需 `S → aSb | ε` 一行就搞定。\n• **D 正确**：有限自动机（DFA/NFA）没有栈，靠一张状态转移表扫一遍字符流即可，构造简单且运行严格 `O(n)`；下推自动机（PDA）要维护栈状态，构造更复杂、一般 CFG 分析最坏 `O(n³)`（受限的 LL(1)/LR(1) 才接近线性）。',
        table: {
          caption: '乔姆斯基谱系（Chomsky Hierarchy）0～3 型文法速查表（Noam Chomsky，1956 年提出）',
          headers: ['类型', '名称与英文', '产生式限制（从宽到严）', '等价自动机', '经典例子 & 编译原理用途'],
          rows: [
            [
              '**0 型**',
              '短语结构文法 / 无限制文法\nUnrestricted Grammar (PSG)',
              '`α → β`（唯一限制：`α` 中至少含 1 个非终结符）',
              '图灵机\nTuring Machine (TM)',
              '理论上涵盖一切可计算语言（通用程序），但不可判定问题多，编译器不直接用它解析源码。',
            ],
            [
              '**1 型**',
              '上下文有关文法\nContext-Sensitive Grammar (CSG)',
              '`|α| ≤ |β|`（推导只增不减；特例允许 `S → ε`）',
              '线性界限自动机\nLinear Bounded Automaton (LBA)',
              '如 `{ a^n b^n c^n }`。替换非终结符要看“左右上下文”，近似自然语言/语义约束（如先声明后使用）。',
            ],
            [
              '**2 型**',
              '上下文无关文法\nContext-Free Grammar (CFG)',
              '`A → β`（左部只能是**单个非终结符**，右部任意串）',
              '下推自动机\nPushdown Automaton (PDA = FA + 栈)',
              '如 `{ a^n b^n }`、嵌套括号、`if-else`、算术表达式。**编译原理「语法分析」主力！**',
            ],
            [
              '**3 型**',
              '正则文法 / 正规文法\nRegular Grammar (RG)',
              '右线性 `A → aB | a` 或左线性 `A → Ba | a`（可含 `ε`）',
              '有限自动机\nDFA / NFA（无栈）',
              '如标识符、整数、关键字。等价于**正则表达式**，**编译原理「词法分析」主力！**',
            ],
          ],
        },
        pitfall: '双口诀防混：① 表达能力看数字“越小越强”：`3 型 ⊂ 2 型 ⊂ 1 型 ⊂ 0 型`；② 简单高效看数字“越大越好用”：`3 型 > 2 型 > 1 型 > 0 型`！',
      },
      {
        code: 'T1(8)',
        type: '单选题',
        title: '与 (a|b)*(a|b) 等价的正规式',
        fullPrompt: `(8) 与 (a|b)*(a|b) 等价的正规式是____。
A．(a|b)(a|b)*    B．a*|b*    C．(ab)*(a|b)*    D．(a|b)*`,
        hints: ['最快秒杀法：拿空串 `ε` 和 `"ab"` 代入排错！'],
        answer: 'A',
        explain: '`(a|b)*(a|b)` 表示至少含 1 个 `a` 或 `b`（不含空串 `ε`），与 `(a|b)(a|b)*` 完全等价；C/D 可匹配 `ε`，B 不能混合 `a` 和 `b`。',
      },
      {
        code: 'T1(9)',
        type: '单选题',
        title: '状态转换图中的回路结点对应什么代码？',
        fullPrompt: `(9) 在状态转换图的实现中，____一般对应一个循环语句。
A．不含回路的分叉结点    B．含回路的状态结点    C．终态结点    D．A～C 都不是`,
        hints: ['自己跳回自己（可重复 0 次或多次）在 C/Python 里用什么控制流？'],
        answer: 'B',
        explain: '含回路的状态结点在代码实现中一般对应 `while` / `for` 循环语句。',
      },
      {
        code: 'T1(10)',
        type: '单选题',
        title: '由 DFA 转移函数反推正规式',
        fullPrompt: `(10) 已知 DFA M=({s0, s1, s2}, {a,b}, f, s0, {s2})，且有：
f(s0, a) = s1,  f(s1, a) = s2,  f(s2, a) = s2,  f(s2, b) = s2
则该 DFA M 所能接受的语言可以用正则表达式表示为____。
A．(a|b)*    B．aa(a|b)*    C．(a|b)*aa    D．a(a|b)*a`,
        hints: ['先走通从 `s0` 到终态 `s2` 的最短必经路径，再看 `s2` 上有哪些自环！'],
        answer: 'B',
        answerDiagram: 't1-double-a',
        explain: '必须先读两个 `a` 到达终态 `s2`，之后 `a`/`b` 任意，即 `aa(a|b)*`。',
        table: {
          headers: ['位置', '国际通用 / 国内教材写法', '本题取值', '含义 & 为什么选这个字母'],
          rows: [
            ['第 0 项', '`M`', '`M`', '自动机名：源自 **Machine**（抽象机器）'],
            ['第 1 项', '`Q`（国内常见 `K` 或 `S`）', '`{s0, s1, s2}`', '有穷状态集：`S` = State（状态），`Q` 是国际标准习惯（避开文法开始符 `S`），`K` 为国内经典教材惯例'],
            ['第 2 项', '`Σ`（亦作 `VT`）', '`{a, b}`', '输入字母表：希腊字母 Σ（Sigma）对应 **Symbol**（符号集）；`VT` = **V**ocabulary of **T**erminals（终结符表）'],
            ['第 3 项', '`δ`（国内亦作 `f`）', '`f(当前状态, 输入) = 下一状态`', '转移函数：希腊字母 `δ`（Delta）在数理中常表“变化/转移”；`f` = **f**unction（函数）。DFA 返回**唯一状态**，NFA 返回**状态集合**'],
            ['第 4 项', '`q0`（亦作 `s0` / `S0`）', '`s0`', '唯一初态：`q`/`s` 对应状态集或 **s**tart，下标 `0` 表示第 0 步起点'],
            ['第 5 项', '`F`（亦作 `Qf` / `Z`）', '`{s2}`', '终态/接受状态集：`F` = **F**inal states；`Qf` = `Q` 中 final 子集；`Z` 源自终态惯例（末尾字母 / 德语 Zielzustand 目标态）'],
          ],
        },
        pitfall: '国际最通用格式：`M = (Q, Σ, δ, q0, F)`；国内经典教材格式：`M = (K, Σ, f, S, Z)`。口诀记顺序：**「状态、字母、转移、初态、终态」**！看到 `f(s0, a) = s1` 直接翻译成一条有向边：`s0 --a--> s1`。',
      },
      {
        code: 'T2',
        type: '简答题',
        title: '扫描器定义与功能',
        fullPrompt: '2、什么是扫描器？扫描器的功能是什么？',
        hints: ['扫描器 = 词法分析器。功能按“过滤 → 切词 → 输出 → 报错 → 填表” 5 点写。'],
        answer:
          '扫描器就是词法分析器（编译第 1 阶段）。功能：① 过滤空格/换行/注释；② 识别单词（标识符/关键字/常数/运算符/界符）；③ 输出二元组 `(种别编码, 属性值)`；④ 进行简单词法错误检查；⑤ 将标识符填入符号表。',
      },
      {
        code: 'T4',
        type: '证明/辨析',
        title: '判断 (ab)*a 与 a(ba)* 等价',
        fullPrompt: '4、正规式 (ab)*a 与正规式 a(ba)* 是否等价？请说明理由。',
        hints: ['把 `*` 分别取 0, 1, 2, 3 次列出前 4 个串，对比长度奇偶和首尾字符。'],
        answer: '等价！两者都生成 `{ a, aba, ababa, … }`——即所有以 `a` 开头和结尾、`b` 只出现在两个 `a` 之间的奇数长度串。',
        answerDiagram: 't4-equiv',
      },
      {
        code: 'T11',
        type: '算法计算（重头戏）',
        title: '子集法 NFA M → 等价 DFA M\'',
        fullPrompt: '11、将图 2-37 所示的非确定有限自动机 (NFA M) 变换成等价的确定有限自动机 (DFA M\')。其中，X 为初态，Y 为终态。',
        promptDiagram: 't11-nfa-raw',
        hints: [
          '第 1 步先加唯一新初态 `X\'`（经 ε 到 `X`）和新终态 `Y\'`（`Y` 经 ε 到 `Y\'`）。',
          '第 2 步从 `ε-Closure(X\')` 开始列 3 列表（状态集 `I` / `Ia` / `Ib`）。',
          '每次先算 `move(I, a)`，再对结果套一层 `ε-Closure(...)`！新集合放进第一列继续展开直到收敛。',
          '最后把含 `Y\'` 的集合都标为终态，重命名为 S–G 即可。',
        ],
        answer:
          '收敛后得到 8 个状态集合（S–G，双圈终态含 Y\'）：\n• S={X\',X}（初态），a→A({1}), b→B({2})\n• A={1}，a→C({2,3,Y,Y\'}), b→D({2,Y,Y\'})\n• B={2}，a→∅, b→E({2,4})\n• C={2,3,Y,Y\'}（终态），a→C, b→F({2,3,4,Y,Y\'})\n• D={2,Y,Y\'}（终态），a→C, b→E\n• E={2,4}，a→E, b→G({2,4,Y,Y\'})\n• F={2,3,4,Y,Y\'}（终态），a→F, b→F\n• G={2,4,Y,Y\'}（终态），a→F, b→G',
        table: {
          caption: 'NFA vs DFA 完整英文短语 & 通用五元组定义对比',
          headers: ['对比项', 'DFA（确定有限自动机）', 'NFA（非确定有限自动机）'],
          rows: [
            [
              '**英文全称**',
              '**D**eterministic **F**inite **A**utomaton\n（Deterministic = 确定的，每步唯一无分叉）',
              '**N**ondeterministic **F**inite **A**utomaton\n（Nondeterministic = 非确定的，可分叉/猜路）',
            ],
            [
              '**通用五元组**\n（国际 / 国内写法）',
              '国际：`M = (Q, Σ, δ, q0, F)`\n国内：`M = (K, Σ, f, S, Z)`',
              '国际：`M = (Q, Σ, δ, q0, F)`（有的书初态写作集合 `S0 ⊆ Q`）\n国内：`M = (K, Σ, f, S, Z)`',
            ],
            [
              '**五个符号含义**',
              '`Q/K` 有穷状态集 · `Σ` 输入字母表 · `δ/f` 转移函数 · `q0/S` 唯一初态（∈Q）· `F/Z` 终态集（⊆Q）',
              '五个位置含义完全一样，核心差异只在 **`δ/f` 的输出类型与是否允许 `ε`**！',
            ],
            [
              '**转移函数 `δ` 定义**\n（最核心考点！）',
              '`δ : Q × Σ → Q`\n一个 `(状态, 字符)` **最多对应 1 个状态**（无分叉）',
              '`δ : Q × (Σ ∪ {ε}) → 2^Q`（幂集）\n一个 `(状态, 字符或 ε)` 可对应 **0 / 1 / 多个状态集合**',
            ],
            [
              '**是否允许 `ε` 空转移**',
              '**不允许**（每走一步必须吃 1 个真实字符）',
              '**允许**（不吃字符也能沿 `ε` 边“免费滑行”）',
            ],
            [
              '**识别能力 & 工程用途**',
              '两者**完全等价**（都只识别 3 型正则语言）；DFA 无回溯、`O(n)` 查表极快，适合写**词法分析器**',
              '构图更短更直观（正则式 → NFA 很简单），但运行需追踪多状态集合，所以要用本题**子集法**先转 DFA',
            ],
          ],
        },
        answerPrepDiagram: 't11-subset-demo',
        answerDiagram: 't11-dfa',
        pitfall: '算 `move(I, a)` 后别漏 `ε-Closure`，且所有含 `Y\'` 的集合都必须标为终态！',
      },
      {
        code: 'T13(1)',
        type: '判断题',
        title: '有穷自动机识别的语言',
        fullPrompt: '(1) 有穷自动机识别的语言是正规语言。（  ）',
        hints: ['想想有限自动机（DFA/NFA）与正规式、3 型文法的关系。'],
        answer: '√ 正确',
        explain: 'DFA / NFA（有穷自动机）接受的语言恰好就是正规语言。',
      },
      {
        code: 'T13(2)',
        type: '判断题',
        title: '正则表达式的“或”封闭性',
        fullPrompt: '(2) 若 r1 和 r2 是 Σ 上的正则表达式，则 r1|r2 也是。（  ）',
        hints: ['回顾正则表达式的递归定义。'],
        answer: '√ 正确',
        explain: '两个正规式做选择（`|`）运算，结果仍是正规式。',
      },
      {
        code: 'T13(3)',
        type: '判断题',
        title: '有限集 NFA 最少状态数',
        fullPrompt: '(3) 设 M 是一个 NFA，并且 L(M)={x,y,z}，则 M 的状态数至少为 4 个。（  ）',
        hints: ['试着画 2 个状态 `q0` 和 `q1`，从 `q0` 画三条边 `x, y, z` 都指向 `q1`！'],
        answer: '× 错误',
        answerDiagram: 't13-counter',
        explain: '只需 2 个状态就能识别 `{x, y, z}`（初态 `q0` 经 `x / y / z` 都跳到终态 `q1`），并非至少 4 个。',
      },
      {
        code: 'T13(4)',
        type: '判断题',
        title: '以 b 开头的正规式写法',
        fullPrompt: '(4) 令 Σ={a,b}，则所有以 b 开头的字构成的正规集的正则表达式为 b*(a|b)*。（  ）',
        hints: ['拿只含 `"a"` 的字符串代进去试一下 `b*(a|b)*` 能不能匹配！'],
        answer: '× 错误',
        explain: '`b*` 可以取 0 次，导致 `"a"` 或空串都被误匹配；正确写法是 `b(a|b)*`。',
      },
      {
        code: 'T13(5)',
        type: '判断题',
        title: 'NFA 一定可转为等价 DFA',
        fullPrompt: '(5) 对任何一个 NFA M，都存在一个 DFA M\'，使得 L(M\')=L(M)。（  ）',
        hints: ['和 T1(5) 同一个定理！'],
        answer: '√ 正确',
        explain: '通过子集法可将任意 NFA 等价转换为 DFA。',
      },
      {
        code: 'T14',
        type: '综合选择',
        title: '由 DFA 五元组反推性质、状态图、正则与语言',
        fullPrompt: `14、有穷自动机 M=(Q, VT, δ, q0, Qf)，其中 VT={0,1}, Q={q0,q1,q2}, Qf={q2}，δ(q0,0)=q1, δ(q1,0)=q2, δ(q2,1)=q2, δ(q2,0)=q2。
A. M 是一个___有穷状态自动机（①歧义 ②非歧义 ③确定 ④非确定）
B. 对应状态转换图（选图①/②/③/④）
C. 接受语言的正则表达式（①(0|1)* ②00(0|1)* ③(0|1)*00 ④0(0|1)*0）
D. 其含义为（①0/1 串 ②0 开头结尾 ③两个 0 结尾 ④两个 0 开始）`,
        promptDiagram: 't14-options',
        hints: [
          '判断 DFA 必须同时看**两条硬标准**（缺一不可）：① **无 `ε` 转移**；② 每个 `(状态, 字符)` **最多只有 1 个后继**（无同字母分叉）。',
          '从 `q0` 必须连续读两个 `0` 才能进终态 `q2`，进 `q2` 后 `0/1` 任意自环。',
        ],
        answer: 'A: ③确定 · B: 图② · C: ② 00(0|1)* · D: ④以两个 0 开始的 0/1 串',
        explain:
          '**考场「两眼法」判断 DFA vs NFA（两条硬标准缺一不可）：**\n• **标准 ①：有没有 `ε` 空转移？** — 有 `ε` 就是 **NFA**（因为不吃字符就可能滑走，等于“猜原地还是跳走”）；没有 `ε` 才继续看第 2 条。本题 `δ` 只有 `0` 和 `1`，**通过 ✓**（对比：`T11` 状态 `3` 有 `3 --ε--> Y`，违反！）。\n• **标准 ②：同一个 `(状态, 字符)` 有几个后继？** — 出现 **≥ 2 个**去向就是 **NFA**；每个最多 **0 或 1 个**就是 **DFA**。本题 4 条转移无任何重复输入，**通过 ✓**（对比：`T11` 状态 `1` 同时有 `1 --a--> 2` 和 `1 --a--> 3`，违反！）。\n• **逐图排错（B 项）**：**图 ①** 多出 `q0 --0--> q2`（两条 `0` 边 → 违反 DFA！）且 `q1→q2` 标错为 `1`；**图 ③** 多出 `q0 --1--> q2`；**图 ④** 把 `q1→q2` 标错为 `1`；只有 **图 ②** 与 `δ` 完全一致！\n• **结论**：初态 `q0` 唯一 + 两眼都没有 → **A 选 ③ 确定（DFA）**、**B 选图 ②**！',
        pitfall: '很多人会问：“`δ(q0, 1)` 和 `δ(q1, 1)` 没写，算不算不完整/非确定？”—— **不算！** 国内大多数《编译原理》教材允许省略死路（等价于补一个陷阱死状态），所以只要后继个数 **≤ 1**（0 个或 1 个）且**无 `ε` 边**，就是确定自动机 DFA！',
        answerDiagram: 't14-dfa',
        table: {
          caption: '五元组通用定义对比：DFA vs NFA vs 本题 T14 取值（国际 M=(Q, Σ, δ, q0, F) · 国内常见 M=(K, Σ, f, S, Z)）',
          headers: ['位置', '五元组符号', 'DFA 通用定义', 'NFA 通用定义（核心差异）', '本题 T14 取值'],
          rows: [
            ['第 1 项', '`Q`（亦作 `K` / `S`）', '有穷状态集', '有穷状态集（相同）', '`{q0, q1, q2}`'],
            ['第 2 项', '`Σ`（亦作 `VT`）', '有穷输入字母表（不含 `ε`）', '有穷输入字母表（转移时允许附加 `ε`）', '`{0, 1}`'],
            [
              '第 3 项',
              '`δ`（亦作 `f`）',
              '`δ : Q × Σ → Q`\n最多 1 个后继，**无 `ε` 边**',
              '`δ : Q × (Σ ∪ {ε}) → 2^Q`\n可对应 **0/1/多状态集**，**允许 `ε` 边**',
              '`δ(q0,0)=q1, δ(q1,0)=q2, δ(q2,0/1)=q2`（符合 DFA）',
            ],
            ['第 4 项', '`q0`（亦作 `s0` / `S`）', '唯一初态（`∈ Q`）', '唯一初态（`∈ Q`），部分教材允许初态集 `S0 ⊆ Q`', '`q0`'],
            ['第 5 项', '`F`（亦作 `Qf` / `Z`）', '终态集 / 接受状态集（`⊆ Q`）', '终态集 / 接受状态集（`⊆ Q`，相同）', '`{q2}`'],
          ],
        },
      },
      {
        code: 'T15',
        type: '规范调研',
        title: 'C/Java 字符集、数字常量与标识符规则',
        fullPrompt: '15、查阅自己熟悉的高级语言规范（如 C 或 Java），确定字符集是什么、数字常量的构成形式是什么、标识符的词法规则是什么。',
        hints: ['按“字符集 → 整型/实型常量 → 标识符正则式 + 关键字限制”三块整理。'],
        answer:
          '① 字符集：C 基本字符集含大小写英文字母、数字 `0~9`、下划线、28 个标点及空白字符；\n② 数字常量：整型分十进制、八进制（`0` 开头）、十六进制（`0x/0X` 开头）；实型分小数形式与指数形式（`E/e`）；\n③ 标识符规则：`[a-zA-Z_][a-zA-Z_0-9]*`，区分大小写且不能与关键字重名。',
      },
      {
        code: 'T17',
        type: '计数简答',
        title: '字符串前缀与后缀个数',
        fullPrompt: '17、一个长度为 n 的字符串，前缀和后缀分别有多少个？如果字符串为 abcd，分别是哪些？',
        hints: ['别忘了“空串 `ε`”和“字符串自身”都是合法前缀/后缀！'],
        answer: '长度 `n` 的串，前缀和后缀各 **`n + 1`** 个。\n• `abcd` 前缀：`ε, a, ab, abc, abcd`\n• `abcd` 后缀：`ε, d, cd, bcd, abcd`',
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
        answerPrepDiagram: 'hw3-t10-ll1',
        hints: [
          '`A` 提左因子 `a` → `A → aA\', A\' → AB | ε`；`B` 消左递归 → `B → dB\', B\' → bB\' | ε`。',
          '注意 `A\'` 能推空 `ε`，填表时要把 `A\'→ε` 填进 `FOLLOW(A\')` 列里！',
          '分析栈压右部要**倒序压栈**（`A\'→AB` 压入后栈顶是 `A`）；遇 `l` 查空表项报错！',
        ],
        answer:
          '(1) 等价 LL(1) 文法：A → aA\'，A\' → AB | ε，B → dB\'，B\' → bB\' | ε。\n(2) LL(1) 预测分析表（详表与填表动画见下方第(2)问）：M[A,a] = A→aA\'；M[A\',a] = A\'→AB，M[A\',d] = M[A\',#] = A\'→ε；M[B,d] = B→dB\'；M[B\',b] = B\'→bB\'，M[B\',d] = M[B\',#] = B\'→ε。\n(3) aadl# 分析过程见下表（第 9 步遇非法符 l 查空表项报错）。',
        table: {
          caption: '(3) 输入串 aadl# 的分析过程（栈底 # 在左，栈顶在右）',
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
          '只要发现某个项目集里同时躺着一个归约项目和移进项目，LR(0) 就立刻冲突！',
          '再算 `FOLLOW(E)` 和 `FOLLOW(T)` 看能否把冲突隔开（SLR(1)）。',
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
          '本质区别抓住一根主线：**“归约时到底看谁？”** + 状态数。',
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
        code: 'T36',
        type: '简答题',
        title: '自上而下 vs 自下而上语法分析主要差别',
        fullPrompt: '36、自上而下语法分析和自下而上语法分析的主要差别是什么？',
        hints: ['从“出发点、过程方向、语法树生长方向、典型算法”四项对比。'],
        answer: '自上而下：从开始符号 `S` 出发做推导（根→叶构造语法树，典型如 LL(1)）。\n自下而上：从输入串出发不断找句柄归约（叶→根构造语法树，典型如 LR）。',
      },
      {
        code: 'T39',
        type: '综合选择',
        title: '句子判别与最左/最右推导',
        fullPrompt: `39、已知文法 G[S]: S → (L) | a, L → L,S | S。
属于 L(G[S]) 的句子是 A；(a,a) 的最左推导是 B，最右推导是 C。
A: ①a  ②a,a  ③(L)  ④(L,a)
B,C: ① S⇒(L)⇒(L,S)⇒(L,a)⇒(S,a)⇒(a,a)
     ② S⇒(L)⇒(L,S)⇒(S,S)⇒(S,a)⇒(a,a)
     ③ S⇒(L)⇒(L,S)⇒(S,S)⇒(a,S)⇒(a,a)`,
        hints: ['句子必须全部由终结符组成（排除含 `L` 的句型！）；最左推导每步替换最左非终结符。'],
        answer: 'A=① a · B(最左)=③ · C(最右)=①',
      },
      {
        code: 'T44(1)',
        type: '判断题',
        title: '含左递归的文法能否是 LL(1)',
        fullPrompt: '(1) 存在有左递归规则的文法是 LL(1) 的。（  ）',
        hints: ['左递归会让递归下降函数无限递归死循环！'],
        answer: '× 错误',
        explain: 'LL(1) 文法绝对不能含有左递归。',
      },
      {
        code: 'T44(2)',
        type: '判断题',
        title: '算符优先句型相邻非终结符',
        fullPrompt: '(2) 任何算符优先文法的句型中不会有两个相邻的非终结符号。（  ）',
        hints: ['回忆算符优先文法（OG）的核心定义。'],
        answer: '√ 正确',
        explain: '产生式右部没有两个相邻非终结符，所以句型里也不会出现。',
      },
      {
        code: 'T44(3)',
        type: '判断题',
        title: '算符优先关系是否“至少满足其一”',
        fullPrompt: '(3) 算符优先文法中任何两个相邻终结符号之间至少满足三种关系 (a ≐ b, a <· b, a ·> b) 之一。（  ）',
        hints: ['咬文嚼字：**“至多”**一种还是“至少”一种？'],
        answer: '× 错误',
        explain: '算符优先关系表允许空白（无关系），且任意一对终结符之间**至多**满足一种关系（否则冲突）。',
      },
      {
        code: 'T44(4)',
        type: '判断题',
        title: 'LL(1) 文法与无二义性',
        fullPrompt: '(4) 任何 LL(1) 文法都是无二义性的。（  ）',
        hints: ['分析表每个格子最多 1 条产生式，推导路径是不是唯一？'],
        answer: '√ 正确',
        explain: 'LL(1) 文法一定是无二义文法；二义文法不可能是 LL(1)。',
      },
      {
        code: 'T44(5)',
        type: '判断题',
        title: 'SLR(1) 与 LR(1) 包含关系',
        fullPrompt: '(5) 每一个 SLR(1) 文法也都是 LR(1) 文法。（  ）',
        hints: ['回忆包含链：`LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ LR(1)`。'],
        answer: '√ 正确',
        explain: 'LR(1) 展望符更精确，涵盖所有 SLR(1) 文法。',
      },
      {
        code: 'T44(6)',
        type: '判断题',
        title: '是否存在判定 LL(1) 的算法',
        fullPrompt: '(6) 存在一种算法，能判定任何上下文无关文法是否是 LL(1) 的。（  ）',
        hints: ['只要算完 FIRST / FOLLOW 检查 3 个条件即可！'],
        answer: '√ 正确',
        explain: '可以通过计算 FIRST/FOLLOW 集合检查 LL(1) 判定条件来决定。',
      },
      {
        code: 'T44(7)',
        type: '判断题',
        title: 'LL(1) 与 LR(1) 是否等价',
        fullPrompt: '(7) 任何一个 LL(1) 文法都是一个 LR(1) 文法，反之亦然。（  ）',
        hints: ['一看到“反之亦然”立刻警觉！'],
        answer: '× 错误',
        explain: 'LL(1) 一定是 LR(1)，但 LR(1) 不一定是 LL(1)（比如含左递归的文法）。',
      },
      {
        code: 'T44(8)',
        type: '判断题',
        title: 'LR(1) 中“1”的含义',
        fullPrompt: '(8) LR(1) 分析中括号中的 1 是指，在选用产生式 A→α 进行分析时，看当前读入符号是否在 First(α) 中。（  ）',
        hints: ['`First(α)` 是自顶向下 LL(1) 预测用的，还是 LR(1) 归约用的？'],
        answer: '× 错误',
        explain: 'LR(1) 的 `1` 是归约时向前看 1 个**展望符（lookahead）**；看 `First(α)` 是 LL(1) 的特点。',
      },
      {
        code: 'T45(1)',
        type: '填空选择',
        title: '自顶向下 vs 自底向上分类与推导',
        fullPrompt: `45(1) 在编译程序中，语法分析分为自顶向下分析和自底向上分析两类。A 和 LL(1) 分析法属于自顶向下分析；B 和 LR 分析法属于自底向上分析。自顶向下分析试图为输入符号串构造一个 C；自底向上分析试图为输入符号串构造一个 D。采用自顶向下分析方法时，要求文法中不含有 E。
A、B：①深度分析法  ②宽度优先分析法  ③算符优先分析法  ④递归子程序分析法
C、D：①语法树  ②有向无环图  ③最左推导  ④最右推导
E：①右递归  ②左递归  ③直接右递归  ④直接左递归`,
        promptDiagram: 'hw3-t45-1',
        hints: ['自顶向下双雄 = 递归子程序 + LL(1)；自底向上双雄 = 算符优先 + LR。', 'C/D 考“最左推导 vs 最右推导”；E 选最全面的（间接左递归一样爆栈）！'],
        answer: 'A=④递归子程序 · B=③算符优先 · C=③最左推导 · D=④最右推导 · E=②左递归',
        table: {
          caption: '逐空速记（对照第 3-2 讲 PDF P420 原题）',
          headers: ['空', '正确答案', '一秒记住的原因'],
          rows: [
            ['A', '④ 递归子程序分析法', '自顶向下双雄：`递归子程序（递归下降） + LL(1)`'],
            ['B', '③ 算符优先分析法', '自底向上双雄：`算符优先 + LR`'],
            ['C', '③ 最左推导', '`LL(1)` 的第二个 `L` = Leftmost derivation（最左推导）'],
            ['D', '④ 最右推导', '`LR` 的 `R` = 最右推导的逆过程（选项仅列最右推导）'],
            ['E', '② 左递归', '别手滑选 `④ 直接左递归`！间接左递归同样会导致爆栈'],
          ],
        },
      },
      {
        code: 'T45(2)',
        type: '填空选择',
        title: '移进-归约、句柄、最左素短语与 LR 强弱',
        fullPrompt: `45(2) 自底向上语法分析采用 A 分析法，常用的是算符优先分析法和 LR 分析法。LR 分析法是寻找右句型的 B；而算符优先分析法是寻找右句型的 C。LR 分析法中分析能力最强的是 D；分析能力最弱的是 E。
A：①递归  ②回溯  ③枚举  ④移进-归约
B、C：①短语  ②素短语  ③最左素短语  ④句柄
D、E：①SLR(1)  ②LR(0)  ③LR(1)  ④LALR(1)`,
        promptDiagram: 'hw3-t45-2',
        hints: ['LR 找“句柄”，算符优先找“最左素短语”。', '强弱链：LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ LR(1)。'],
        answer: 'A=④移进-归约 · B=④句柄 · C=③最左素短语 · D=③LR(1) · E=②LR(0)',
        table: {
          caption: '逐空速记（对照第 3-2 讲 PDF P420 原题）',
          headers: ['空', '正确答案', '一秒记住的原因'],
          rows: [
            ['A', '④ 移进-归约', 'Shift-Reduce：字符入栈（移进），凑齐右部就合并成左部（归约）'],
            ['B', '④ 句柄', '规范归约下一步唯一该归约掉的那一小段；**LR 精准找句柄**'],
            ['C', '③ 最左素短语', '算符优先只比较终结符优先级，抓不准句柄，只能找**最左素短语**'],
            ['D', '③ LR(1)', '强弱链：`LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ LR(1)` → `LR(1)` 最强'],
            ['E', '② LR(0)', '不偷看任何向前看符 → `LR(0)` 最弱'],
          ],
        },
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
        code: 'T1(1)',
        type: '单选题',
        title: '符号表组织方式不包含',
        fullPrompt: `(1) 符号表的组织方式中不包括____方式。
A．按标识符种属    B．按标识符名字    C．直接    D．间接`,
        hints: ['名字是表里存的“字段内容”，不是组织方式分类。'],
        answer: 'B',
        explain: '符号表分为直接/间接方式，也可按种属（变量/函数/常量）分表建。',
      },
      {
        code: 'T1(2)',
        type: '单选题',
        title: '分程序结构如何区分作用域',
        fullPrompt: `(2) 分程序结构的高级语言中，编译程序使用____来区别标识符的作用域。
A．过程或函数名    B．静态层次    C．动态层次    D．标识符的行号`,
        hints: ['编译期就能确定的是静态嵌套层次还是运行时动态层次？'],
        answer: 'B',
        explain: '分程序结构采用静态作用域，靠嵌套深度（静态层次）区分同名标识符。',
      },
      {
        code: 'T1(3)',
        type: '单选题',
        title: '组织成二叉树形式的符号表',
        fullPrompt: `(3) ____符号表常把符号表组织成二叉树形式。
A．线性    B．无序    C．散列    D．有序`,
        hints: ['哪种搜索结构需要数据本身“有序”？'],
        answer: 'D',
        explain: '有序符号表常采用二叉搜索树（二叉树）加速查找。',
      },
      {
        code: 'T1(4)',
        type: '单选题',
        title: '目标代码生成阶段符号表的用途',
        fullPrompt: `(4) 在目标代码生成阶段，符号表用于____。
A．目标代码生成    B．语义检查    C．语法检查    D．地址分配`,
        hints: ['后端生成指令时最关心每个变量放在内存哪个偏移处。'],
        answer: 'D',
        explain: '目标代码生成阶段根据符号表存储位置信息进行运行时地址分配。',
      },
      {
        code: 'T1(5)',
        type: '单选题',
        title: '错误的局部化含义',
        fullPrompt: `(5) 错误的局部化是指____。
A．把错误理解成局部的错误
B．对错误在局部范围内进行纠正
C．当发现错误时，跳过错误所在的语法单位继续分析下去
D．立即停止编译，待用户改正后再继续`,
        hints: ['编译器遇到一个分号漏写不会立刻退出，而是跳过这一句继续往下找错误。'],
        answer: 'C',
        explain: '错误局部化 = 跳过出错语法单位继续扫描，一次编译尽可能多发现错误。',
      },
      {
        code: 'T2',
        type: '简答题',
        title: '在编译过程中为什么要建立符号表？',
        fullPrompt: '2、在编译过程中为什么要建立符号表？',
        hints: ['从“存什么 → 语义阶段干嘛 → 代码生成干嘛 → 怎么区分同名” 4 点写。'],
        answer: '存放源程序标识符的名字、类型、作用域、存储地址等信息；用于语义分析（类型检查、合法性检查）、目标代码生成（存储/地址分配），并管理作用域以区分同名标识符。',
      },
      {
        code: 'T6',
        type: '简答题',
        title: '静态语义检查包含哪些内容？',
        fullPrompt: '6、静态语义检查是编译程序对源程序的最后一次检查，包括哪些内容？举例说明且会提示哪些错误。',
        hints: ['背 4 个词：类型、标识符、控制流、一致性，每项配一个最简单的 C 例子。'],
        answer:
          '静态语义检查是在**编译阶段（程序运行前）**完成的语义合法性检查，主要包含 4 项内容（对照官方第 4 章答案 P9）：\n① 类型检查（Type Checking）：检查运算、赋值、函数调用的类型是否相容。\n② 标识符检查（Identifier / Scope Check）：检查标识符是否预先声明、是否重复定义、是否超出作用域。\n③ 控制流检查（Control-Flow Check）：检查分支、循环、函数返回等控制结构是否合法。\n④ 一致性检查（Consistency Check）：检查函数实参与形参数量/类型一致、数组声明与使用一致等。',
        table: {
          caption: '4 类静态语义检查 · 完整 C 代码举例 & 典型编译器报错（考场任挑 1~2 个写即可拿满分）',
          headers: ['检查类别', '常见错误代码例子（C / 类 C）', '编译器典型报错提示'],
          rows: [
            [
              '**① 类型检查**\nType Checking',
              '• `int x = 3.14;`（官方例：实数赋整型，C 会警告并截断）\n• `int x = "hi";` 或 `char x; int *y; if (x > y)`\n• `a[1.5] = 0;`（数组下标非整型）\n• `func1 = 3;`（函数名/常量作非法左值）',
              '• 赋值类型不匹配（incompatible types / narrowing）\n• 指针与字符/字符串无法直接比较或运算\n• array subscript is not an integer\n• assignment to function / lvalue required',
            ],
            [
              '**② 标识符检查**\nIdentifier / Scope',
              '• `printf("%d", var1);`（官方例：使用未定义变量）\n• `int x = 1; int x = 2;`（同一作用域重复定义）\n• `{ int z = 1; } z = 2;`（离开块后越界访问）',
              '• 标识符未声明（undeclared identifier）\n• 重复定义（redefinition of \'x\'）\n• 超出作用域 / 未定义引用',
            ],
            [
              '**③ 控制流检查**\nControl-Flow',
              '• `int f() { int a = 1; }`（官方例：有返回值函数缺 `return`）\n• `int main() { break; }`（`break`/`continue` 写在循环/开关外）\n• `switch(k) { case 1: ... case 1: ... }`（重复 `case` 值）',
              '• 缺少返回值（non-void function does not return）\n• break/continue statement not within loop\n• duplicate case value',
            ],
            [
              '**④ 一致性检查**\nConsistency',
              '• `int add(int a, int b); add(1);`（官方例：实参形参个数不符）\n• `int a[10]; a[1][2] = 0;`（数组维数/使用不一致）\n• `int g(int); float g(int) {}`（声明与定义签名不一致）',
              '• 参数个数/类型不匹配（too few/many arguments）\n• 数组下标维数错误（subscripted value is not array）\n• 函数声明冲突（conflicting types）',
            ],
          ],
        },
        pitfall: '区分动/静态！**除数为 0、死循环、数组下标运行期越界、空指针解引用**属于**动态语义错误**（运行阶段才能发现，见下一题 `T7`），千万别错写进静态语义检查例子里！',
      },
      {
        code: 'T7',
        type: '简答题',
        title: '死循环、除数为 0 在什么阶段检查？',
        fullPrompt: '7、程序出现了死循环、除数为 0 等，这种错误是在哪些阶段检查出来的？',
        hints: ['编译期不知道运行时变量的值！'],
        answer: '属于**动态语义错误**，在目标程序**运行阶段**检查（除零由运行系统捕获；死循环通常不会自动报错，靠运行时观察/超时发现）。',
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
          '找报错按 4 类扫：非法左值（`func1=...`）、类型不兼容（`char` vs `int*`）、未声明（`var1`）、未初始化指针运算（`y-1`）。',
        ],
        answer:
          '**变量的作用域（共 6 个，对照官方第 4 章答案 P13）：**\n① 全局域（第 0 层）：`int x`、`char y`、`main()`、`func1()`（全程序可见，内层同名局部变量可屏蔽全局变量）。\n② `main` 函数域（第 1 层）：`int a`（`main` 大括号内，含内层 `while`）。\n③ `main` 内 `while` 子域（第 2 层）：`char x`（仅 `while` 块内，屏蔽全局 `int x`）。\n④ `func1` 函数域（第 1 层）：形参 `int a`、`int b`（覆盖整个 `func1` 块）。\n⑤ `func1` 内 `do-while` 子域（第 2 层）：`char x`、`int *y`（仅 `do-while` 块内，分别屏蔽全局 `x`、`y`）。\n⑥ `func1` 最内 `if` 子域（第 3 层）：`int z`（仅最内 `if` 大括号内，`continue` 跳出后即销毁）。\n\n**会发现的错误（对照官方答案 P14）：**\n① **`func1 = a * y;`**：对函数名非法赋值（函数名代表入口地址，不可作左值）。\n② **`func1` 内 `if(x>y)`**：操作数类型不匹配（当前 `x` 是 `char`、`y` 是 `int*` 指针，不可直接比大小）。\n③ **`y = y - 1;`**：未初始化的指针变量直接参与运算（且全局 `char y` 已被内层屏蔽）。\n④ **`*var1`**：使用未声明的标识符 `var1`。\n⑤ **`z` 作用域边界提示**：`z` 仅在最内 `if` 块内有效，离开即不可见（若外部访问则未定义）。\n⑥ **`main()` 缺少合法返回值声明**：不符合现代 C 标准函数签名（应写 `int main(void)`）。',
        table: {
          caption: '完整符号表（12 行，严格对照官方第 4 章答案 PDF P12 补齐）',
          headers: ['序号', '符号名', '所属作用域', '静态层次', '符号属性'],
          rows: [
            ['1', '`x`', '最外层全局域', '0', '全局整型变量（`int`）'],
            ['2', '`y`', '最外层全局域', '0', '全局字符型变量（`char`）'],
            ['3', '`main`', '最外层全局域', '0', '无返回值类型主函数'],
            ['4', '`a`', '`main` 函数域', '1', '局部整型变量（`int`）'],
            ['5', '`x`', '`main` 内 `while` 循环域', '2', '局部字符型变量，与全局 `x` 重名'],
            ['6', '`func1`', '最外层全局域', '0', '整型返回函数，形参 `int a, int b`'],
            ['7', '`a`', '`func1` 函数域', '1', '`func1` 的第 1 个整型形参'],
            ['8', '`b`', '`func1` 函数域', '1', '`func1` 的第 2 个整型形参'],
            ['9', '`x`', '`func1` 内 `do-while` 循环域', '2', '局部字符型变量，与全局 `x` 重名'],
            ['10', '`y`', '`func1` 内 `do-while` 循环域', '2', '局部整型指针变量，与全局 `y` 重名'],
            ['11', '`z`', '`func1` 嵌套 `if` 语句域', '3', '局部整型变量（`int`）'],
            ['12', '`var1`', '无', '-', '**未声明标识符**'],
          ],
        },
        pitfall: '补充严谨细节：在 C 语言真实编译里，`main` 中的 `if(x>y)` 时全局 `char y;` 还没在前面声明，也会报“使用前未声明”；且 `func1 = ...` 在严格编译阶段划分中属于**语义（左值）错误**（官方答案 P14 笼统写作语法层面）。',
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
        code: 'T1(1)',
        type: '单选题',
        title: '中间代码的优点',
        fullPrompt: '(1) 中间代码的优点是____。 A.节省存储空间 B.编译时间短 C.编译结构在逻辑上更为简单明确 D.节省内存且编译时间短',
        hints: ['加了一层中间表示肯定不会省空间/省时间，换来的是解耦和清晰！'],
        answer: 'C',
      },
      {
        code: 'T1(2)',
        type: '单选题',
        title: '四元式之间的联系靠什么实现？',
        fullPrompt: '(2) 四元式之间的联系是通过____实现的。 A.指示器 B.临时变量 C.符号表 D.程序变量',
        hints: ['看 `(+, a, b, T1)` → `(*, T1, c, T2)` 是靠哪个字段串起来的？'],
        answer: 'B',
        explain: '四元式靠 `result` 字段中的**临时变量**传递结果、建立联系；三元式才靠指示器（行号）。',
      },
      {
        code: 'T1(3)',
        type: '单选题',
        title: '间接三元式的优点',
        fullPrompt: '(3) 间接三元式表示法的优点为____。 A.采用间接码表，便于优化处理 B.省空间不便于改 C.便于优化省空间 D.省空间不便于优化',
        hints: ['引入间接码表后，重排优化只需改指针顺序！'],
        answer: 'A',
      },
      {
        code: 'T1(4)',
        type: '单选题',
        title: '布尔表达式转逆波兰式',
        fullPrompt: '(4) 表达式 (¬A∨B)∧(C∨D) 的逆波兰表示为____。 A.¬AB∨∧CD∨ B.A¬B∨CD∨∧ C.AB∨¬CD∨∧ D.A¬B∨∧CD∨',
        hints: ['先转 `¬A` → `A¬`，再拼 `B∨`，再拼 `CD∨`，最后最外层 `∧`。'],
        answer: 'B',
      },
      {
        code: 'T1(5)',
        type: '单选题',
        title: '含单目负号 @ 的后缀式',
        fullPrompt: '(5) 后缀式____对应的中缀表达式是 a-(-b)*c（注：@ 表示求负运算）。 A.a-b@c* B.ab@-c* C.ab-c@* D.ab@c*-',
        hints: ['`-b` → `b@`，乘 `c` → `b@c*`，最后 `a` 减它 → `ab@c*-`！'],
        answer: 'D',
      },
      {
        code: 'T1(6)',
        type: '单选题',
        title: '后缀式 ab+cd+/ 复原中缀',
        fullPrompt: '(6) 后缀式 ab+cd+/ 可用中缀表达式____来表示。 A.a+b/c+d B.(a+b)/(c+d) C.a+b/(c+d) D.a+b+c/d',
        hints: ['`ab+`=(a+b)，`cd+`=(c+d)，最后 `/` 把两括号相除。'],
        answer: 'B',
      },
      {
        code: 'T1(7)',
        type: '单选题',
        title: '(a+b)*c 的后缀式',
        fullPrompt: '(7) 表达式 (a+b)*c 的后缀表达式为____。 A.ab*c+ B.abc*+ C.ab+c* D.abc+*',
        hints: ['括号内 `a+b` 先算成 `ab+`，再乘 `c`。'],
        answer: 'C',
      },
      {
        code: 'T1(8)',
        type: '单选题',
        title: '中间代码生成的依据',
        fullPrompt: '(8) 中间代码生成时所依据的是____。 A.语法规则 B.词法规则 C.语义规则 D.等价变换规则',
        hints: ['语法管结构，语义动作才负责吐四元式！'],
        answer: 'C',
      },
      {
        code: 'T1(9)',
        type: '单选题',
        title: '四元式表示法的优点',
        fullPrompt: '(9) 四元式表示法的优点为____。 A.不便于优化但便于更动 B.不便于优化但省空间 C.便于优化也便于更动 D.便于更动省空间',
        hints: ['四元式用临时变量而非行号互相引用，改序挪动不怕牵一发动全身！'],
        answer: 'C',
      },
      {
        code: 'T1(10)',
        type: '单选题',
        title: '语法制导翻译输出序列',
        fullPrompt: `(10) 有一语法制导翻译：
S→bAb {print"1"}   A→(B {print"2"}   A→a {print"3"}   B→Aa) {print"4"}
若输入 b(((aa)a)a)b，采用自底向上分析，输出序列为____。
A.32224441    B.34242421    C.12424243    D.34442212`,
        hints: ['先归约最内层 `A→a` 打 `3`，再交替归约 `B→Aa)` 打 `4` 与 `A→(B` 打 `2`！'],
        answer: 'B',
        explain: '完整归约顺序：`A→a(3)` → `B→Aa)(4)` → `A→(B(2)` → `B→Aa)(4)` → `A→(B(2)` → `B→Aa)(4)` → `A→(B(2)` → `S→bAb(1)` ⇒ `34242421`。',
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
          '循环体内 `if` 两个分支结尾**都别忘 `j 103` 回跳条件判断**！',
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
        table: {
          caption: '背景知识：四元式 (op, arg1, arg2, result) 怎么读 & 本题 4 段对照',
          headers: ['行号段', '对应 C 代码', '四元式语法含义 & 背景知识'],
          rows: [
            ['`100–102`', '`e=1; n=1; i=1;`', '初始化：`(:=, 源, _, 目标)` 表示赋值，第 3 格用 `_` 占位。'],
            ['`103–105`', '`1/n >= 0.000001`', '条件判断：`t1` 是临时变量（`=1/n`）；`j>=` 表示“满足就跳转 106 进循环体”，否则下一行 `j` **无条件跳出口 116**（也可写 `114`，只要出口标号一致）。'],
            ['`106–110`', '`n=n*i; e=e+1/n;`', '循环体：拆成三地址原子指令（`t2=n*i`, `t3=1/n`, `t4=e+t3`），每条**最多 1 个运算符**！'],
            ['`111–113`', '`i++` 并回到条件', '步进与回跳：先 `i=i+1`，末尾必须 **`(j, _, _, 103)`** 跳回条件重新计算 `1/n`（**不是跳 100 初始化，也不是跳 106！**）。'],
          ],
        },
        pitfall: '写四元式记住 3 种模板即可：① 运算 `(op, x, y, t)`；② 赋值 `(:=, x, _, y)`；③ 跳转 `(jrop, x, y, 行号)` 或无条件 `(j, _, _, 行号)`。考卷上 `114` 或 `116` 当出口都能得分，关键是 `105` 和 `113` 的跳转目标别写错！',
      },
      {
        code: 'T14',
        type: '名词解释',
        title: '属性文法 7 个核心术语',
        fullPrompt: '14. 解释术语：属性、属性文法、继承属性、综合属性、语义子程序、语法制导的翻译、翻译模式。',
        hints: ['牢记方向：**综合属性**自下而上（右部→左部），**继承属性**自上而下/左向右！'],
        answer:
          '① 属性：文法符号关联的语义信息（类型/值/地址）；\n② 属性文法：CFG + 属性 + 语义规则；\n③ 继承属性：由左部或左侧兄弟属性算出（自上而下传）；\n④ 综合属性：由右部符号属性算出（自下而上传）；\n⑤ 语义子程序：附在产生式上的动作代码段；\n⑥ 语法制导翻译：以语法分析为框架同步执行语义动作；\n⑦ 翻译模式：将语义动作嵌入产生式右部指定执行时机。',
        table: {
          caption: '背景知识：7 个术语英文全称 + 一句生活比喻 + 真实编译例子',
          headers: ['术语', '英文', '怎么理解（含具体例子）'],
          rows: [
            ['**① 属性**', 'Attribute', '给语法树节点贴的“**便利贴**”，记着它的 `type`（类型）、`val`（数值）、`addr`（地址）等信息。'],
            ['**② 属性文法**', 'Attribute Grammar', '光有 CFG（语法树骨架）不知道代码含义，所以 **`属性文法 = CFG + 便利贴(属性) + 计算公式(语义规则)`**。'],
            ['**③ 继承属性**', 'Inherited Attribute', '信息**从上往下 / 从左往右**传（父节点或左边兄弟传给我）。例：`int a, b;` 里，`int` 类型从左边传给 `a` 和 `b`！'],
            ['**④ 综合属性**', 'Synthesized Attribute', '信息**从下往上**汇总（子节点算完交给父节点）。例：`E → E1 + T` 里，`E.val = E1.val + T.val`（先算两边再相加往上传）！'],
            ['**⑤ 语义子程序**', 'Semantic Action / Routine', '挂在产生式后面的一小段代码（比如 `{ emit("+", E1, T); }`），一旦用到这条产生式就执行它（类似 Bison/Yacc 里的 `{ ... }`）。'],
            ['**⑥ 语法制导翻译**', 'Syntax-Directed Translation (SDT)', '以语法分析（推导/归约）为骨架，**边认出语法结构，边顺手把语义动作（算值、查类型、生成四元式）做了**。'],
            ['**⑦ 翻译模式**', 'Translation Scheme', '比“属性文法”更工程化：把 `{ 动作 }` **直接嵌进产生式右部的指定位置**，明确规定“执行到哪一步就立刻运行动作”，例：`E → E1 + T { print("+"); }`！'],
          ],
        },
        pitfall: '区分最常考的一对：**综合属性** = 孩子→父亲（自下而上，如算表达式值）；**继承属性** = 父亲/左兄→我（自上而下/左→右，如传递变量声明类型 `int`）。',
      },
      {
        code: 'T15',
        type: '简答题',
        title: '为什么要生成中间代码？常见形式有哪些？',
        fullPrompt: '15. 为什么要生成中间代码？常见的中间代码有哪几种形式？',
        hints: ['原因 4 词：移植、优化、结构、调试；常见形式 5 种。'],
        answer: '原因：方便移植、利于代码优化、简化编译器结构、便于调试。\n常见 5 种形式：逆波兰式、抽象语法树（AST）、三元式、间接三元式、四元式。',
      },
      {
        code: 'T18',
        type: '逆波兰式复原',
        title: '把 ab+cde3-/+8*+ 复原成中缀表达式',
        fullPrompt: '18. 请把逆波兰式 ab+cde3-/+8*+ 复原成中缀表达式。',
        hints: ['用一个栈从左到右扫描：遇操作数入栈，遇双目运算符弹 2 个（**先弹右操作数，后弹左操作数！**），拼 `(左 op 右)` 再压回去。'],
        answer: '`(a + b) + (c + d / (e - 3)) * 8`',
        explain: '`ab+`→(a+b)；`e3-`→(e-3)；`d(e-3)/`→d/(e-3)；`c...+`→c+d/(e-3)；`...8*`→(c+d/(e-3))*8；最后相加。',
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
        code: 'T1(1)',
        type: '单选题',
        title: '数据空间分配顶层策略分类',
        fullPrompt: '(1) 分配目标程序数据空间的基本策略分为____。 A.栈式和堆式 B.局部和整体 C.静态和动态 D.程序运行前分配',
        hints: ['别掉坑选 A！栈式和堆式是“动态”下面的二级分类。'],
        answer: 'C',
      },
      {
        code: 'T1(2)',
        type: '单选题',
        title: 'DISPLAY 表记录的内容',
        fullPrompt: '(2) 过程的 DISPLAY 表中记录了____。 A.连接数据 B.嵌套层次 C.返回地址 D.入口地址',
        hints: ['中文全称叫“嵌套层次显示表”！'],
        answer: 'B',
      },
      {
        code: 'T1(3)',
        type: '单选题',
        title: '连接数据不包含哪项？',
        fullPrompt: '(3) 过程 P1 调用 P2 时，连接数据不包含____。 A.嵌套层次显示表 B.老 SP 值 C.返回地址 D.全局 DISPLAY 表地址',
        hints: ['连接数据存的是“老 SP、返回地址、全局 DISPLAY 地址”，不包括显示表本体！'],
        answer: 'A',
      },
      {
        code: 'T1(4)',
        type: '单选题',
        title: '堆式分配申请释放原则',
        fullPrompt: '(4) 堆式动态分配申请和释放存储空间遵守____原则。 A.先请先放 B.先请后放 C.后请先放 D.任意',
        hints: ['栈才是 LIFO（后请先放），`malloc/free` 呢？'],
        answer: 'D',
      },
      {
        code: 'T1(5)',
        type: '单选题',
        title: '栈式分配过程返回时的操作',
        fullPrompt: '(5) 栈式动态分配与管理在过程返回时应做的工作有____。 A.保护老 SP B.恢复老 SP C.保护老 TOP D.释放 TOP',
        hints: ['调用时“保护”，返回时“恢复”！'],
        answer: 'B',
      },
      {
        code: 'T1(6)',
        type: '单选题',
        title: '无 DISPLAY 表说明不允许什么？',
        fullPrompt: '(6) 如果活动记录中没有 DISPLAY 表，则说明____。 A.不允许递归定义 B.不允许嵌套定义 C.既不许嵌套也不许递归 D.两者都允许',
        hints: ['C 语言支持递归吗？支持！C 语言支持函数嵌套定义吗？不支持！'],
        answer: 'B',
      },
      {
        code: 'T1(7)',
        type: '单选题',
        title: '两个不同过程活动的生存期关系',
        fullPrompt: '(7) 两个不同过程的活动，其生存期是____的。 A.重叠且不嵌套 B.不重叠却嵌套 C.重叠且嵌套 D.不重叠也不嵌套',
        hints: ['P1 调用 P2 时，P1 还没结束 P2 就开始了。'],
        answer: 'C',
      },
      {
        code: 'T1(8)',
        type: '单选题',
        title: '动态存储分配的含义',
        fullPrompt: '(8) 编译的动态存储分配含义是____。 A.在运行阶段分配 B.在编译阶段分配 C.编译分配运行可改 D.都不是',
        hints: ['“动态”指运行阶段按需分配。'],
        answer: 'A',
      },
      {
        code: 'T7',
        type: '简答题',
        title: '三种存储分配策略及适用场景',
        fullPrompt: '7、常见的存储分配策略有哪几种？叙述何时使用何种存储分配策略。',
        hints: ['静态（全局/静态变量）、栈式动态（局部/形参/递归）、堆式动态（链表/树）。'],
        answer: '① 静态分配：编译期分配空间且不变，适合全局/静态变量，不支持递归；\n② 栈式动态分配：运行栈 LIFO 自动回收，适合局部变量、形参、递归调用、动态数组；\n③ 堆式动态分配：按需任意顺序申请释放，适合链表/树等不受栈束缚的数据结构。',
      },
      {
        code: 'T8',
        type: '简答题',
        title: '四种常见参数传递方式及区别',
        fullPrompt: '8、常用的参数传递方式有哪几种？各种方式有什么区别？',
        hints: ['传名（call-by-name）每次访问形参都重算实参表达式；传结果结束才拷回。'],
        answer: '① 传值：传实参副本，改形参不影响实参（C 默认）；\n② 传地址：共享同一单元，改形参即改实参；\n③ 传名：文本替换形参，每次访问重新求值实参；\n④ 传结果：入口拷入副本，结束后把结果拷回实参。',
      },
      {
        code: 'T11',
        type: '简答题',
        title: '为什么需要运行时分配及联系机制',
        fullPrompt: '11、为什么需要运行时存储分配？一个源程序是如何与运行时存储分配联系在一起的？',
        hints: ['从“编译期不知道数量和大小”切入。'],
        answer: '原因：递归、动态数组、局部变量随调用动态创建销毁，编译时无法确定大小，必须运行时分配。\n联系：编译器算好相对偏移，在目标代码里插入分配/释放/寻址指令；运行时执行这些指令完成动态管理。',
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
        code: 'T1(1)',
        type: '单选题',
        title: '优化的目标',
        fullPrompt: '(1) 优化可生成____的目标代码。 A.时间较短 B.空间较小 C.时间短但空间大 D.时间短且空间小',
        hints: ['教科书理想双目标。'],
        answer: 'D',
      },
      {
        code: 'T1(2)',
        type: '单选题',
        title: '不是针对循环的优化',
        fullPrompt: '(2) 下列优化方法中不是针对循环的是____。 A.强度削弱 B.删除归纳变量 C.删除多余运算 D.代码外提',
        hints: ['哪个属于基本块内的局部优化？'],
        answer: 'C',
      },
      {
        code: 'T1(3)',
        type: '单选题',
        title: '基本块的入口与出口个数',
        fullPrompt: '(3) 对一个基本块来说，____是正确的。 A.有一个入口和一个出口 B.一入多出 C.多入一出 D.多入多出',
        hints: ['顺序执行、中途不跳转不从中间跳入。'],
        answer: 'A',
      },
      {
        code: 'T1(4)',
        type: '单选题',
        title: '不能作为基本块入口的语句',
        fullPrompt: '(4) ____不能作为一个基本块的入口。 A.首句 B.条件转移目标 C.无条件转移下一条 D.无条件转移目标',
        hints: ['官方答案注意：无条件转移后顺序执行不到下一条。'],
        answer: 'C',
      },
      {
        code: 'T1(5)',
        type: '单选题',
        title: '基本块内的优化',
        fullPrompt: '(5) 基本块内的优化为____。 A.外提/删归纳 B.删多余运算/删无用赋值 C.强度削弱/外提 D.展开/合并',
        hints: ['排除所有循环优化选项即可。'],
        answer: 'B',
      },
      {
        code: 'T1(6)',
        type: '单选题',
        title: '程序流图中循环的定义',
        fullPrompt: '(6) 在程序流图中，称具有____的结点序列为一个循环。 A.非连通单入口 B.强连通多入口 C.非连通多入口 D.强连通单入口',
        hints: ['循环必须“能绕回来（强连通）”且“只有一个入口结点”。'],
        answer: 'D',
      },
      {
        code: 'T1(7)',
        type: '单选题',
        title: '必经结点二元关系不满足的性质',
        fullPrompt: '(7) 关于必经结点的二元关系，不正确的是____。 A.自反性 B.传递性 C.反对称性 D.对称性',
        hints: ['`a` 是 `b` 的必经结点，反过来 `b` 是 `a` 的吗？'],
        answer: 'D',
      },
      {
        code: 'T1(8)',
        type: '单选题',
        title: '回边 a→b 组成的循环结点集',
        fullPrompt: '(8) 已知有向边 a→b 是一条回边，则由它组成的循环是____所有结点组成的。 A.a,b+到b不经a B.a,b+到a不经b C.仅a+到a不经b D.仅b+到b不经a',
        hints: ['从回边起点 `a` 倒推，不能穿过入口 `b`！'],
        answer: 'B',
      },
      {
        code: 'T1(9)',
        type: '单选题',
        title: '循环不变运算的判定条件',
        fullPrompt: '(9) 对循环中各四元式，如果它的____，则标记为“不变运算”。 A.每个运算对象为常数 B.定值点在循环内 C.定值点在循环外 D.每个运算对象为常数或定值点在循环外',
        hints: ['常数或循环外定值都不会随迭代改变。'],
        answer: 'D',
      },
      {
        code: 'T1(10)',
        type: '单选题',
        title: '代码外提条件（找错项）',
        fullPrompt: '(10) 循环代码外提条件中错误的是____。 A.S 所在结点必经所有出口 B.A 在 L 中他处未再定值 C.B 和 C 必须是常量 D.L 中 A 引用点只由 S 到达',
        hints: ['只要在循环外定值就够了，不必是常量！'],
        answer: 'C',
      },
      {
        code: 'T2',
        type: '简答题',
        title: '局部优化、循环优化与全局优化',
        fullPrompt: '2、何谓局部优化、循环优化和全局优化？优化工作在编译的哪个阶段进行？',
        hints: ['按作用范围从小到大答，并点出“中间代码阶段”。'],
        answer: '局部优化 = 基本块内；循环优化 = 针对循环；全局优化 = 跨基本块、作用于整个过程。主要在中间代码阶段完成。',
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
        hints: ['按 3 条入口规则找刀口：首句 `read`、`L1:`、`L2:`、`if C<D` 的下一条 `E=A*A`、`if E>100` 的下一条 `halt` → 切出 5 块！'],
        answer: 'B1（read→if C<D goto L1）→ B2（E=A*A→halt）；B1→B3（L1→if E>100 goto L2）；B3→B4（halt）；B3→B5（L2: F=F-1; goto L1）；回边 B5 → B3 构成循环 {B3, B5}。',
      },
      {
        code: 'T11',
        type: '填空题',
        title: '优化范围与循环优化三项措施',
        fullPrompt: '11、填空：就实施优化的范围来说，分____优化和____优化。循环优化属于____优化。循环优化主要采用的三项措施是____、____、____。',
        hints: ['循环三板斧背死：代码外提、强度削弱、删除归纳变量。'],
        answer: '局部、全局、全局；代码外提、强度削弱、删除归纳变量。',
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
        code: 'T1(1)',
        type: '单选题',
        title: '评价代码生成器最重要的指标',
        fullPrompt: '(1) 评价一个代码生成器最重要的指标是____。 A.代码正确性 B.高效性 C.简洁性 D.维护性',
        hints: ['如果生成的指令结果都算错了，再快也没意义！'],
        answer: 'A',
      },
      {
        code: 'T1(2)',
        type: '单选题',
        title: '编译程序生成的目标代码形式',
        fullPrompt: '(2) 编译程序生成的目标代码通常有____。 A.可立即执行的机器码 B.汇编语言代码 C.待装配的机器码模块 D.A～C 项',
        hints: ['绝对机器码、汇编文本、可重定位 `.o/.obj` 模块全都算！'],
        answer: 'D',
      },
      {
        code: 'T1(3)',
        type: '单选题',
        title: '设计代码生成器要考虑的因素',
        fullPrompt: '(3) 设计一个代码生成器要考虑____。 A.具体机器结构 B.指令格式 C.字长及寄存器个数和种类 D.A～C 项',
        hints: ['后端高度依赖目标硬件特征。'],
        answer: 'D',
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
          '80x86 无符号 `DIV BX` 默认被除数是 `DX:AX`，所以 **`DIV` 前一定要先 `XOR DX, DX` 清零高 16 位！**（有符号 `IDIV` 用 `CWD`）',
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
        code: 'T6',
        type: '简答题',
        title: '目标代码生成阶段 7 个主要问题',
        fullPrompt: '6、一个编译程序的目标代码生成阶段主要需要考虑哪些问题？',
        hints: ['围绕“指令选择、寄存器分配、指令顺序、地址分配、硬件特性、局部优化、控制流” 7 点答。'],
        answer: '① 选择合适的目标指令；② 寄存器分配与溢出；③ 指令顺序安排；④ 运行时地址分配；⑤ 适配目标机硬件特征；⑥ 目标级局部优化；⑦ 正确处理分支/循环/调用控制流。',
      },
      {
        code: 'T7',
        type: '简答题',
        title: '引用信息和活跃信息的作用与实现',
        fullPrompt: '7、引用信息和活跃信息的作用是什么？如何实现？',
        hints: ['记住“反向数据流分析”4 个字：先求块内 `use/def`，再逆序迭代 `in/out` 到不动点。'],
        answer: '作用：引用信息记录变量定值前被引用；活跃信息表示该点之后变量值还会被使用（用于删无用赋值、寄存器分配）。\n实现：属于**反向数据流分析**，先求各块 `use`/`def` 集合，再利用数据流方程迭代计算 `in`/`out` 直到收敛。',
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
