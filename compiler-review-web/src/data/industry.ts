import type { ChapterId } from './chapters';

export interface IndustryRefLink {
  label: string;
  repo: string;
  path: string;
  url: string;
}

export interface IndustryCase {
  title: string;
  langs: string[];
  badge: string;
  summary: string;
  designIdea: string;
  snippet?: {
    caption: string;
    code: string;
  };
  refs: IndustryRefLink[];
}

export interface IndustryTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ChapterIndustry {
  headline: string;
  tags: string[];
  tldr: string;
  table?: IndustryTable;
  cases: IndustryCase[];
  examBridge: string;
}

export const INDUSTRY_DATA: Record<ChapterId, ChapterIndustry> = {
  ch01: {
    headline: 'AOT vs JIT vs 解释：Dart / Python / JS / C / Java / Kotlin / Rust / Go / C# 全景图',
    tags: ['Dart AOT+JIT', 'Python', 'JS/V8', 'C', 'Java/Kotlin', 'Rust', 'Go', 'C#'],
    tldr: '课本把语言二分为“编译型 vs 解释型”，真实工业界其实是连续光谱：几乎所有现代运行时都会混用“前端编译成中间表示 + 解释/分层 JIT/AOT”来同时追求开发爽感、启动速度与峰值性能。',
    table: {
      title: '9 大常见语言编译路线对照（课本概念 → 工业落地）',
      headers: ['语言', '代表工具链', '中间形态 (IR / 字节码)', '执行模式', '典型亮点'],
      rows: [
        ['Dart', 'Dart SDK (dartvm / gen_snapshot)', 'Dart Kernel (.dill) → VM IL', 'Debug: JIT；Release: AOT', 'Flutter 开发靠 JIT 热重载，上线靠 AOT 秒开'],
        ['C', 'GCC / Clang (LLVM)', 'GIMPLE / LLVM IR → 汇编', '纯静态 AOT', '预处理→编译→汇编→链接，贴近课本 4 步模型'],
        ['Rust', 'rustc + LLVM', 'AST → HIR → MIR → LLVM IR', '纯静态 AOT', 'MIR 上做借用检查，后端复用 LLVM 吃多芯片'],
        ['Go', 'cmd/compile (自研 gc)', 'AST → IR → Go SSA', '纯静态 AOT（无 LLVM）', '编译飞快、自带 runtime/GC、交叉编译极爽'],
        ['Java / Kotlin', 'javac / kotlinc + HotSpot', '.class JVM 字节码（Kotlin 先过 FIR/IR）', '解释 + 分层 JIT (+ GraalVM AOT)', '一次编译到处运行；C1 快速启动，C2 极致优化'],
        ['C#', 'Roslyn + .NET CLR', 'IL (CIL) 中间语言', 'JIT (RyuJIT) + Native AOT', 'Roslyn 把编译器 API 化，直接赋能 VS/IDE'],
        ['JavaScript', 'V8 (Chrome / Node.js)', 'Ignition Bytecode + FeedbackVector', '解释 + 多层 JIT (Sparkplug/Maglev/TurboFan)', '没法提前静态确定类型，边跑边采集类型再优化'],
        ['Python', 'CPython', '.pyc 字节码', '字节码解释为主（新版本引入实验性 JIT）', '动态灵活、生态无敌，重计算常下沉到 C/Rust'],
      ],
    },
    cases: [
      {
        title: '经典双修标杆：Dart（Flutter 为什么能“改一行秒变界面”又“上线丝滑”）',
        langs: ['Dart', 'Flutter'],
        badge: 'AOT + JIT 双模',
        summary: 'Dart VM 罕见地把 JIT 与 AOT 塞进了同一套编译器后端（共用 Kernel → FlowGraph IL），按开发与发布两种场景各取所需。',
        designIdea: '开发阶段（Debug）用 JIT：修改 Widget 代码后直接把新代码注入运行中的 VM，保留当前 App 状态完成毫秒级 Hot Reload；发布阶段（Release）切换 AOT（precompiler）：做全程序静态分析、Tree-Shaking 摇掉死代码，直接生成原生 ARM64/x64 快照机器码，不再带 JIT 编译器体积更小、启动无预热卡顿。',
        snippet: {
          caption: '概念示意：同一份 Dart 源码的两条编译分叉',
          code: `源码 (.dart) ──Front-End──▶ Dart Kernel (.dill) ──▶ 共享 FlowGraph IL
                               ├─ Debug 模式  ▶ runtime/vm/compiler/jit/  (热点编译 + 热重载)
                               └─ Release 模式 ▶ runtime/vm/compiler/aot/  (全程序分析 + 原生快照)`,
        },
        refs: [
          {
            label: 'dart-lang/sdk · compiler/',
            repo: 'dart-lang/sdk',
            path: 'runtime/vm/compiler',
            url: 'https://github.com/dart-lang/sdk/tree/main/runtime/vm/compiler',
          },
        ],
      },
      {
        title: '纯字节码解释的“天花板”：CPython 如何执行你的 .py？',
        langs: ['Python'],
        badge: '字节码解释',
        summary: '很多同学以为 Python 是逐行读文本解释的；其实 CPython 也会先做词法→语法→AST→字节码（.pyc），再丢进一个巨大的评估循环里执行。',
        designIdea: 'Python/ceval.c 的 `_PyEval_EvalFrameDefault` 就是整台 Python 虚拟机的“心脏”，靠大 switch / computed goto 一条条派发字节码指令。它牺牲了 CPU 峰值速度，换来极快的改码试错周期和极低的工程复杂度。',
        refs: [
          {
            label: 'python/cpython · ceval.c',
            repo: 'python/cpython',
            path: 'Python/ceval.c',
            url: 'https://github.com/python/cpython/blob/main/Python/ceval.c',
          },
        ],
      },
      {
        title: '动态语言的性能奇迹：JS V8 引擎为什么先解释再 JIT？',
        langs: ['JavaScript', 'Node.js'],
        badge: '多层 JIT',
        summary: '浏览器打开网页不能先等 10 秒编译完再渲染，于是 V8 先用 Ignition 字节码解释器立刻跑起来，同时在运行中偷看变量类型。',
        designIdea: '运行中收集到的类型反馈存进 `FeedbackVector`；当某个函数变“热”，TieringManager 就把它升级交给优化编译器 TurboFan（结合 Sea of Nodes 图做内联和拆箱）。万一后续类型变了，就触发 Deoptimization（去优化）安全退回解释器。',
        refs: [
          {
            label: 'v8/v8 · src/interpreter',
            repo: 'v8/v8',
            path: 'src/interpreter',
            url: 'https://github.com/v8/v8/tree/main/src/interpreter',
          },
          {
            label: 'v8/v8 · src/compiler',
            repo: 'v8/v8',
            path: 'src/compiler',
            url: 'https://github.com/v8/v8/tree/main/src/compiler',
          },
        ],
      },
    ],
    examBridge: '考场答题仍按教材口径答：编译方式“先完整翻译成目标程序再运行、速度快、改后重编”，解释方式“边翻译边执行、不生成目标程序、速度慢”。Dart / V8 的混合模式只在理解时建立直觉，不要在名词解释里强行改写定义。',
  },

  ch02: {
    headline: '理论用正规式→NFA→DFA→Flex，工业界却大多“手写词法分析器”',
    tags: ['Rust', 'C# Roslyn', 'Go', 'Python'],
    tldr: '正规式和确定化理论是地基，但生产级编译器（rustc、Roslyn、Go、Clang、V8）几乎全部手写状态机 Lexer——为了更好懂的报错信息、更快的零拷贝切片以及处理缩进/注释/增量编辑等“不规则需求”。',
    table: {
      title: '工业 Lexer 常见取舍',
      headers: ['项目 / 语言', '词法器实现策略', '特别要解决的工程痛点'],
      rows: [
        ['Rust (rustc)', '纯手写无依赖 crate (`rustc_lexer`)', '只产轻量 `(TokenKind, len)`，不绑死报错与字符串池'],
        ['C# (Roslyn)', '手写 `Lexer.cs` + `SlidingTextWindow`', '保留空白和注释（Trivia），让 IDE 格式化/重构不丢排版'],
        ['Python', '手写/定制 Tokenizer（含缩进栈）', '把行首空格变化翻译成虚拟 `INDENT` / `DEDENT` Token'],
        ['教学 / SQL / 小工具', 'Flex / JFlex / ANTLR 生成器', '规则变更快，适合快速搭原型或标准 DSL'],
      ],
    },
    cases: [
      {
        title: '极简零依赖的现代典范：Rust `rustc_lexer`',
        langs: ['Rust'],
        badge: '手写 DFA',
        summary: 'rustc 刻意把词法扫描拆成完全独立的小库：输入一段 `&str`，只输出 Token 种类和字节长度。',
        designIdea: '它连源码行号、字符串驻留（interning）、报错渲染都不碰——因为这样 IDE、语法高亮插件和宏系统都能直接复用它；需要原始文本时直接按长度切切片即可，做到零多余内存分配。',
        snippet: {
          caption: 'Rust 思路示意：Token 只存“种别 + 长度”，直接切片省内存',
          code: `// 课本二元组：(种别码, 属性值字符串)
// rustc_lexer 思路：只记录 TokenKind 与 len，源文本无需重复拷贝
Token { kind: TokenKind::Ident, len: 5 } // 切片 source[offset..offset+5]`,
        },
        refs: [
          {
            label: 'rust-lang/rust · rustc_lexer',
            repo: 'rust-lang/rust',
            path: 'compiler/rustc_lexer',
            url: 'https://github.com/rust-lang/rust/tree/main/compiler/rustc_lexer',
          },
        ],
      },
      {
        title: '为了 IDE 而生的词法器：C# Roslyn 的滑动窗口与 Trivia',
        langs: ['C#'],
        badge: 'IDE 友好',
        summary: '传统编译器一看到空格、换行、注释就扔掉，但 Roslyn 必须把它们完整留下来。',
        designIdea: '`SlidingTextWindow` 在内存里维护一个字符滑动窗口高效扫描前瞻字符；同时把注释/空白作为 Syntax Trivia 挂在 Token 前后，确保代码重构、自动格式化后你的注释一个字都不会丢。',
        refs: [
          {
            label: 'dotnet/roslyn · Lexer.cs',
            repo: 'dotnet/roslyn',
            path: 'src/Compilers/CSharp/Portable/Parser/Lexer.cs',
            url: 'https://github.com/dotnet/roslyn/blob/main/src/Compilers/CSharp/Portable/Parser/Lexer.cs',
          },
          {
            label: 'dotnet/roslyn · SlidingTextWindow.cs',
            repo: 'dotnet/roslyn',
            path: 'src/Compilers/CSharp/Portable/Parser/SlidingTextWindow.cs',
            url: 'https://github.com/dotnet/roslyn/blob/main/src/Compilers/CSharp/Portable/Parser/SlidingTextWindow.cs',
          },
        ],
      },
    ],
    examBridge: '考场题仍严格按 Thompson 构造法（RE→NFA）、子集法（NFA→DFA）、分割法（DFA 最小化）手算；记住“最左最长匹配原则”在手写 Lexer 和 Flex 里同样是铁律。',
  },

  ch03: {
    headline: '期末必考 LL(1) / SLR(1) 分析表，工业界却是“递归下降 + PEG + 增量解析”的天下',
    tags: ['C# Roslyn', 'Python', 'Java/Kotlin', 'Rust'],
    tldr: 'LL(1) 和 LR 教会你预测与归约的数学本质；真实编程语言通常有大量上下文敏感边缘情况，于是工业界常采用“手写递归下降（结合 Pratt 优先级解析）”，而 Python 3.9+ 直接把老的 LL(1) 换成了更灵活的 PEG 解析器。',
    table: {
      title: '语法分析方案在工业界怎么选？',
      headers: ['方案', '代表语言 / 工具', '优势', '局限'],
      rows: [
        ['手写递归下降', 'C# (Roslyn)、Go、Rust、Java (javac)、Kotlin、V8', '错误恢复极强、调试直观、能顺手处理怪语法', '代码量较大，需要人工维护文法一致'],
        ['PEG（解析表达文法）', 'Python 3.9+、各种新脚本语言', '天然消除二义性、比 LL(1) 表达力强', '最坏情况需要记忆化（Packrat）吃内存'],
        ['LALR(1) / LR 生成器', 'Bison / Yacc、SQLite、PostgreSQL SQL', '改 .y 文法就能自动生成查表状态机', '报错信息生硬、冲突调试门槛高'],
      ],
    },
    cases: [
      {
        title: '边敲代码边解析：C# Roslyn 的 `LanguageParser` 与增量 `Blender`',
        langs: ['C#'],
        badge: '增量解析',
        summary: '你在 VS / Rider 里删掉一个分号，IDE 不可能把 5000 行文件从头重解析一遍。',
        designIdea: 'Roslyn 的 `LanguageParser.cs` 是手写递归下降语法分析器，并配合 `Blender` 把“上次旧语法树未修改的部分”和“本次新修改位置重新 Lex 的 Token 流”混合复用，实现打字时毫秒级刷新红波浪线。',
        refs: [
          {
            label: 'dotnet/roslyn · LanguageParser.cs',
            repo: 'dotnet/roslyn',
            path: 'src/Compilers/CSharp/Portable/Parser/LanguageParser.cs',
            url: 'https://github.com/dotnet/roslyn/blob/main/src/Compilers/CSharp/Portable/Parser/LanguageParser.cs',
          },
          {
            label: 'dotnet/roslyn · Blender.Reader.cs',
            repo: 'dotnet/roslyn',
            path: 'src/Compilers/CSharp/Portable/Parser/Blender.Reader.cs',
            url: 'https://github.com/dotnet/roslyn/blob/main/src/Compilers/CSharp/Portable/Parser/Blender.Reader.cs',
          },
        ],
      },
      {
        title: 'Python 为什么用 ASDL 定义整棵 AST？',
        langs: ['Python'],
        badge: 'AST 自动生成',
        summary: 'Python 语法改动频繁（比如海象运算符、模式匹配 `match/case`），手维护 C 结构体很容易漏。',
        designIdea: 'CPython 用一份简洁的 `Parser/Python.asdl` 声明所有 AST 节点结构，再由脚本自动生成对应的 C 头文件与构造代码，保证语法分析产出和后续编译器消费的结构严丝合缝。',
        refs: [
          {
            label: 'python/cpython · Python.asdl',
            repo: 'python/cpython',
            path: 'Parser/Python.asdl',
            url: 'https://github.com/python/cpython/blob/main/Parser/Python.asdl',
          },
        ],
      },
    ],
    examBridge: '记住 LL(1) 和 SLR(1) 依然是理解递归下降（为何必须消左递归、提取左公因子）和移进-归约冲突的钥匙；样题 Q2/Q3 直接按教材表结构走完栈变化过程就能拿满分。',
  },

  ch04: {
    headline: '从课本“查符号表算类型”，进化到 Rust 借用检查与 Kotlin K2 空安全',
    tags: ['Rust', 'Kotlin', 'TypeScript', 'C#'],
    tldr: '语法只能管“句子通不通”，语义分析才管“这话合不合理”。现代语言把越来越多的并发安全、空指针防护、内存所有权问题都前移到了语义分析阶段——用更聪明的编译期检查换运行时零崩溃。',
    cases: [
      {
        title: '最硬核的静态语义检查：Rust `rustc_borrowck` 借用检查器',
        langs: ['Rust'],
        badge: '零 GC 内存安全',
        summary: 'C 容易野指针、Java/Go 依赖 GC，而 Rust 在语义/MIR 分析阶段就用数学规则把内存生命周期算清楚。',
        designIdea: '`rustc_borrowck` 在中级中间表示（MIR）的控制流图上跑非词法生命周期（NLL）分析，静态检查“同一时刻要么只有一个可变借用，要么有多个不可变借用”，从而在编译期拦截悬垂引用与数据竞争，运行时无需 GC 开销。',
        snippet: {
          caption: 'Rust 编译期拦截“返回局部引用”示意图',
          code: `fn dangling() -> &i32 {
    let x = 42;
    &x // 编译期 borrowck 直接报错：x 在函数结束时销毁，引用将悬空！
}`,
        },
        refs: [
          {
            label: 'rust-lang/rust · rustc_borrowck',
            repo: 'rust-lang/rust',
            path: 'compiler/rustc_borrowck',
            url: 'https://github.com/rust-lang/rust/tree/main/compiler/rustc_borrowck',
          },
        ],
      },
      {
        title: 'Kotlin K2 编译器的灵魂：FIR 前端语义管线',
        langs: ['Kotlin', 'Java'],
        badge: '空安全 & 智能转换',
        summary: 'Kotlin 把空指针从“线上炸弹”变成编译报错，靠的就是前端强类型语义分析与控制流窄化（Smart Cast）。',
        designIdea: '新版 K2 前端（`compiler/fir`）把语法解析后的树按阶段（`RAW_FIR` → `TYPES` → `STATUS` → 解析检查）逐层补全符号与类型信息，不仅让编译速度大幅提升，也让 Kotlin 可以更顺畅地统一检查 JVM / JS / Native / Wasm 多端语义。',
        refs: [
          {
            label: 'JetBrains/kotlin · compiler/fir',
            repo: 'JetBrains/kotlin',
            path: 'compiler/fir',
            url: 'https://github.com/JetBrains/kotlin/tree/master/compiler/fir',
          },
        ],
      },
    ],
    examBridge: '课本语义分析常考属性文法（综合属性/继承属性）、符号表作用域栈（`Enter`/`Lookup`/`Exit`）与 S 属性/L 属性定义；把 Kotlin 的 `if (x != null)` 类型推导理解成“依赖控制流传递的语义属性”，概念瞬间就通了。',
  },

  ch05: {
    headline: '四元式和逆波兰式的工业后裔：字节码、多层 IR 与 SSA',
    tags: ['Kotlin', 'Go', 'Dart', 'Rust', 'C#'],
    tldr: '课本用四元式和逆波兰式让你看懂“复杂表达式如何拆成一步步简单指令”。工业编译器会把这一步拆得更细——常见的是“高层语义 IR → 中层分析/优化 IR → 底层近机器 IR”，再辅以 SSA（静态单赋值）让后续优化事半功倍。',
    table: {
      title: '工业界主流 IR / 字节码分层',
      headers: ['生态', '中间表示层次', '最大好处'],
      rows: [
        ['Kotlin 多平台', 'FIR → Kotlin IR → JVM / JS / LLVM / Wasm', '一份前端代码统一支撑手机/网页/后端/桌面'],
        ['Rust', 'AST → HIR → MIR → LLVM IR', '在 MIR 上做借用检查与轻量优化，再喂给 LLVM'],
        ['Go', 'AST → Go IR → Go SSA (`internal/ssa`)', '每个变量只赋值一次，数据流分析极简单'],
        ['Dart / Java / C#', 'Kernel `.dill` / JVM `.class` / .NET `IL`', '天然跨平台分发，后续既能解释/JIT 也能 AOT'],
      ],
    },
    cases: [
      {
        title: '一份代码跑遍全平台：Kotlin Common IR',
        langs: ['Kotlin'],
        badge: '统一中间层',
        summary: 'Kotlin 既能编译成 Java 字节码，也能编译成 JS、原生二进制（Native）和 WebAssembly。',
        designIdea: '靠的正是 `compiler/ir` 这层统一的中间表示——这正是第 1 章讲的 `n×m → n+m` 在真实世界最教科书级别的落地：语法糖、协程状态机改写等逻辑尽量在公共 IR 层做一次，然后分别降维成不同目标平台代码。',
        refs: [
          {
            label: 'JetBrains/kotlin · compiler/ir',
            repo: 'JetBrains/kotlin',
            path: 'compiler/ir',
            url: 'https://github.com/JetBrains/kotlin/tree/master/compiler/ir',
          },
        ],
      },
      {
        title: '不依赖 LLVM 也能飞快优化：Go 的 SSA 后端',
        langs: ['Go'],
        badge: 'SSA 静态单赋值',
        summary: '四元式里同一个临时变量或 `x` 可能被改写很多次，优化器分析起来很痛苦；SSA 规定“每个虚拟变量只允许被定义一次”。',
        designIdea: 'Go 编译器的 `src/cmd/compile/internal/ssa` 把代码转为由 `Block`（基本块）和 `Value`（SSA 值）组成的图，再跑一系列自动生成的重写规则（如常量折叠、死代码消除、拷贝消除），兼顾编译速度与生成代码质量。',
        snippet: {
          caption: '课本四元式 vs 工业 SSA 直观对比',
          code: `// 普通四元式（x 被反复覆盖）     // SSA 形式（每次赋值新编号，依赖一目了然）
(=, 1, , x)                         x1 = 1
(+, x, 2, x)                        x2 = x1 + 2
(*, x, 3, y)                        y1 = x2 * 3`,
        },
        refs: [
          {
            label: 'golang/go · internal/ssa',
            repo: 'golang/go',
            path: 'src/cmd/compile/internal/ssa',
            url: 'https://github.com/golang/go/tree/master/src/cmd/compile/internal/ssa',
          },
        ],
      },
    ],
    examBridge: '样题 Q4/Q5 考的是“逆波兰式 + 四元式”，千万记得本课程单目负号写作 `@`（如 `(@, c, , T1)`）；平时写代码看到 LLVM IR、JVM 字节码、Go SSA，就把它们想成“带类型和 SSA 编号的超级四元式”。',
  },

  ch06: {
    headline: '活动记录（栈帧）的真实模样：JVM 统一帧抽象、Go 动态栈与逃逸分析',
    tags: ['Java', 'Go', 'C', 'Rust', 'Python'],
    tldr: '课本上的“动态链（控制链）/ 静态链（访问链）/ 局部变量区 / 参数区”，在现代 CPU 与运行时里依然活生生存在——只是为了高并发与垃圾回收，Go 把栈做成可自动扩缩的“微栈”，JVM 把解释帧和编译帧统一成一套抽象。',
    cases: [
      {
        title: 'HotSpot JVM 的栈帧抽象：`frame.hpp`',
        langs: ['Java', 'Kotlin'],
        badge: '混合帧遍历',
        summary: '一个 Java 线程的调用栈里，可能同时叠着“解释执行的方法帧”“JIT 编译的原生代码帧”和“C/C++ 本地方法帧”。',
        designIdea: 'OpenJDK 用 `src/hotspot/share/runtime/frame.hpp` 给不同种类的物理栈帧套上统一接口，这样 GC 扫描活跃对象引用、异常打印 StackTrace、调试器单步追踪时，都能无缝穿过不同执行模式。',
        refs: [
          {
            label: 'openjdk/jdk · frame.hpp',
            repo: 'openjdk/jdk',
            path: 'src/hotspot/share/runtime/frame.hpp',
            url: 'https://github.com/openjdk/jdk/blob/master/src/hotspot/share/runtime/frame.hpp',
          },
        ],
      },
      {
        title: '为什么 Go 能同时开几十万个 goroutine？',
        langs: ['Go', 'C', 'Rust'],
        badge: '动态栈 + 逃逸分析',
        summary: '传统 C/Java 操作系统线程一开就是几 MB 固定栈空间，开一万个内存就爆了；Go 的 goroutine 初始栈只有几 KB，不够用再动态扩容拷贝。',
        designIdea: '配合编译器在编译期做的逃逸分析（Escape Analysis）：如果函数里的局部变量指针“没逃出函数外”，就直接放栈上（函数返回秒回收、零 GC 压力）；一旦被返回或存进全局/闭包，就自动分配到堆上。',
        snippet: {
          caption: 'Go 逃逸分析：同是局部变量，放栈还是放堆由编译器决定',
          code: `func stayOnStack() int {
    x := 42       // 未逃逸 → 放当前栈帧，返回自动弹栈
    return x
}
func escapeToHeap() *int {
    y := 42       // 返回地址逃出栈帧 → 编译器改放堆上交给 GC 管
    return &y
}`,
        },
        refs: [
          {
            label: 'golang/go · internal/escape',
            repo: 'golang/go',
            path: 'src/cmd/compile/internal/escape',
            url: 'https://github.com/golang/go/tree/master/src/cmd/compile/internal/escape',
          },
        ],
      },
    ],
    examBridge: '记住教材经典考点：局部非静态变量存栈（活动记录）、静态/全局变量存静态数据区、`new/malloc` 动态对象存堆；嵌套过程语言找外层变量靠“静态链（Access Link）”，返回调用者靠“动态链（Control Link）”。',
  },

  ch07: {
    headline: '从课本基本块与回边优化，到 V8 TurboFan、HotSpot C2 与 Dart Tree-Shaking',
    tags: ['JS/V8', 'Java', 'Dart', 'Go'],
    tldr: '课本教你画基本块、CFG 控制流图、找循环回边并做代码外提/强度削弱/删除无用赋值。现代工业优化编译器把这些全升级成图算法：一边用 Sea of Nodes / Ideal Graph 做激进优化，一边用全程序分析直接“摇掉”用不到的函数。',
    cases: [
      {
        title: '把控制流和数据流熔成一张大图：V8 TurboFan 与 HotSpot C2',
        langs: ['JavaScript', 'Java', 'Kotlin'],
        badge: 'Sea of Nodes / GVN',
        summary: '课本里的 CFG 只画基本块跳转；V8 的 TurboFan 和 Java HotSpot 的 C2（`opto`）都采用经典的 Sea of Nodes 图表示，把控制依赖和数据依赖放进同一张 IR 图里做优化。',
        designIdea: '这样做能让全局值编号（GVN）、死代码消除、循环不变量外提（LICM）和向量化（SuperWord）统一表达成“图节点化简”。在动态语言 V8 中还会结合运行时类型猜测做激进优化，猜错就安全 Deopt（去优化）回退解释器。',
        refs: [
          {
            label: 'openjdk/jdk · opto/loopopts.cpp',
            repo: 'openjdk/jdk',
            path: 'src/hotspot/share/opto/loopopts.cpp',
            url: 'https://github.com/openjdk/jdk/blob/master/src/hotspot/share/opto/loopopts.cpp',
          },
          {
            label: 'v8/v8 · src/compiler',
            repo: 'v8/v8',
            path: 'src/compiler',
            url: 'https://github.com/v8/v8/tree/main/src/compiler',
          },
        ],
      },
      {
        title: '死代码消除的终极形态：Dart AOT 的 Precompiler & Tree-Shaking',
        langs: ['Dart', 'Flutter'],
        badge: '全程序优化',
        summary: '你在 Flutter 里只用了 Material 组件库里的 3 个按钮，最终安装包却不需要塞进整个组件库。',
        designIdea: 'Dart AOT 编译器的 `precompiler` 从 `main()` 入口出发做全程序可达性分析（类似超大号的 DAG 无用代码删除），没被调用到的类、方法甚至字段全部直接剔除，再对剩余函数做去虚化（Devirtualization）和内联。',
        refs: [
          {
            label: 'dart-lang/sdk · compiler/aot',
            repo: 'dart-lang/sdk',
            path: 'runtime/vm/compiler/aot',
            url: 'https://github.com/dart-lang/sdk/tree/main/runtime/vm/compiler/aot',
          },
        ],
      },
    ],
    examBridge: '样题 Q6 切基本块牢记 3 条入口规则：“① 第一条语句；② 任何转移指令的目标语句；③ 条件/无条件转移指令的下一条语句”。如果看到 `B5 → B3` 跳回前面，那条就是循环回边（Back-edge）！',
  },

  ch08: {
    headline: '最后一公里：从抽象 IR 到真实 x86-64 / ARM64 机器码与贪心寄存器分配',
    tags: ['C', 'Rust', 'LLVM', 'Dart', 'Go'],
    tldr: '课本用 80x86 的 `AX/BX/CX/DX` 让你体验寄存器只有几个、必须精打细算甚至做 `XOR DX, DX` 清零。现代后端（LLVM、Go、Dart）依然面对同一个核心难题：无限多个虚拟变量怎么塞进有限的物理寄存器里，尽量少往内存“溢出（Spill）”。',
    cases: [
      {
        title: '现代编译后端的“共享大脑”：LLVM 贪心寄存器分配与多目标后端',
        langs: ['C', 'C++', 'Rust', 'Swift'],
        badge: 'RegAllocGreedy',
        summary: 'C (Clang)、Rust (`rustc`)、Swift 之所以都能轻松编译出 x86_64、ARM64、RISC-V、WebAssembly 高性能机器码，背后站着同一套 LLVM 后端。',
        designIdea: '在 `llvm/lib/CodeGen/RegAllocGreedy.cpp` 中，分配器会按活跃区间（Live Range）的优先级和溢出代价做启发式分配与区间分裂（Split），把热点循环变量死死钉在寄存器里，把冷变量才溢出到栈内存；而 `llvm/lib/Target/X86` 则负责把抽象指令翻译成真正的 x86 指令编码。',
        refs: [
          {
            label: 'llvm/llvm-project · RegAllocGreedy.cpp',
            repo: 'llvm/llvm-project',
            path: 'llvm/lib/CodeGen/RegAllocGreedy.cpp',
            url: 'https://github.com/llvm/llvm-project/blob/main/llvm/lib/CodeGen/RegAllocGreedy.cpp',
          },
          {
            label: 'llvm/llvm-project · Target/X86',
            repo: 'llvm/llvm-project',
            path: 'llvm/lib/Target/X86',
            url: 'https://github.com/llvm/llvm-project/tree/main/llvm/lib/Target/X86',
          },
        ],
      },
      {
        title: '为什么 AOT 产机器码和 JIT 产机器码手感不同？',
        langs: ['Dart', 'Java', 'C#', 'JS/V8'],
        badge: 'AOT vs JIT 目标代码',
        summary: 'AOT 在你电脑打包时慢慢编译，可以花几秒钟做最狠的优化；JIT 在用户手机/浏览器运行时现场写机器码，必须严格控制编译耗时。',
        designIdea: '所以 JIT（如 V8 TurboFan / HotSpot C1/C2 / Dart JIT / .NET RyuJIT）通常用线性扫描或简化版寄存器分配来追求“编得快”，而 AOT（LLVM `-O3` / Rust release / Dart AOT）更舍得花时间做全局图染色/贪心分配与指令调度。',
        refs: [
          {
            label: 'dart-lang/sdk · compiler/backend',
            repo: 'dart-lang/sdk',
            path: 'runtime/vm/compiler/backend',
            url: 'https://github.com/dart-lang/sdk/tree/main/runtime/vm/compiler/backend',
          },
        ],
      },
    ],
    examBridge: '样题 Q7 考 80x86 汇编翻译，记住两个高频丢分点：① 有符号除法 `IDIV` 必须先做 `CWD` 符号扩展，无符号 `DIV` 才用 `XOR DX, DX` 清零；② 写寄存器分配时别忘了说明“活跃变量分析 + 溢出写回内存（Spill）”。',
  },
};
