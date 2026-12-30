import type { ChapterId } from './chapters';

export interface QuizQuestion {
  id: string;
  chapterId: ChapterId;
  type: 'choice' | 'judge';
  question: string;
  options: string[];
  answer: number;
  explain: string;
  source: string;
}

export const QUIZZES: QuizQuestion[] = [
  // Ch01
  { id: 'q1-1', chapterId: 'ch01', type: 'choice', question: '下列叙述中正确的是（  ）。', options: ['编译程序将高级语言翻译成等价的机器语言程序', '现在计算机硬件已不使用机器语言', '汇编语言是计算机唯一能直接识别的语言', '高级语言无法独立于具体机器'], answer: 0, explain: '机器语言才是硬件唯一直接识别的语言；汇编需汇编器；高级语言可移植独立于机器。', source: '作业 1 T1(1)' },
  { id: 'q1-2', chapterId: 'ch01', type: 'choice', question: '将编译程序分成若干个“遍（Pass）”主要是为了（  ）。', options: ['提高编译速度', '利用有限的机器内存（并使结构更清晰）', '消除语法错误', '减少目标代码长度'], answer: 1, explain: '分多遍通常需要多次读写中间文件，反而降低编译速度，但能利用有限内存且结构清晰（教材口径：选 C 对应利用有限内存并提高执行效率/结构清晰）。', source: '作业 1 T1(2)' },
  { id: 'q1-3', chapterId: 'ch01', type: 'choice', question: '编译程序绝大多数时间花在（  ）上。', options: ['出错处理', '词法分析', '目标代码生成', '表格管理（符号表）'], answer: 3, explain: '编译各阶段都需要频繁查询、插入和更新符号表，因此绝大多数时间消耗在表格管理上。', source: '作业 1 T1(4)' },
  { id: 'q1-4', chapterId: 'ch01', type: 'judge', question: '判断：解释程序对源程序边翻译边执行，不生成完整的目标程序。', options: ['正确（√）', '错误（×）'], answer: 0, explain: '正确！这是解释程序与编译程序最核心的区别。', source: '作业 1 T4' },

  // Ch02
  { id: 'q2-1', chapterId: 'ch02', type: 'choice', question: '词法分析器的输入和输出分别是（  ）。', options: ['单词流 → 语法树', '源程序字符流 → 单词符号流（Token）', '源程序 → 四元式', 'Token → 机器指令'], answer: 1, explain: '词法分析器读入字符流，输出 (种别码, 属性值) 单词符号流。', source: '作业 2 T1(2)(3)' },
  { id: 'q2-2', chapterId: 'ch02', type: 'choice', question: '与正规式 (a|b)*(a|b) 等价的正规式是（  ）。', options: ['(a|b)*', '(a|b)+', 'ab*', 'a*b*'], answer: 1, explain: '(a|b)*(a|b) 表示长度 ≥ 1 的由 a、b 组成的任意串，即正闭包 (a|b)+。', source: '作业 2 T1(8)' },
  { id: 'q2-3', chapterId: 'ch02', type: 'choice', question: '对于任一给定的 NFA M，（  ）一个等价的 DFA M\'，使 L(M) = L(M\')。', options: ['一定不存在', '一定存在', '仅当无 ε 边时存在', '仅当状态数 < 10 时存在'], answer: 1, explain: '通过子集构造法（确定化），任意 NFA 都可以 100% 转化为等价的 DFA。', source: '作业 2 T1(5)' },
  { id: 'q2-4', chapterId: 'ch02', type: 'choice', question: '长度为 4 的字符串 abcd 共有（  ）个前缀（含空串和自身）。', options: ['3', '4', '5', '6'], answer: 2, explain: 'n+1 = 5 个：ε、a、ab、abc、abcd。', source: '作业 2 T17' },
  { id: 'q2-5', chapterId: 'ch02', type: 'judge', question: '判断：DFA、NFA 与正规式三者的描述能力完全等价，但都无法描述嵌套括号 aⁿbⁿ。', options: ['正确（√）', '错误（×）'], answer: 0, explain: '正确！正则语言只能用有穷状态记忆，无法计任意深度嵌套，需交给 CFG。', source: '作业 2 T13' },

  // Ch03
  { id: 'q3-1', chapterId: 'ch03', type: 'choice', question: '文法 G[S]: S → xSx | y 所识别的语言是（  ）。', options: ['{xⁿyxⁿ | n ≥ 0}', '{xⁿyⁿ | n ≥ 0}', '{xyx}', '任意回文串'], answer: 0, explain: '每推导一次 S→xSx 就在左右各对称加一个 x，最后由 S→y 收尾，n≥0。', source: '作业 3 T1(5)' },
  { id: 'q3-2', chapterId: 'ch03', type: 'choice', question: '规范归约是指（  ）。', options: ['最左推导的逆过程', '最右推导的逆过程', '任意推导过程', '自上而下展开'], answer: 1, explain: '规范推导=最右推导，规范归约=最右推导的逆过程（每次归约句柄）。', source: '作业 3 T1(13)' },
  { id: 'q3-3', chapterId: 'ch03', type: 'choice', question: '若项目集 Iₖ 含有 A → α·，仅当输入符号 a ∈ FOLLOW(A) 时才归约为 A 的一定是（  ）。', options: ['LR(0) 分析法', 'SLR(1) 分析法', 'LL(1) 分析法', '算符优先'], answer: 1, explain: 'SLR(1) 的核心正是借助 FOLLOW(A) 集合决定是否执行归约动作。', source: '作业 3 T1(37)' },
  { id: 'q3-4', chapterId: 'ch03', type: 'choice', question: '下列关于文法分析能力的包含关系正确的是（  ）。', options: ['LR(1) ⊂ SLR(1) ⊂ LR(0)', 'LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ LR(1)', 'SLR(1) ⊂ LR(0) ⊂ LALR(1)', 'LALR(1) ⊂ SLR(1)'], answer: 1, explain: 'LR(0) 最弱，SLR(1) 次之，LALR(1) 实用性强，LR(1) 最强。', source: '作业 3 T22' },
  { id: 'q3-5', chapterId: 'ch03', type: 'judge', question: '判断：一个含有左递归的文法有可能是 LL(1) 文法。', options: ['正确（√）', '错误（×）'], answer: 1, explain: '错误！LL(1) 文法必须先消除一切左递归。', source: '作业 3 T44' },
  { id: 'q3-6', chapterId: 'ch03', type: 'judge', question: '判断：二义性文法绝不可能是 LR(1) 文法，也绝不可能是 LL(1) 文法。', options: ['正确（√）', '错误（×）'], answer: 0, explain: '正确！二义性必然导致分析表中出现多重入口冲突。', source: '作业 3 T44' },

  // Ch04
  { id: 'q4-1', chapterId: 'ch04', type: 'choice', question: '“break 语句出现在循环体外”属于（  ）错误。', options: ['词法错误', '语法错误', '静态语义（控制流）错误', '运行时错误'], answer: 2, explain: '编译期可查出的控制流检查属于静态语义检查。', source: '作业 4 T6' },
  { id: 'q4-2', chapterId: 'ch04', type: 'choice', question: '程序运行时的“死循环”和“除以变量 0”，一般是在（  ）阶段暴露的。', options: ['词法分析', '语法分析', '语义分析', '程序运行阶段（动态）'], answer: 3, explain: '循环是否终止和运行时变量值是否为 0 一般在运行阶段才能发现。', source: '作业 4 T7' },
  { id: 'q4-3', chapterId: 'ch04', type: 'judge', question: '判断：哈希表（杂凑表）是编译程序构造符号表时查找效率最高的常用组织方式之一。', options: ['正确（√）', '错误（×）'], answer: 0, explain: '正确！哈希表平均查找时间复杂度 O(1)。', source: '作业 4 T1' },

  // Ch05
  { id: 'q5-1', chapterId: 'ch05', type: 'choice', question: '中间代码生成阶段的主要依据是（  ）。', options: ['词法规则', '属性文法 / 语义规则（语法制导翻译）', '寄存器数量', '链接脚本'], answer: 1, explain: '中间代码生成依据语义分析阶段的属性文法与语法制导翻译规则。', source: '作业 5 T1(8)' },
  { id: 'q5-2', chapterId: 'ch05', type: 'choice', question: '表达式 (¬A ∨ B) ∧ (C ∨ D) 的逆波兰式是（  ）。', options: ['A¬B∨CD∨∧', 'AB¬∨CD∧∨', '¬AB∨C∨D∧', 'ABCD¬∨∨∧'], answer: 0, explain: '先 ¬A→A¬，再 ∨B→A¬B∨，右括号 CD∨，最后 ∧。', source: '作业 5 T1(4)' },
  { id: 'q5-3', chapterId: 'ch05', type: 'judge', question: '判断：与三元式相比，四元式显式引入了临时变量，因此更方便进行代码优化重排。', options: ['正确（√）', '错误（×）'], answer: 0, explain: '正确！三元式挪动位置会影响行号引用，四元式则非常便于优化。', source: '作业 5 T15' },

  // Ch06
  { id: 'q6-1', chapterId: 'ch06', type: 'choice', question: '过程 P1 调用 P2 时，活动记录中的“连接数据”不包含（  ）。', options: ['返回地址', '控制链（动态链）', '访问链（静态链）', '主程序的全部全局变量'], answer: 3, explain: '全局变量放在静态数据区，不在每次调用的连接数据里。', source: '作业 6 T1(3)' },
  { id: 'q6-2', chapterId: 'ch06', type: 'choice', question: '如果活动记录中没有 DISPLAY 表，通常说明该语言（  ）。', options: ['不支持浮点数', '不支持过程/函数的嵌套定义', '不能使用栈', '只能静态分配'], answer: 1, explain: 'DISPLAY 表专门用来快速访问静态嵌套外层过程的非局部变量（C 语言即不支持嵌套定义）。', source: '作业 6 T1(6)' },
  { id: 'q6-3', chapterId: 'ch06', type: 'choice', question: 'C 语言默认采用的参数传递方式是（  ）。', options: ['传值', '传地址', '传名', '传结果'], answer: 0, explain: 'C 语言默认传值（修改形参副本不影响实参）。', source: '作业 6 T8' },

  // Ch07
  { id: 'q7-1', chapterId: 'ch07', type: 'choice', question: '下列哪一种语句（  ）不能作为一个基本块的入口？', options: ['程序的第一条语句', '能由 goto 转移到的语句', '紧跟在条件转移语句之后的下一条语句', '从未被跳转到的普通赋值语句'], answer: 3, explain: '基本块入口只有 3 条规则：首句、被跳到的句、紧跟转移句之后的句。', source: '作业 7 T1(4)' },
  { id: 'q7-2', chapterId: 'ch07', type: 'choice', question: '已知有向边 a → b 是一条回边，则由它组成的循环包含（  ）。', options: ['仅 {a, b}', '{b} 及不经过 b 可达 a 的所有结点', '流图全部结点', '入口结点到 b 的所有结点'], answer: 1, explain: '自然循环定义：{b} ∪ {不经过 b 能到达 a 的所有结点}。', source: '作业 7 T1(8)' },
  { id: 'q7-3', chapterId: 'ch07', type: 'judge', question: '判断：代码优化主要在中间代码阶段进行，优化范围从小到大分为局部、循环、全局优化。', options: ['正确（√）', '错误（×）'], answer: 0, explain: '正确！且优化必须遵守“语义等价”原则。', source: '作业 7 T2' },

  // Ch08
  { id: 'q8-1', chapterId: 'ch08', type: 'choice', question: '在 80x86 汇编中，执行 16 位无符号除法 DIV BX 之前，通常必须先执行（  ）把高 16 位清零。', options: ['MOV AX, 0', 'XOR DX, DX', 'SUB BX, BX', 'POP AX'], answer: 1, explain: 'DIV BX 计算 DX:AX / BX，不先清零 DX 会导致残留垃圾值使结果错误甚至除法溢出！', source: '样题 7' },
  { id: 'q8-2', chapterId: 'ch08', type: 'choice', question: '计算引用信息和活跃信息属于（  ）数据流分析。', options: ['正向（从入口到出口）', '反向（从出口/末尾往前）', '无向', '仅词法阶段'], answer: 1, explain: '活跃性问的是“将来还会不会用到”，必须从后往前（反向）扫描计算！', source: '作业 8 T7' },
  { id: 'q8-3', chapterId: 'ch08', type: 'judge', question: '判断：目标代码生成器的首要评价标准是运行速度最快，其次才是语义正确。', options: ['正确（√）', '错误（×）'], answer: 1, explain: '错误！首要标准永远是“产生的目标代码语义正确”！', source: '第 8 讲 §8.1' },
];
