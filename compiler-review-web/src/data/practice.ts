export interface HwProblem {
  code: string;
  type: string;
  prompt: string;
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

export interface LabStep {
  title: string;
  what: string;
  examLink: string;
  codeBlock?: {
    caption: string;
    code: string;
  };
  keyPoints: string[];
}

export interface LabGuide {
  id: string;
  num: number;
  title: string;
  deadline: string;
  envAndTools: string;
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
        prompt: '编译程序定义 / 多遍目的 / 构造要素 / 最耗时阶段 / 编译对象',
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
        prompt: '翻译程序、编译程序、解释程序、源程序、目标程序、遍、前端、后端',
        answer:
          '① 翻译程序：把源语言程序等价转换为目标语言程序（含编译、汇编、解释程序）。\n② 编译程序：把高级语言完整翻译成机器/汇编目标程序。\n③ 解释程序：边解释边执行，不生成完整目标程序。\n④ 源程序：待翻译的高级语言程序；⑤ 目标程序：编译输出的汇编/机器程序。\n⑥ 遍（Pass）：对源程序/中间表示完整扫描处理一次。\n⑦ 前端：依赖源语言（词法→语法→语义→中间代码→部分优化）。\n⑧ 后端：依赖目标机（目标优化→目标代码生成）。',
      },
      {
        code: 'T5',
        type: '简答题',
        prompt: '高级语言两种执行方式、主要异同点，及编译方式执行过程',
        answer:
          '相同点：都完成高级语言到机器行为的转换，都要做词法/语法/语义分析。\n不同点：编译先完整翻译产目标程序、运行快、改后需重编；解释不产目标程序、边译边执行、运行慢、改后直接跑。\n编译 5 步：预处理 → 编译（词/语/义/中间代码/优化/汇编）→ 汇编（.obj）→ 链接（合并库生成可执行文件）→ 运行（OS 加载交 CPU 执行）。',
      },
      {
        code: 'T7',
        type: '简答题',
        prompt: '编译程序主要构成成分与各自功能（附中英对照见第 1 章 Q3）',
        answer:
          '6 阶段：词法分析器（Token）、语法分析器（语法树）、语义分析器（静态语义/类型检查）、中间代码生成器（四元式等）、代码优化器（等价变换提速）、目标代码生成器（汇编/机器码） + 2 公共模块：表格管理程序（符号表）、错误处理程序（报错与恢复）。',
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
        prompt: '构词规则、二元组输出、NFA/DFA 等价性、正规式与 CFG 能力对比',
        answer: '(1)B (2)B (3)B (4)D (5)B (6)C (7)C (8)A (9)B (10)B',
        table: {
          headers: ['小题', '答案', '踩分点'],
          rows: [
            ['(1) 词法分析依据', 'B', '构词规则（语法看语法规则，语义看语义规则）'],
            ['(2)-(3) 输入 / 输出', 'B / B', '输入源程序字符串，输出二元组 (种别编码, 单词自身值)'],
            ['(4) 偶数个 0 状态图', 'D', 'X 为初态兼终态，每读 0 翻转奇偶；1 保持状态'],
            ['(5)-(6) NFA/DFA', 'B / C', '任意 NFA 一定存在等价 DFA；DFA 用于词法分析'],
            ['(7) 错误论述', 'C', '正规式描述能力弱于上下文无关文法（不能数括号嵌套）'],
            ['(8) 等价 (a|b)*(a|b)', 'A', '(a|b)(a|b)*，至少含 1 个 a/b，不能匹配空串 ε'],
            ['(9) 带回路状态结点', 'B', '代码实现一般对应循环语句 while/for'],
            ['(10) f(s0,a)=s1, f(s1,a)=s2...', 'B', '必须以 aa 开头，后面任意：aa(a|b)*'],
          ],
        },
      },
      {
        code: 'T2',
        type: '简答题',
        prompt: '什么是扫描器？功能是什么？',
        answer:
          '扫描器即词法分析器（编译第 1 阶段）。功能：① 过滤空格/换行/注释；② 识别单词（标识符/关键字/常数/运算符/界符）；③ 输出二元组 (种别编码, 属性值)；④ 简单词法报错；⑤ 将标识符填入符号表。',
      },
      {
        code: 'T4',
        type: '证明/辨析',
        prompt: '正规式 (ab)*a 与 a(ba)* 是否等价？',
        answer:
          '等价！两者都生成 { a, aba, ababa, … }——即所有以 a 开头和结尾、b 只出现在两个 a 之间的奇数长度串。',
      },
      {
        code: 'T11',
        type: '算法计算（重头戏）',
        prompt: '用子集法（算法 2.2）把 NFA M 转为等价 DFA M\'',
        answer:
          '① 先加新初态 X\' 与新终态 Y\'（ε 边连入 X、连出 Y）；\n② 求初态闭包 ε-Closure(X\') = {X\', X} 作为 DFA 首行；\n③ 反复对每个未展开集合 I 计算 Ia = ε-Closure(move(I, a))、Ib = ε-Closure(move(I, b))，新集合加入行首；\n④ 收敛后共得 7 个非空状态集合：{X\',X}→S, {1}→A, {2}→B, {2,3,Y,Y\'}→C, {2,Y,Y\'}→D, {2,4}→E, {2,3,4,Y,Y\'}→F, {2,4,Y,Y\'}→G（含 Y\' 的 C/D/F/G 为终态）。',
        pitfall: '算 move(I, a) 之后千万别漏再包一层 ε-Closure(...)，且只要集合里包含 Y\' 就必须标为终态！',
      },
      {
        code: 'T13',
        type: '判断题 (1)-(5)',
        prompt: '有限自动机与正则表达式基本性质',
        answer: '(1)√ · (2)√ · (3)× · (4)× · (5)√',
        explain:
          '(3) 错：有限集 L={x,y,z} 只需 2 个状态（q0 经 x/y/z 都到终态 q1），不是至少 4 个；(4) 错：以 b 开头应为 b(a|b)*，不是 b*(a|b)*。',
      },
      {
        code: 'T14',
        type: '综合选择',
        prompt: 'DFA 五元组 VT={0,1}, Q={q0,q1,q2}, Qf={q2}, δ(q0,0)=q1, δ(q1,0)=q2, δ(q2,0/1)=q2',
        answer: 'A: ③确定 · B: 图② · C: ② 00(0|1)* · D: ④以两个 0 开始的 0/1 串',
      },
      {
        code: 'T15 & T17',
        type: '规则与计数',
        prompt: 'C 语言词法规则（T15）+ 长度 n 字符串前缀/后缀个数（T17）',
        answer:
          'T15：标识符正则式 `[a-zA-Z_][a-zA-Z_0-9]*`（不与关键字重名，区分大小写）；整型分十/八(0)/十六(0x)；实型分小数/指数(E/e)。\nT17：长度 n 的串前缀与后缀各 n+1 个（别忘空串 ε 和自身！）。例 `abcd` 前缀：ε, a, ab, abc, abcd；后缀：ε, d, cd, bcd, abcd。',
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
        prompt: 'G[S]: S→(T)|a+S|a, T→T,S|S 消除左递归、提取左因子，写递归子程序',
        answer:
          '改造后：\nS → (T) | aS\'\nS\' → +S | ε\nT → ST\'\nT\' → ,ST\' | ε',
        codeBlock: {
          caption: '不带回溯的递归下降伪代码（与实验二同构）',
          code: `void S()  { if (tok=='(') { match('('); T(); match(')'); } else if (tok=='a') { match('a'); S_prime(); } else error(); }
void S_prime() { if (tok=='+') { match('+'); S(); } /* else ε */ }
void T()  { S(); T_prime(); }
void T_prime() { if (tok==',') { match(','); S(); T_prime(); } /* else ε */ }`,
        },
      },
      {
        code: 'T10',
        type: 'LL(1) 三连问（必考模板）',
        prompt: 'G[A]: A→aAB|a, B→Bb|d → (1) 等价 LL(1) (2) 分析表 (3) 分析 aadl#',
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
        pitfall: '注意栈底 `#` 在左、栈顶在右，压产生式右部时要“倒序入栈”（如 `A\'→AB` 压入后栈变成 `#BA`）！',
      },
      {
        code: 'T20',
        type: 'SLR(1) 分析表',
        prompt: 'G[E]: E→E+T|T, T→F*T|F, F→(E)|a 能否构造 LR(0)？',
        answer:
          '不能构造 LR(0)！因为状态 1（`E\'→E·` 与 `E→E·+T`）和状态 3（`T→F·` 与 `T→F·*T`）同时存在移进-归约冲突。引入 FOLLOW 集后可构造 SLR(1) 分析表。',
      },
      {
        code: 'T22',
        type: '高频简答',
        prompt: 'LR(0)、SLR(1)、LR(1)、LALR(1) 共同特征与本质区别',
        answer:
          '共同特征：都是自底向上移进-归约、维护状态栈+符号栈、基于项目集+GOTO 构造 ACTION/GOTO 表、识别活前缀做规范归约。\n包含关系：LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ LR(1)。',
        table: {
          headers: ['方法', '项目格式', '归约依据', '冲突 / 状态数特点'],
          rows: [
            ['LR(0)', '无展望符', '无条件归约', '最弱；有移进-归约就炸'],
            ['SLR(1)', '无展望符', '看 FOLLOW(A)（全局粗粒度）', '状态数同 LR(0)，可能误判冲突'],
            ['LALR(1)', '合并同心 LR(1) 集', '合并后的展望符', '状态数同 LR(0)，不会新增移进-归约冲突，但可能新增归约-归约冲突'],
            ['LR(1)', '核心项目 + 专属展望符', '精确展望符匹配', '最强；但状态数最庞大'],
          ],
        },
      },
      {
        code: 'T36 & T39',
        type: '对比 + 推导',
        prompt: '自上而下 vs 自下而上（T36）+ 文法 S→(L)|a, L→L,S|S 推导 (a,a)（T39）',
        answer:
          'T36：自上而下从 S 出发做最左推导（根→叶，典型 LL(1)）；自下而上从输入串出发找句柄做规范归约（叶→根，典型 LR）。\nT39：A=① a（只有终结符的才是句子，(L) 是句型）；最左推导 B=③ `S⇒(L)⇒(L,S)⇒(S,S)⇒(a,S)⇒(a,a)`；最右推导 C=① `S⇒(L)⇒(L,S)⇒(L,a)⇒(S,a)⇒(a,a)`。',
      },
      {
        code: 'T44 & T45',
        type: '判断 (8) + 填空 (2)',
        prompt: '语法分析核心结论速查',
        answer:
          'T44 判断：(1)× (2)√ (3)× (4)√ (5)√ (6)√ (7)× (8)×\n• (7) 错：LL(1) 一定是 LR(1)，反之不成立！\n• (8) 错：LR(1) 的 `1` 是归约时的向前看展望符（lookahead），看 `First(α)` 是 LL(1)。\nT45(1)：④递归子程序、③算符优先、③最左推导、④最右推导、②左递归。\nT45(2)：④移进-归约、④句柄、③最左素短语、③LR(1)最强、②LR(0)最弱。',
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
        prompt: '符号表组织、作用域、数据结构、地址分配、错误局部化',
        answer: '(1)B · (2)B · (3)D · (4)D · (5)C',
        explain:
          '(1) 不存在“按标识符名字”组织方式（名字是存储内容）；(2) 分程序结构靠静态层次区分作用域；(3) 有序符号表常用二叉搜索树；(4) 目标代码生成用符号表做地址分配；(5) 错误局部化=跳过出错语法单位继续分析发现更多错误。',
      },
      {
        code: 'T2 & T6 & T7',
        type: '简答题',
        prompt: '为何建符号表（T2）· 静态语义检查 4 项（T6）· 动态语义错误（T7）',
        answer:
          'T2：存放名字/类型/作用域/地址，支撑语义检查、目标代码存储分配、区分同名标识符。\nT6 静态语义检查 4 类：① 类型检查（实数赋整型）；② 标识符检查（未声明/重定义）；③ 控制流检查（非 void 函数缺 return）；④ 一致性检查（实参形参个数不符）。\nT7：死循环、除数为 0 属于动态语义错误，只能在运行阶段发现（编译期未知变量运行值）。',
      },
      {
        code: 'T8',
        type: '作用域与报错分析',
        prompt: '给定含嵌套 while / do-while / if 的 C 代码段，写作用域与发现的错误',
        answer:
          '静态层级：0 层（全局 `int x`, `char y`, `main`, `func1`）→ 1 层（`main` 内 `int a`；`func1` 形参 `int a, b`）→ 2 层（`while` 内 `char x` 屏蔽全局 `x`；`do-while` 内 `char x, int *y` 屏蔽全局）→ 3 层（最内 `if` 内 `int z`）。\n错误：① `func1 = a * y` 给函数名非法赋值；② `func1` 内 `if(x > y)` 字符与指针类型不兼容；③ `y = y - 1` 未初始化指针直接运算；④ `var1` 未声明引用；⑤ `main()` 缺返回值类型。',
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
        prompt: '中间代码优缺点、后缀式转换、语法制导翻译输出',
        answer: '(1)C (2)B (3)A (4)B (5)D (6)B (7)C (8)C (9)C (10)B',
        explain:
          '(5) `a-(-b)*c` → `ab@c*-`（`@` 为单目负号）；(10) 自底向上归约 `b(((aa)a)a)b`，按触发顺序打印 `34242421`。',
      },
      {
        code: 'T10',
        type: '四元式翻译（while + if）',
        prompt: '折纸到珠峰高度（8848000 mm）程序段翻译为四元式',
        answer: '对折 24 次（0.5×2²⁴ = 8,388,608 < 8,848,000，25 次超过；官方答案近似写 24）。',
        codeBlock: {
          caption: '官方四元式序列（100–116）',
          code: `100  (:=, 0,   _,       n)     // n = 0
101  (:=, 1,   _,       a)     // a = 1
102  (:=, 0.5, _,       h)     // h = 0.5
103  (jtrue, a, _,    105)     // while(a) 为真进循环体
104  (j,     _, _,    116)     // 为假跳出口
105  (+,  n,   1,      t1)     // n++
106  (:=, t1,  _,       n)
107  (*,  h,   2,      t2)     // h = h * 2
108  (:=, t2,  _,       h)
109  (j>=, h, 8848000, 111)    // if(h >= 8848000)
110  (j,   _, _,      103)     // 不满足回到 while 条件
111  (:=, 0,  _,       a)      // a = 0
112  (j,   _, _,      103)     // 回到 while 条件
116  // 程序出口`,
        },
      },
      {
        code: 'T11',
        type: '四元式翻译（for 循环）',
        prompt: '求自然底数 e 的 for 循环翻译为四元式',
        answer: '循环体 106–112，每轮先算 `n=n*i`、`e=e+1/n`、`i++`，末尾无条件 `j 103` 回跳判断。',
        codeBlock: {
          caption: '官方四元式序列（100–116）',
          code: `100  (:=, 1,  _, e)
101  (:=, 1,  _, n)
102  (:=, 1,  _, i)
103  (/,  1,  n, t1)
104  (j>=, t1, 0.000001, 106)  // 条件成立进循环体
105  (j,  _,  _, 116)          // 条件不成立退出
106  (*,  n,  i, t2)           // n = n * i
107  (:=, t2, _, n)
108  (/,  1,  n, t3)           // 1 / n
109  (+,  e,  t3, t4)          // e = e + 1/n
110  (:=, t4, _, e)
111  (+,  i,  1, t5)           // i++
112  (:=, t5, _, i)
113  (j,  _,  _, 103)          // 回跳条件判断
116  // 程序出口`,
        },
      },
      {
        code: 'T14, T15, T18',
        type: '术语 + 简答 + 逆波兰复原',
        prompt: '属性文法术语（T14）· 中间代码形式（T15）· 复原 `ab+cde3-/+8*+`（T18）',
        answer:
          'T14：综合属性=由右部计算（自下而上）；继承属性=由左部或左侧兄弟计算（自上而下）；翻译模式=把语义动作嵌入产生式右部规定执行时机。\nT15 常见 5 种：逆波兰式、抽象语法树(AST)、三元式、间接三元式、四元式。\nT18 复原步骤：`ab+`=(a+b)，`e3-`=(e-3)，`d(e-3)/`=d/(e-3)，`c...+`=c+d/(e-3)，`...8*`=(c+d/(e-3))*8，最后 `+` → `(a + b) + (c + d / (e - 3)) * 8`。',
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
        prompt: '分配策略分类、DISPLAY 表作用、连接数据、堆/栈原则、活动生存期',
        answer: '(1)C (2)B (3)A (4)D (5)B (6)B (7)C (8)A',
        explain:
          '(1) 顶层是静态 vs 动态（动态下再分栈/堆）；(3) 连接数据含返回地址、老 SP、全局 DISPLAY 地址，不含 DISPLAY 表本身；(6) 无 DISPLAY 表=不允许嵌套定义过程（但允许递归！）；(7) P1 调 P2 生存期重叠且嵌套。',
      },
      {
        code: 'T7 & T8 & T11',
        type: '三大必背简答',
        prompt: '三种分配策略（T7）· 四种参数传递（T8）· 源程序如何联系运行时分配（T11）',
        answer:
          'T7 策略：静态分配（全局/静态变量，编译期定死、不支持递归）；栈式动态（局部变量/形参/递归，LIFO 自动回收）；堆式动态（链表/树等，按需任意顺序申请释放）。\nT8 传参：① 传值（副本，C 默认）；② 传地址（共享单元）；③ 传名（文本替换、每次访问重新求值）；④ 传结果（入口拷入、返回拷回）。\nT11：编译器算好相对偏移，在目标代码里插入分配/释放/寻址指令；运行时执行这些指令完成动态管理。',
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
        prompt: '优化目标、基本块入口、循环定义、必经结点性质、代码外提条件',
        answer: '(1)D (2)C (3)A (4)C (5)B (6)D (7)D (8)B (9)D (10)C',
        explain:
          '(4) 无条件转移的下一条不是入口（顺流不到）；(7) 必经结点满足自反/传递/反对称，不对称；(8) 回边 a→b 的循环={b,a}+能到 a 且不经 b 的结点；(10) 外提运算的 B/C 不必是常量，只要定值在循环外即可。',
      },
      {
        code: 'T2 & T11',
        type: '简答 + 填空',
        prompt: '局部/循环/全局优化（T2）· 优化范围与循环三措施（T11）',
        answer:
          'T2：局部=基本块内；循环=针对循环；全局=跨基本块/整个过程。主要在中间代码阶段完成。\nT11 填空：局部、全局、全局；循环优化三项措施 = 代码外提、强度削弱、删除归纳变量。',
      },
      {
        code: 'T3',
        type: '基本块划分 + CFG（样题 Q6 同源）',
        prompt: '把 read(A,B)…goto L1 划分为 B1–B5 并画流图',
        answer:
          'B1（首句→if C<D goto L1）→ B2（E=A*A→halt）；B1→B3（L1→if E>100 goto L2）；B3→B4（halt）；B3→B5（L2: F=F-1; goto L1）；回边 B5 → B3 构成循环 {B3, B5}！',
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
        prompt: '代码生成器最重要指标、目标代码 3 种形式、设计考虑因素',
        answer: '(1)A · (2)D · (3)D',
        explain: '正确性永远排第一！目标代码可以是绝对机器码、汇编语言、或可重定位目标模块。',
      },
      {
        code: 'T2',
        type: '汇编代码生成（样题 Q7 同源）',
        prompt: 'T=A-B; S=C+D; W=E-F; U=W/T; V=U*S（V 出口活跃，可用 AX/BX）',
        answer: 'DIV 前必须 `XOR DX, DX` 清零高 16 位；`S` 溢出到内存暂存。',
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
XOR  DX, DX      ; 无符号除法 DIV 前清零 DX! (有符号 IDIV 用 CWD)
DIV  BX          ; AX = W / T = U
MUL  S           ; AX = U * S
MOV  V, AX       ; V 出口活跃，写回内存`,
        },
      },
      {
        code: 'T6 & T7',
        type: '简答题',
        prompt: '代码生成阶段 7 个主要问题（T6）· 引用/活跃信息作用与实现（T7）',
        answer:
          'T6：① 选目标指令；② 寄存器分配与溢出；③ 指令顺序安排；④ 运行时地址分配；⑤ 适配硬件特征（寻址/乘除/耗时）；⑥ 目标级局部优化；⑦ 正确处理控制流跳转。\nT7：引用信息记定值前被引用；活跃信息记该点之后是否还会被使用（用于删无用赋值、寄存器分配）。实现：反向数据流分析——先求各块 `use`/`def`，再迭代 `in`/`out` 方程直到收敛。',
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
    bigPicture: '完整走通词法分析 3 条实现路线：手写状态转换图代码 → 把课本 NFA/DFA 算法写成程序 → 用 Flex 描述正则规则自动生成词法分析器。',
    realFiles: [
      'lexical_analyzer_id.c / .l',
      'lexical_analyzer_int.c / .l (种别码 400)',
      'lexical_analyzer_real.c / .l (种别码 800)',
      'lexical_analyzer_char.c / .l (种别码 500)',
      'lexical_analyzer_string.c / .l',
      'algorithm2-2.c ~ algorithm2-5.c',
    ],
    steps: [
      {
        title: 'Part 1：手写状态机识别 Token（种别码 400 / 500 / 700 / 800）',
        what: '按状态转换图写 switch/while 循环逐字符推进；遇到带 `*` 的终态表示多读了 1 个分隔符，需要“回退（ungetc / 指针减 1）”。',
        examLink: '直接对应第 2 章 T1(9)“含回路的状态结点 → 循环语句”和二元组 `(种别码, 属性值)`。',
        keyPoints: [
          '标识符（700）：首字符字母，后续字母/数字；注意不能和关键字撞车',
          '整数（400）：覆盖十进制 / 八进制(0) / 十六进制(0x)',
          '实数（800）：无小数点且无 E/e 时降级为整数（400）',
          '字符/字符串（500）：注意处理 `\\n`、`\\t`、`\\\\`、`\\\'` 等转义序列',
        ],
      },
      {
        title: 'Part 2：算法 2.2–2.5 自动化实现',
        what: '用邻接表存 NFA 边，栈实现 `epsilon_closure`，队列 BFS 扩展 DFA 状态集合，实现子集法 NFA→DFA 与最小化。',
        examLink: '把第 2 章作业 T11 的手算子集法变成可跑的 C 程序，数组/位集合清晰对应每行表项。',
        codeBlock: {
          caption: '源自真实课件 `algorithm2-2.c` 数据结构骨架',
          code: `#define MAX_STATE_CNT 20
#define MAX_SUBSET_CNT 50
int nfa_trans[MAX_STATE_CNT][MAX_SYMBOL_CNT][MAX_STATE_CNT];
void epsilon_closure(int *src_set, int *res_set) {
    memset(res_set, 0, sizeof(int) * MAX_STATE_CNT);
    int stack[MAX_STATE_CNT], top = -1;
    // 把 src_set 入栈，沿着 ε 边做 DFS 闭包扩展...
}`,
        },
        keyPoints: ['学会用 `0/1` 位向量表示状态集合，判断两个集合是否相等只需循环比对'],
      },
      {
        title: 'Part 3：Flex（.l 文件）三段式自动生成',
        what: '用 `%%` 分隔定义段 / 规则段 / 用户 C 代码段；Flex 内部自动执行 RE→NFA→DFA→最小化，生成 `lex.yy.c` 里的 `yylex()`。',
        examLink: '理解“词法分析器生成器”工业原理：你只写正则规则，它帮你造表。',
        codeBlock: {
          caption: '源自真实课件 `sample/lexical_analyzer_id.l`',
          code: `%{
#include <stdio.h>
#include <ctype.h>
int is_valid_id(char *s) { /* 首字母 + 字母数字校验 */ }
%}
line [^\\n]+(\\n)?
%%
{line} {
    if (is_valid_id(yytext)) printf("700    %s\\n", yytext);
    else                     printf("non-id %s\\n", yytext);
}
%%
int yywrap() { return 1; }`,
        },
        keyPoints: ['`yytext` 保存当前匹配到的词素字符串，`yyin` 指定输入文件指针'],
      },
    ],
    pitfall: '写 Flex 文件时规则末尾一定要把 Windows 的 `\\r\\n` 处理干净，否则换行符会混进 `yytext` 导致合法标识符被误判！',
  },
  {
    id: 'lab2',
    num: 2,
    title: '实验二 · 自顶向下语法分析（递归下降 + LL(1) 预测分析）',
    deadline: '2026-12-02 23:59',
    envAndTools: 'C (gcc) + Python 3',
    bigPicture: '把第 3 章前半段最硬核的算法全落地：算 First/Follow → 判 LL(1) → 构造预测表 → 写递归下降 & 表驱动预测分析程序，并扩展到 Sample 语言的常量/变量/函数声明与赋值语句。',
    realFiles: [
      'arithmetic_rec_descent.c',
      'arithmetic_predictive.c',
      'algorithm3-1.py (First) / algorithm3-2.py (Follow)',
      'algorithm3-2a.py (判 LL(1)) / algorithm3-4.py (预测表)',
      'Const/Var/Func_DCL_Parsing_*.py',
    ],
    steps: [
      {
        title: '核心模板：把消左递归文法翻译成 C 递归函数',
        what: '每个非终结符写 1 个函数：`E→TE\'` 就是 `E() { T(); E_prime(); }`；`E\'→+TE\'|ε` 就是 `if (tok==\'+\') { match(\'+\'); T(); E_prime(); }`。',
        examLink: '直接对应第 3 章作业 T9（手写无回溯递归子程序）！',
        codeBlock: {
          caption: '源自真实课件 `arithmetic_rec_descent.c`',
          code: `void match(char a) { if (token == a) nextToken(); else error(); }
void E()       { T(); E_prime(); }
void E_prime() { if (token == '+') { match('+'); T(); E_prime(); } }
void T()       { F(); T_prime(); }
void T_prime() { if (token == '*') { match('*'); F(); T_prime(); } }
void F() {
    if (token == '(') { match('('); E(); match(')'); }
    else if (isdigit(token)) match(token);
    else error();
}`,
        },
        keyPoints: ['ε 产生式就是 `if` 不成立时啥也不干直接 `return`', '维护 `line` / `col` 让报错定位精准到行列'],
      },
      {
        title: '表驱动 LL(1)：First / Follow 集合迭代求不动点',
        what: '用 `while changed:` 反复扫描所有产生式，不断往 `FIRST[X]`、`FOLLOW[A]` 集合里 `update` 新终结符，直到一轮下来集合不再变化。',
        examLink: '记住 `FOLLOW` 的 3 条规则：初态放 `#`、`A→αBβ` 加 `FIRST(β)-{ε}`、能推空则加 `FOLLOW(A)`。',
        keyPoints: ['挑战任务把同样的框架套用到 `const`/`var`/`func` 声明语句，体会工业语言前端写法'],
      },
    ],
    pitfall: '写预测分析栈程序时，如果产生式右部是 `E\' → +TE\'`，入栈顺序必须反过来（先压 `E\'`、再压 `T`、最后压 `+`），确保栈顶永远是 `+`！',
  },
  {
    id: 'lab3',
    num: 3,
    title: '实验三 · 自底向上语法分析（LR 四族 + 算符优先 + Bison/Yacc）',
    deadline: '2026-12-16 23:59',
    envAndTools: 'C (gcc) + Python 3 + win_flex_bison (bison/yacc)',
    bigPicture: '完整对比自底向上两大家族：LR(0)/SLR(1)/LR(1)/LALR(1) 自动机与分析表 + 算符优先关系表/优先函数 + 工业级生成器 Bison/Yacc（`arithmetic_plus_plus.y`）。',
    realFiles: [
      'g[3.6]_Parsing_lr0.c ~ g[3.10]_Parsing_slr1_ambiguous.c',
      'algorithm3-5a~3-15.py',
      'g[3.2]_Parsing_opg.c / opg_func.c',
      'arithmetic_plus_plus.y',
      'if / for / do_while / boolean_Expression_Parsing.py',
    ],
    steps: [
      {
        title: 'Part 1 & 2：LR(0) → SLR(1) → LR(1) → LALR(1) 演进代码',
        what: '用“状态栈 + 符号栈”双栈查 `ACTION[state, a]` 和 `GOTO[state, A]`；移进 `Sk` 压栈、归约 `rj` 按产生式右部长度弹栈再查 `GOTO`。',
        examLink: '直接对应第 3 章作业 T20、T22、T44，写完代码绝对不会再搞混“归约要弹几个符号”。',
        keyPoints: ['遇到二义文法时，用 `%left` / `%right` / 优先级表人工消除移进-归约冲突'],
      },
      {
        title: 'Part 3：Bison / Yacc（`.y`）解决二义性与错误恢复',
        what: '用声明 `%left PLUS MINUS`、`%left MUL DIV`、`%nonassoc UMINUS` 直接告诉 Yacc 优先级与结合性；用 `error NEWLINE { yyerrok; yyclearin; }` 实现错误局部化继续分析！',
        examLink: '完美串联第 4 章 T1(5)“错误局部化”和第 3 章“二义文法”。',
        codeBlock: {
          caption: '源自真实课件 `arithmetic_plus_plus.y`',
          code: `%token PLUS MINUS MUL DIV LPAREN RPAREN ID NEWLINE
%left PLUS MINUS
%left MUL DIV
%nonassoc UMINUS
%%
line : E NEWLINE     { printf("Syntax OK\\n"); }
     | error NEWLINE { printf("Syntax Error\\n"); yyerrok; yyclearin; }
     ;
U    : MINUS T %prec UMINUS | T ;`,
        },
        keyPoints: ['`%prec UMINUS` 专门用来把单目负号的优先级抬高到高于普通加减'],
      },
    ],
    pitfall: '写 LR 归约时如果忘了 `pop` 对应长度的状态栈（只弹了符号栈没弹状态栈），两栈立刻错位崩溃！',
  },
  {
    id: 'lab4',
    num: 4,
    title: '实验四 · 语义分析 + 优化 + 目标代码 + 完整 Sample 编译器',
    deadline: '2026-12-30 23:59',
    envAndTools: 'C (gcc) + Python 3 + DOSBox / uasm64 (汇编验证)',
    bigPicture: '终极大合体！把实验二/三的纯语法骨架加上语义动作与符号表，并依次实现第 7 章基本块/DAG/循环分析（算法 7.1–7.3b）和第 8 章活跃分析/寄存器分配/目标代码生成（算法 8.1–8.5），最后串联成完整的 Sample 语言编译器。',
    realFiles: [
      'arithmetic_rec_descent_semantics.c',
      'const/var/func/if_else/for/do_while_semantics.py',
      'algorithm7-1.py ~ algorithm7-3b.py',
      'algorithm8-1.py ~ algorithm8-5.py',
      'sample_syntax.py → sample_semantics.py → sample_object.py',
    ],
    steps: [
      {
        title: 'Part 1：给实验二递归下降加 5 行代码 = 继承属性语义计算！',
        what: '对照实验二 `void E_prime()`，实验四改成 `double E_prime(double inherit)`——把左操作数结果顺着参数传下去，遇到 `+ t` 就递归调用 `E_prime(inherit + t)`！',
        examLink: '一眼看透第 5 章作业 T14“继承属性 vs 综合属性”在真实代码里长啥样。',
        codeBlock: {
          caption: '源自真实课件 `arithmetic_rec_descent_semantics.c`',
          code: `double E() { double t = T(); return E_prime(t); }
double E_prime(double inherit) {
    if (*p == '+') {
        match('+');
        double t = T();
        return E_prime(inherit + t);  // 左结合累积传递！
    }
    return inherit;
}`,
        },
        keyPoints: ['声明语句（const/var）侧重填符号表 + 拦截重复定义/类型错误', '控制流（if/for/do-while）侧重生成四元式与跳转地址回填（Backpatching）'],
      },
      {
        title: 'Part 2 & 3：算法 7.1–7.3b（优化）与算法 8.1–8.5（代码生成）',
        what: '`algorithm7-1.py` 按 3 条入口规则切基本块；`7-2` 构造 DAG 做公共子表达式消除/常量折叠；`7-3` 求必经结点/回边/循环。`algorithm8-1.py` 反向扫描求引用/活跃信息；`8-2~8-4` 决定寄存器分配与是否生成 `MOV` 存数溢出指令。',
        examLink: '完美对应样题 Q6（基本块 + 回边）与样题 Q7 / 作业 8 T2（寄存器分配 + 80x86 汇编生成）！',
        keyPoints: ['最后把 `sample_syntax.py` → `sample_semantics.py` → `sample_object.py` 串起来，就是一台麻雀虽小五脏俱全的真实编译器'],
      },
    ],
    pitfall: '实现 `if-else`、`while`、`for` 四元式生成时，最容易写错的是跳转标号（行号）——一定先记下占位四元式下标，等确定目标语句地址后再回填！',
  },
];
