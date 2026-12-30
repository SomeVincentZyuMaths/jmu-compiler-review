export interface DeepDiveTable {
  headers: string[];
  rows: string[][];
}

export interface DeepDiveBlock {
  heading?: string;
  body?: string;
  bullets?: string[];
  table?: DeepDiveTable;
  note?: string;
}

export interface DeepDiveItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  blocks: DeepDiveBlock[];
}

export const QA_DEEP_DIVES: Record<string, DeepDiveItem[]> = {
  'c1-q1': [
    {
      id: 'dd-ir-decouple',
      badge: '延伸深挖 · 前后端与 IR',
      title: '前后端如何靠中间表示（IR）解耦？真实工业界有哪些“业界标准”？',
      summary: '用“标准普通话”把 n×m 降成 n+m，并以多层 IR 接力兼顾高层语义与底层硬件。',
      blocks: [
        {
          heading: '1. 解耦本质：签一份“标准合同”',
          body: '前端只管源语言（C / Rust / Kotlin / Dart…），后端只管目标芯片（x86_64 / ARM64 / RISC-V / Wasm…）。中间定一套通用中间表示（IR, Intermediate Representation）：前端负责 `源语言 → IR`（n 份），后端负责 `IR → 目标机器码`（m 份），工作量从 `n × m` 降为 `n + m`，通用优化 Pass 也只需要在 IR 上写一次。',
        },
        {
          heading: '2. 工业界关键升级：IR 通常不是“只有一层”',
          bullets: [
            '高层 IR（保留类、泛型、借用、循环语义）：适合做语言级分析（如 Rust `HIR/MIR`、Kotlin `FIR/IR`、Dart `Kernel`）。',
            '中层 IR（与语言和机器都无关，常用 SSA 静态单赋值）：适合做常量折叠、死代码消除、LICM 等通用优化。',
            '底层 IR（接近 CPU 指令与寄存器）：交给后端做指令选择和寄存器分配。',
          ],
        },
        {
          heading: '3. 真实工业界有哪些“事实标准（de facto standard）”？',
          table: {
            headers: ['类别', '代表 IR / 字节码', '谁在用 / 解决什么问题'],
            rows: [
              ['原生编译事实标准', 'LLVM IR', 'Clang (C/C++)、Rust、Swift、Julia、Zig 共用；新语言吐出 LLVM IR 即可白嫖多芯片优化后端'],
              ['多层 / AI 编译', 'MLIR（LLVM 家族）', '支持自定义多层方言（Dialect），解决单一 LLVM IR 太底层、丢失张量/矩阵语义的问题'],
              ['跨平台字节码', 'JVM `.class` / `.NET IL` / WebAssembly', '分别作为 Java/Kotlin、C#/F# 与浏览器/沙箱（C/Rust/Go/Kotlin 均可编译到 Wasm）的通用合同'],
              ['刻意自研派', 'Go `internal/ssa` / GCC `GIMPLE/RTL`', 'Go 为极致编译速度、零 C++ 依赖及紧贴 GC/goroutine 栈选择自建 SSA；GCC 为历史成熟体系'],
            ],
          },
          note: '为什么不能“全宇宙强行统一成一套 IR”？因为保留高层语义（做借用检查/算子融合）和贴近底层硬件（做寄存器分配/指令调度）天然打架，现实做法是“多层各司其职 + 中间汇合到主流枢纽”。',
        },
      ],
    },
  ],

  'c1-q2': [
    {
      id: 'dd-compile-vs-interpret',
      badge: '延伸深挖 · jyy 视角',
      title: '为什么说“编译和解释其实没有严格界限”？（与教材逻辑自洽）',
      summary: '教材定义的是两种纯动作；现实语言往往把两者串成流水线，甚至按时机动态切换 AOT / JIT。',
      blocks: [
        {
          heading: '1. 一把不冲突教材的钥匙：区分“动作”与“语言标签”',
          bullets: [
            '编译（动作）：把表示 A 提前整体翻译成等价的表示 B。',
            '解释（动作）：直接读懂并执行表示 B 的语义（边读边跑）。',
          ],
          body: '几乎没有现代主流语言只做其中一种——它们大多是“先编译一段，再解释一段，跑热了再动态编译”。',
        },
        {
          heading: '2. 常见语言逐个对号入座',
          table: {
            headers: ['语言 / 引擎', '真实执行流水线'],
            rows: [
              ['Python (CPython)', '先编译成 `.pyc` 字节码，再用虚拟机主循环解释字节码（新版已引入实验性 JIT）'],
              ['JavaScript (V8)', '先编译成 Ignition 字节码解释启动，运行中采集类型反馈，热点函数 JIT 编译为机器码；猜错类型再退回解释'],
              ['Java / Kotlin', '`javac`/`kotlinc` 静态编译成 `.class` 字节码 → JVM 解释 + C1/C2 JIT；也可用 GraalVM Native Image 做 AOT'],
              ['C# (.NET)', '先编译成 IL 中间语言 → 默认 RyuJIT 运行时编译，也支持 Native AOT'],
              ['Dart (Flutter)', 'Debug 模式走 JIT（毫秒级热重载），Release 模式切 AOT（原生 ARM64/x64 机器码）'],
              ['C / Rust（连硬件也算！）', '虽属纯静态 AOT，但现代 x86 CPU 内部仍会把机器指令动态解码/翻译为微操作（`µop`）再乱序执行'],
            ],
          },
          note: '考场答题仍按教材标准口径区分“编译（整体翻译、产目标程序、快、改后重编）vs 解释（边译边跑、不产目标程序、慢、改后即跑）”；真实理解则把二者看作可串联、可切换的基本手段。',
        },
      ],
    },
  ],

  'c1-q3': [
    {
      id: 'dd-symtab-debugger',
      badge: '延伸深挖 · 符号表与调试器',
      title: '⑦ 表格管理程序（符号表） ↔ Debug 工具（GDB / IDE 断点）是一回事吗？',
      summary: '不是同一阶段运行的同一张表，而是“编译期母本”与“导出给调试器的抄本”的关系。',
      blocks: [
        {
          heading: '1. 用 `int count = 42;` 走一遍全链路',
          bullets: [
            '编译期（表格管理程序干活）：登记 `{ name: "count", type: int, scope: main, offset: -4 }`；语义阶段查表做类型检查；代码生成查表产出 `mov DWORD PTR [rbp-4], 42`。',
            'Release 构建：CPU 不认识变量名，只认数字地址 `[rbp-4]`，所以内部符号表用完就丢掉（体积小、难逆向）。',
            'Debug 构建（如 `gcc -g`）：编译器把符号表里的关键映射导出成调试信息表（Debug Info）塞进产物。',
            '运行期打断点：调试器读 `rip`（当前指令）与 `rbp`（栈底），查调试表把 `[rbp-4]` 里的 4 字节按 `int` 译成 `42` 显示在 IDE 里。',
          ],
        },
        {
          heading: '2. 不同语言生态里，这份“抄本”叫什么？',
          table: {
            headers: ['语言 / 生态', '导出的调试信息', '平时常见现象'],
            rows: [
              ['C / C++ / Rust / Go', 'DWARF（Linux/macOS）或 PDB（Windows）', '`gcc -g` 体积变大；部署前可用 `strip` 剥离符号瘦身'],
              ['Java / Kotlin', '`.class` 内 `LineNumberTable` / `LocalVariableTable`', '异常栈能精准打印 `Main.java:42`'],
              ['C# (.NET)', '同名 `.pdb` 文件', '常见 `App.dll` + `App.pdb` 成对出现'],
              ['JS / TypeScript', 'Source Map（`.js.map`）', '压缩混淆后仍能把断点映射回原 `.ts` 行列'],
              ['Python（特例）', '基本无需额外文件', '虚拟机 `locals()` / `globals()` 字典本身保留变量名与类型'],
            ],
          },
          note: '期末高频考点：编译程序绝大多数时间花在「表格管理（符号表查找与登记）」上，所以工业编译器必用哈希表 + 字符串驻留（String Interning）加速。',
        },
      ],
    },
    {
      id: 'dd-state-machine',
      badge: '延伸深挖 · 程序即状态机',
      title: 'jyy 老师说“程序就是状态机”，和符号表/编译原理怎么串起来？',
      summary: '状态 = 寄存器 + 内存；符号表/调试表是状态说明书；编译与优化就是等价翻译并缩短转移路径。',
      blocks: [
        {
          bullets: [
            '运行态：任意一瞬间，程序的全部状态 = CPU 寄存器（含 `PC/rip`）+ 内存（栈、堆、静态区）；每执行一条指令就是一次状态转移 `S₀ → S₁ → S₂`。',
            '符号表 / 调试表 = “状态说明书”：告诉调试器哪几个字节叫 `count`、按什么类型解码。',
            '调试器（GDB / IDE）= “暂停键 + 放大镜”：把状态机定格在 `Sᵢ`，再对照说明书展示变量面板。',
            '编译器 = 把高级语言状态机等价翻译成 CPU 机器指令状态机；第 6 章讲内存状态分区布局；第 7 章优化 = 不改变可观测行为前提下少走几步状态转移。',
          ],
          note: '小防混：第 2 章的 NFA/DFA 是编译器自己识别单词用的“小状态机”（有限个状态）；jyy 说的“程序是状态机”是广义运行态模型，状态空间是所有内存与寄存器组合的天文数字——思想同源，量级完全不同。',
        },
      ],
    },
  ],
};
