/** 全课回顾的数据。只收录本学期讲次里实际出现过的内容。 */

export interface KnowledgeNode {
  id: string;
  title: string;
  note: string;
  code?: string;
  lessonId?: string;
  sceneId?: string;
  children?: KnowledgeNode[];
}

export interface KnowledgeLink {
  from: string;
  to: string;
  label: string;
}

export const PANORAMA: KnowledgeNode = {
  id: 'root',
  title: 'Python 程序设计',
  note: '围绕三件事：程序处理什么，怎样一步步运行，变大以后怎样组织。',
  children: [
    {
      id: 'data',
      title: '数据',
      note: '程序处理什么。',
      children: [
        {
          id: 'bind',
          title: '变量与对象',
          note: '变量是名字。赋值让名字指向对象。',
          code: 'score = 92',
          lessonId: 'lesson02',
          sceneId: 'scene-var-01',
        },
        {
          id: 'types',
          title: '数据类型',
          note: '对象有类型。类型决定能做哪些运算。int、float、bool 是数值和逻辑。',
          code: 'type(3)',
          lessonId: 'lesson02',
          sceneId: 'scene-num-01',
          children: [
            { id: 'int', title: 'int / float', note: '整数精确。浮点数是近似。/ 的结果是 float。', lessonId: 'lesson02', sceneId: 'scene-num-01' },
            { id: 'str', title: '字符串与 f-string', note: '字符串不能改其中一格。f-string 把值嵌进文本。', lessonId: 'lesson02', sceneId: 'scene-fs-basic' },
            { id: 'bool', title: 'bool', note: '比较和逻辑运算的结果是 True 或 False。', lessonId: 'lesson02', sceneId: 'scene-bc-01' },
          ],
        },
        {
          id: 'text',
          title: '字符串与序列',
          note: '字符串按位置取字符，也能切片。它不可变。列表和元组也是序列。',
          code: 'name[0:3]',
          lessonId: 'lesson02',
          sceneId: 'scene-str-02',
        },
        {
          id: 'group',
          title: '列表、字典与集合',
          note: '列表和元组按位置。字典按键。集合用来去重和判断有没有。',
          lessonId: 'lesson-dict',
          sceneId: 'set-ops-summary',
          children: [
            { id: 'list', title: 'list / tuple', note: '都有顺序和下标。列表能改项，元组不能改项。', lessonId: 'lesson06', sceneId: 'playlist-why-list' },
            { id: 'dict', title: 'dict', note: '按键取值。键唯一。它记住插入顺序，但不是序列。', lessonId: 'lesson-dict', sceneId: 'dict-why-drawer' },
            { id: 'set', title: 'set', note: '元素唯一。适合去重和判断有没有。', lessonId: 'lesson-dict', sceneId: 'set-why-need' },
          ],
        },
        {
          id: 'mut',
          title: '引用与可变性',
          note: '多个名字可以指向同一个对象。改对象和给名字重新赋值不是一回事。',
          code: 'b = a',
          lessonId: 'lesson09',
          sceneId: 'nx-alias',
          children: [
            { id: 'alias', title: '同一对象', note: 'b = a 之后，改对象的内容，两个名字都看得到。', lessonId: 'lesson09', sceneId: 'nx-alias' },
            { id: 'inner', title: '外层不可变', note: '元组不能换掉某一项。那一项如果是列表，列表里面仍可以改。', lessonId: 'lesson06', sceneId: 'tuple-limit-inner' },
          ],
        },
      ],
    },
    {
      id: 'compute',
      title: '计算',
      note: '程序怎样运行。',
      children: [
        {
          id: 'expr',
          title: '运算与表达式',
          note: '先括号，再乘除，再加减。/ 得到浮点数，// 整除，% 取余。',
          code: '7 / 2',
          lessonId: 'lesson02',
          sceneId: 'scene-num-02',
        },
        {
          id: 'io',
          title: '输入与输出',
          note: 'input() 得到的是字符串。拿去和数字运算，要先转换。print 负责显示。',
          code: 'name = input()',
          lessonId: 'lesson01',
          sceneId: 'scene-cl-43',
        },
        {
          id: 'cond',
          title: '条件判断',
          note: '条件就是得到 True 或 False 的表达式。and、or、not 把几个条件合起来。',
          lessonId: 'lesson03-2',
          sceneId: 'vend-cmp',
          children: [
            { id: 'cmp', title: '比较', note: '> 不含等于，>= 才含。', lessonId: 'lesson02', sceneId: 'scene-bc-01' },
          ],
        },
        {
          id: 'flow',
          title: '顺序、分支、循环',
          note: '顺序走完。分支选一条。循环重复。三种可以套在一起。',
          lessonId: 'lesson04',
          sceneId: 'scene-wrap-overview',
          children: [
            { id: 'if', title: 'if / elif / else', note: '多条路从上往下试，命中一条就停。', lessonId: 'lesson03-2', sceneId: 'vend-elif-intro' },
            { id: 'while', title: 'while', note: '条件为真就再做。循环里要让条件有机会变成假。', lessonId: 'lesson04', sceneId: 'scene-while-syntax' },
            { id: 'for', title: 'for', note: '次数清楚，或手里已经有一批数据。', lessonId: 'lesson04', sceneId: 'scene-for-flower' },
          ],
        },
        {
          id: 'walk',
          title: '遍历与问题求解',
          note: 'for 从可迭代对象依次取出元素。计数、累加、查找和筛选都建立在这个过程上。',
          code: 'for title in songs:',
          lessonId: 'lesson06',
          sceneId: 'playlist-walk-item',
        },
      ],
    },
    {
      id: 'build',
      title: '组织',
      note: '程序怎样构建。',
      children: [
        {
          id: 'fn',
          title: '函数',
          note: '把一段要反复做的步骤收起来。调用时才执行。',
          code: 'def add_song(songs, title):',
          lessonId: 'lesson08',
          sceneId: 'fn-def-shape',
          children: [
            { id: 'ret', title: '返回值', note: 'return 把对象交给调用处。没有 return，得到 None。', lessonId: 'lesson08', sceneId: 'fn-def-return' },
            { id: 'high', title: '函数也是对象', note: '函数可以传进另一个函数。只用一次的小函数可以写成 lambda。', lessonId: 'lesson08', sceneId: 'fn-fnarg-object' },
            { id: 'recur', title: '递归', note: '先写停下来的条件，再处理更小的一份。', lessonId: 'lesson08', sceneId: 'fn-recur-fact' },
          ],
        },
        {
          id: 'param',
          title: '参数与返回值',
          note: '位置参数在前，关键字在后。* 收成元组，** 收成字典。调用时的 * 和 ** 是拆开。',
          lessonId: 'lesson08',
          sceneId: 'fn-def-param',
          children: [
            { id: 'default', title: '默认与关键字', note: '默认值在定义时算一次。不要把列表当默认值。', lessonId: 'lesson08', sceneId: 'fn-ext-default' },
            { id: 'star', title: '打包与解包', note: '*args、**kwargs 收参数。调用处的星号把已有数据拆开。', lessonId: 'lesson08', sceneId: 'fn-var-why' },
          ],
        },
        {
          id: 'scope',
          title: '作用域',
          note: '函数里给一个名字赋值，这个名字在整个函数里都是局部的。',
          lessonId: 'lesson08',
          sceneId: 'fn-call-local',
        },
        {
          id: 'cls',
          title: '类与对象',
          note: '类定义一种新的对象。实例各自保存状态，方法通过 self 操作其中一只。',
          code: 'cat.speak()',
          lessonId: 'lesson09',
          sceneId: 'oop-define',
          children: [
            { id: 'defn', title: '类的定义', note: 'class 写出一种新的类型。定义本身不创建实例。', lessonId: 'lesson09', sceneId: 'oop-define' },
            { id: 'made', title: '对象的创建', note: '类名() 每执行一次，得到一个新实例。', lessonId: 'lesson09', sceneId: 'oop-define' },
            {
              id: 'attr',
              title: '属性',
              note: '实例属性属于这一只。类属性定义在类上，大家读到的是同一份。',
              lessonId: 'lesson09',
              sceneId: 'nx-classattr',
              children: [
                { id: 'iattr', title: '实例属性', note: 'self.name 写在这一个实例上。', lessonId: 'lesson09', sceneId: 'oop-init' },
                { id: 'cattr', title: '类属性', note: '通过类修改。实例没有同名属性时，才能读到类上的值。同名实例属性会把它挡住。', lessonId: 'lesson09', sceneId: 'nx-shadow' },
              ],
            },
            {
              id: 'method',
              title: '方法',
              note: '方法是写在类里、通过对象调用的函数。课堂上就称它为方法。',
              lessonId: 'lesson09',
              sceneId: 'sb-add',
              children: [
                { id: 'self', title: 'self', note: '实例调用会把实例自动传给第一个形参。self 是这个形参的名字，不是关键字。', lessonId: 'lesson09', sceneId: 'sb-add' },
                { id: 'init', title: '__init__', note: '__init__ 在实例创建之后写入属性，它不负责创建实例。', lessonId: 'lesson09', sceneId: 'oop-init' },
                { id: 'mcall', title: '方法调用', note: 'p.speak() 与 Pet.speak(p) 把同一个对象交给第一个形参。', lessonId: 'lesson09', sceneId: 'sb-call' },
              ],
            },
            {
              id: 'rel',
              title: '对象关系',
              note: '名字、列表和属性里放的都可以是对象引用。',
              lessonId: 'lesson09',
              sceneId: 'nx-alias',
              children: [
                { id: 'refobj', title: '对象引用', note: '赋值和传参增加的是指向，不是新对象。', lessonId: 'lesson09', sceneId: 'nx-box' },
                { id: 'compose', title: '对象组合', note: 'PetGame 用列表和 current 管理宠物。它不是宠物，也不继承 Pet。', lessonId: 'lesson09', sceneId: 'vp-manage' },
              ],
            },
            {
              id: 'idea',
              title: '面向对象思想',
              note: '先把数据和行为放在一起，再复用公共定义，并让同一次调用面对不同对象。',
              lessonId: 'lesson09',
              sceneId: 'nx-onecall',
              children: [
                { id: 'enc', title: '封装', note: '用方法维护对象状态。不展开复杂的访问限制。', lessonId: 'lesson09', sceneId: 'nx-encap' },
                { id: 'inh', title: '继承', note: '子类复用父类已经写好的定义。没有重写时，查找会走到父类。', lessonId: 'lesson09', sceneId: 'nx-inherit' },
                { id: 'over', title: '方法重写', note: '子类定义同名方法后，查找先命中子类。父类的方法还在。', lessonId: 'lesson09', sceneId: 'nx-override' },
                { id: 'poly', title: '多态', note: '同一句方法调用，不同对象产生不同的行为。', lessonId: 'lesson09', sceneId: 'vp-loop' },
              ],
            },
          ],
        },
        {
          id: 'mod',
          title: '模块、包与库',
          note: '模块是可以 import 的一份代码。包用文件夹组织模块。库是一批现成的模块和包：标准库随 Python 提供，第三方库要安装。',
          code: 'import math',
          lessonId: 'lesson09',
          sceneId: 'lib-three',
          children: [
            { id: 'pymod', title: '模块', note: 'pet.py 是自己写的模块。math 也是模块，文件在标准库里，不在项目文件夹里。', lessonId: 'lesson09', sceneId: 'lib-math' },
            { id: 'pypkg', title: '包', note: '文件夹加 __init__.py，用来收纳相关模块。', lessonId: 'lesson09', sceneId: 'mod-package' },
            { id: 'pylib', title: '库', note: '标准库随 Python 提供。NumPy、pandas、Requests 这类第三方库要安装后再 import。', lessonId: 'lesson09', sceneId: 'lib-third' },
          ],
        },
      ],
    },
  ],
};

export const LINKS: KnowledgeLink[] = [
  { from: 'bind', to: 'self', label: '名字指向对象。self 也是一次调用里的名字' },
  { from: 'param', to: 'self', label: '普通参数和 self，都是把对象交给形参' },
  { from: 'mut', to: 'alias', label: '列表能改，实例属性也能改，改的都是对象本身' },
  { from: 'walk', to: 'for', label: '已经有一批数据时，用 for 逐项取出' },
  { from: 'walk', to: 'idea', label: '循环变量依次绑到不同对象，同一次调用找到不同方法' },
  { from: 'fn', to: 'method', label: '普通函数收步骤。方法是通过对象调用的函数' },
  { from: 'method', to: 'self', label: '实例调用把对象交给 self' },
  { from: 'list', to: 'refobj', label: '列表里放的是对象引用' },
  { from: 'refobj', to: 'compose', label: 'PetGame 的 pets 和 current 也是引用，切换不复制对象' },
  { from: 'for', to: 'mcall', label: '循环变量依次绑到对象，再做同一次方法调用' },
  { from: 'mcall', to: 'poly', label: '同一句调用，按对象实际的类找到方法' },
  { from: 'fn', to: 'inh', label: '重复的步骤收成函数。多个类共用的定义收进父类' },
  { from: 'fn', to: 'cls', label: '函数和类是两种组织方式，不是谁包含谁' },
  { from: 'cls', to: 'mod', label: '类收数据和行为。模块和包收文件。库是现成提供的一批模块和包' },
  { from: 'scope', to: 'init', label: '形参是局部名字。self.name 才写进实例' },
  { from: 'types', to: 'cls', label: '内置类型也是类。class 用来定义新的类型' },
  { from: 'cond', to: 'if', label: '条件为真才走进分支' },
];

export interface TypeCard {
  id: string;
  name: string;
  group: string;
  mutable: '不可变' | '可变';
  order: string;
  access: string;
  duplicate: string;
  slice: string;
  member: string;
  use: string;
  code: string;
  note: string;
  lessonId: string;
  sceneId: string;
}

export const TYPES: TypeCard[] = [
  {
    id: 'int',
    name: 'int',
    group: '数值与逻辑',
    mutable: '不可变',
    order: '不是序列',
    access: '不按下标取一位',
    duplicate: '不讨论元素重复',
    slice: '不切片',
    member: '一般不用 in',
    use: '计数、编号、整除和取余。',
    code: 'n = 64\nprint(n // 20, n % 20)',
    note: '整数运算结果仍是精确的整数。',
    lessonId: 'lesson02',
    sceneId: 'scene-num-01',
  },
  {
    id: 'float',
    name: 'float',
    group: '数值与逻辑',
    mutable: '不可变',
    order: '不是序列',
    access: '不按下标',
    duplicate: '不讨论元素重复',
    slice: '不切片',
    member: '一般不用 in',
    use: '需要小数，或使用 / 的结果。',
    code: 'print(7 / 2)',
    note: '浮点数是近似值。不要用 == 判断两个复杂小数一定相等。',
    lessonId: 'lesson02',
    sceneId: 'scene-num-02',
  },
  {
    id: 'bool',
    name: 'bool',
    group: '数值与逻辑',
    mutable: '不可变',
    order: '不是序列',
    access: '不按下标',
    duplicate: '不讨论元素重复',
    slice: '不切片',
    member: '它自己就是判断结果',
    use: '记录是否成立，作为 if 和 while 的条件。',
    code: 'ok = score >= 60',
    note: 'True 和 False 是布尔对象。',
    lessonId: 'lesson02',
    sceneId: 'scene-bc-01',
  },
  {
    id: 'str',
    name: 'str',
    group: '序列',
    mutable: '不可变',
    order: '有顺序',
    access: '下标，从 0 开始',
    duplicate: '字符可以重复',
    slice: '支持，含左不含右',
    member: 'in 判断是否包含一段文本',
    use: '姓名、编号、需要保持原文的一段文字。',
    code: 'phone[0:3] + "****" + phone[-4:]',
    note: '不能给某一格赋值。要新的文字，就切片后再拼接。',
    lessonId: 'lesson02',
    sceneId: 'scene-str-02',
  },
  {
    id: 'list',
    name: 'list',
    group: '序列',
    mutable: '可变',
    order: '有顺序',
    access: '下标',
    duplicate: '元素可以重复',
    slice: '支持，得到新列表',
    member: 'in 判断有没有这个元素',
    use: '顺序会变、需要增删的一批数据。',
    code: 'songs.append("夜曲")',
    note: 'append、改某一项，动的是原来的列表。',
    lessonId: 'lesson06',
    sceneId: 'playlist-why-list',
  },
  {
    id: 'tuple',
    name: 'tuple',
    group: '序列',
    mutable: '不可变',
    order: '有顺序',
    access: '下标',
    duplicate: '元素可以重复',
    slice: '支持',
    member: 'in 判断有没有这个元素',
    use: '写定后不该换项的一组数据。只有一项时要加逗号。',
    code: 'one = ("晴天",)',
    note: '不能把某一项换成别的对象。那一项若是列表，列表里面的内容仍可以改。',
    lessonId: 'lesson06',
    sceneId: 'tuple-limit-inner',
  },
  {
    id: 'dict',
    name: 'dict',
    group: '映射',
    mutable: '可变',
    order: '记住插入顺序，但不是序列',
    access: '键，不是下标',
    duplicate: '键不能重复，值可以',
    slice: '不支持切片',
    member: 'in 判断有没有这个键',
    use: '按名字查找。统计次数时，键是项目，值是次数。',
    code: 'plays[title] = plays.get(title, 0) + 1',
    note: '保持插入顺序，并不使它变成序列。不能写 d[0] 表示第一项，除非键真的是 0。',
    lessonId: 'lesson-dict',
    sceneId: 'dict-why-drawer',
  },
  {
    id: 'set',
    name: 'set',
    group: '集合',
    mutable: '可变',
    order: '不按位置组织',
    access: '不按下标，也不按键',
    duplicate: '元素不能重复',
    slice: '不支持切片',
    member: 'in 判断有没有这个元素',
    use: '去重，以及只关心有没有。空集合写 set()，{} 是空字典。',
    code: 'heard = set(history)',
    note: '没有这个元素时，remove 报错，discard 不变。',
    lessonId: 'lesson-dict',
    sceneId: 'set-why-need',
  },
  {
    id: 'class',
    name: 'class',
    group: '自定义类型',
    mutable: '可变',
    order: '不是序列',
    access: '属性名，点号',
    duplicate: '不讨论元素重复',
    slice: '不支持切片',
    member: '不靠 in 遍历属性',
    use: '一组数据和对它的操作属于同一类对象时。',
    code: 'cat = Cat("橘子")\ncat.eat()',
    note: '实例属性可以改。这是对象的状态，不要把它理解成“类是一种列表”。',
    lessonId: 'lesson09',
    sceneId: 'oop-define',
  },
];

export const TYPE_DIMS: { id: keyof TypeCard; title: string; caveat?: string }[] = [
  { id: 'group', title: '组织方式' },
  { id: 'mutable', title: '可变与不可变', caveat: '元组不可变，只是不能替换它的项。项里面的列表仍然可变。' },
  { id: 'order', title: '顺序', caveat: '字典保持插入顺序，但查找靠键，它不是序列。' },
  { id: 'access', title: '怎样取出' },
  { id: 'duplicate', title: '能否重复' },
  { id: 'slice', title: '能否切片' },
  { id: 'member', title: 'in 在问什么' },
  { id: 'use', title: '什么时候用' },
];

export interface SolvePattern {
  id: string;
  title: string;
  syntax: string;
  code: string;
  note: string;
  lessonId: string;
  sceneId: string;
}

export const PATTERNS: SolvePattern[] = [
  { id: 'branch', title: '分类判断', syntax: 'if / elif / else', code: 'if balance >= price:\n    print("付款成功")\nelif stock == 0:\n    print("已售罄")', note: '几条路互斥，从上往下试，命中就停。', lessonId: 'lesson03-2', sceneId: 'vend-elif-intro' },
  { id: 'each', title: '逐个处理', syntax: 'for', code: 'for title in songs:\n    print(title)', note: '手里已经有一批数据，一项一项做。', lessonId: 'lesson06', sceneId: 'playlist-walk-item' },
  { id: 'state', title: '状态驱动', syntax: 'while', code: 'while saved < goal:\n    saved += monthly', note: '事先不知道次数，做到条件不成立为止。', lessonId: 'lesson04', sceneId: 'scene-while-syntax' },
  { id: 'count', title: '数量统计', syntax: '计数器', code: 'passed = 0\nfor n in scores:\n    if n >= 120:\n        passed += 1', note: '循环前把计数器准备好，循环里有条件地加。', lessonId: 'lesson04', sceneId: 'scene-for-filter' },
  { id: 'sum', title: '累计计算', syntax: '累加器', code: 'total = 0\nfor n in nums:\n    total += n', note: '循环前清零，循环里累加，循环后再使用。', lessonId: 'lesson04', sceneId: 'scene-for-sum' },
  { id: 'best', title: '最值查找', syntax: '比较并更新', code: 'best = scores[0]\nfor n in scores[1:]:\n    if n > best:\n        best = n', note: '先有一个候选，后面的更大再替换。', lessonId: 'lesson04', sceneId: 'scene-for-sum' },
  { id: 'search', title: '目标搜索', syntax: '条件与 break', code: 'for title in songs:\n    if title == target:\n        break', note: '找到就可以离开这层循环。', lessonId: 'lesson04', sceneId: 'scene-jump-use' },
  { id: 'filter', title: '数据筛选', syntax: '遍历加条件', code: 'if title not in songs:\n    print("不存在")', note: '走一遍，只留下满足条件的。', lessonId: 'lesson04', sceneId: 'scene-for-filter' },
  { id: 'nest', title: '多层重复', syntax: '循环嵌套', code: 'for room in rooms:\n    while status != -1:\n        status = next_device()', note: '外面一层管大单位，里面一层管其中的每一项。', lessonId: 'lesson04', sceneId: 'scene-nest-find' },
  { id: 'else', title: '正常结束', syntax: '循环 else', code: 'for title in songs:\n    if title == target:\n        break\nelse:\n    print("不存在")', note: '没有被 break 打断，才执行 else。', lessonId: 'lesson04', sceneId: 'scene-jump-for-else' },
];

export interface ObjectDemo {
  id: string;
  title: string;
  code: string;
  note: string;
  nodes: string[];
}

export const OBJECT_SPOKES: KnowledgeNode[] = [
  { id: 'id', title: '身份、类型、值', note: 'is 问是不是同一个对象。type 问类型。值是对象当前的内容。' },
  { id: 'name', title: '变量', note: '名字指向对象。名字不是对象本身。', lessonId: 'lesson02', sceneId: 'scene-var-01' },
  { id: 'assign', title: '赋值', note: '赋值建立或改变绑定，不复制对象。', lessonId: 'lesson09', sceneId: 'nx-alias' },
  { id: 'box', title: '容器', note: '列表、字典里放的是对象的引用。', lessonId: 'lesson09', sceneId: 'nx-box' },
  { id: 'change', title: '可变性', note: '可变对象可以原地改变。重新绑定名字，是让名字改指向。', lessonId: 'lesson09', sceneId: 'nx-rebind' },
  { id: 'call', title: '函数', note: '参数绑定传入的对象。return 把对象交给调用处。', lessonId: 'lesson08', sceneId: 'fn-def-param' },
  { id: 'kind', title: '类', note: '类定义新的对象类型。类名() 创建实例。', lessonId: 'lesson09', sceneId: 'oop-define' },
  { id: 'method', title: '方法与 self', note: '实例调用填上第一个空位。括号里的实参从后面的形参开始对。', lessonId: 'lesson09', sceneId: 'sb-unify' },
];

export const OBJECT_DEMOS: ObjectDemo[] = [
  {
    id: 'alias',
    title: '变量赋值',
    code: 'a = [1, 2]\nb = a',
    note: 'b 和 a 指向同一个列表。后面改列表，两个名字都看得到。',
    nodes: ['name', 'assign', 'change'],
  },
  {
    id: 'nest',
    title: '容器中的引用',
    code: 'a = [1, 2]\nb = [a, a]',
    note: 'b 的两项都指向 a 那个列表，不是两份拷贝。',
    nodes: ['box', 'assign'],
  },
  {
    id: 'arg',
    title: '函数参数',
    code: 'def f(x):\n    x.append(3)\n\nf(a)',
    note: '形参 x 在调用时指向 a 的那个列表。函数里改列表，外面看得到。',
    nodes: ['call', 'change'],
  },
  {
    id: 'self',
    title: '方法与 self',
    code: 'cat1 = Cat("橘子")\ncat2 = cat1\ncat2.eat()',
    note: 'cat2.eat() 把这只猫传给 self。和 f(a) 一样，是名字指向对象。差别只是实例调用会自动传入。',
    nodes: ['method', 'call', 'assign'],
  },
];

export interface OrgLevel {
  id: string;
  title: string;
  note: string;
  lessonId?: string;
  sceneId?: string;
  points: { title: string; note: string; sceneId?: string; lessonId?: string }[];
}

export const ORG_LEVELS: OrgLevel[] = [
  {
    id: 'expr',
    title: '表达式',
    note: '算出一个对象。',
    lessonId: 'lesson02',
    sceneId: 'scene-num-02',
    points: [{ title: '运算', note: '算术、比较、逻辑，结果都是对象。' }],
  },
  {
    id: 'stmt',
    title: '语句',
    note: '完成一次操作：赋值、判断、循环、调用。',
    lessonId: 'lesson04',
    sceneId: 'scene-wrap-overview',
    points: [{ title: '三种结构', note: '顺序、分支、循环可以套在一起。' }],
  },
  {
    id: 'fn',
    title: '函数',
    note: '收起一段可复用的步骤。',
    lessonId: 'lesson08',
    sceneId: 'fn-def-shape',
    points: [
      { title: '定义与调用', note: 'def 定义。写出调用，函数才执行。', sceneId: 'fn-def-shape', lessonId: 'lesson08' },
      { title: '形参与实参', note: '调用时按位置或名字绑定。', sceneId: 'fn-def-param', lessonId: 'lesson08' },
      { title: '返回值', note: 'return 交出对象。print 只显示。', sceneId: 'fn-def-return', lessonId: 'lesson08' },
      { title: '局部与全局', note: '函数内赋值产生局部名字。', sceneId: 'fn-call-local', lessonId: 'lesson08' },
      { title: '默认与关键字', note: '默认值只在定义时计算一次。', sceneId: 'fn-ext-default', lessonId: 'lesson08' },
      { title: '不定个数', note: '*args 收成元组，**kwargs 收成字典。', sceneId: 'fn-var-why', lessonId: 'lesson08' },
      { title: '打包与解包', note: '调用时的 * 和 ** 把已有数据拆开。', sceneId: 'fn-unpack-assign', lessonId: 'lesson08' },
      { title: '函数作为对象', note: '函数名可以传给另一个函数。', sceneId: 'fn-fnarg-object', lessonId: 'lesson08' },
      { title: '高阶函数', note: '接收或返回函数的函数。', sceneId: 'fn-higher-bridge', lessonId: 'lesson08' },
      { title: 'lambda', note: '只用一次的小函数。', sceneId: 'fn-lambda-bridge', lessonId: 'lesson08' },
      { title: '递归', note: '先写停止条件。', sceneId: 'fn-recur-fact', lessonId: 'lesson08' },
    ],
  },
  {
    id: 'cls',
    title: '类',
    note: '把一类对象的数据和行为放在一起。',
    lessonId: 'lesson09',
    sceneId: 'oop-define',
    points: [
      { title: '类的定义与对象创建', note: 'class 定义类型。类名() 每调用一次，得到一个新实例。', sceneId: 'oop-define', lessonId: 'lesson09' },
      { title: '实例属性', note: '各自的状态写在实例上。', sceneId: 'oop-init', lessonId: 'lesson09' },
      { title: '类属性', note: '定义在类上。实例没有同名属性时读到它。赋值到实例上会把它挡住。', sceneId: 'nx-shadow', lessonId: 'lesson09' },
      { title: 'self', note: '实例调用自动传入实例。self 不是关键字。', sceneId: 'sb-add', lessonId: 'lesson09' },
      { title: '__init__', note: '创建之后写入属性，不负责创建实例。', sceneId: 'oop-init', lessonId: 'lesson09' },
      { title: '方法调用', note: '同一份方法，每次绑定不同的对象。', sceneId: 'oop-method', lessonId: 'lesson09' },
      { title: '对象引用与组合', note: 'PetGame 管理多只宠物，自己不是宠物。', sceneId: 'vp-manage', lessonId: 'lesson09' },
      { title: '封装、继承、重写、多态', note: '方法维护状态。子类复用并重写。同一次调用按实际对象找方法。', sceneId: 'vp-loop', lessonId: 'lesson09' },
    ],
  },
  {
    id: 'mod',
    title: '模块、包与库',
    note: '文件、文件夹，以及现成的一批模块和包。',
    lessonId: 'lesson09',
    sceneId: 'lib-three',
    points: [
      { title: 'import', note: 'import pet 得到模块名。from pet import Cat 得到类名。', sceneId: 'mod-import-ways', lessonId: 'lesson09' },
      { title: '__name__', note: '单独运行才做自测，被导入时不重复做。', sceneId: 'mod-main', lessonId: 'lesson09' },
      { title: '包', note: '文件夹加 __init__.py，用来收纳相关模块。课堂里只看结构。', sceneId: 'mod-package', lessonId: 'lesson09' },
      { title: '库', note: '标准库随 Python 提供。第三方库先安装，再 import 里面的模块或包。', sceneId: 'lib-third', lessonId: 'lesson09' },
    ],
  },
];

export const SOLVE_STEPS = [
  '理解问题',
  '明确输入、输出与约束',
  '建立数据模型',
  '设计求解过程',
  '选择合适的程序结构',
  '编写代码',
  '测试与调试',
  '优化与重构',
];

export const SOLVE_NOTES = [
  '先用自己的话说清楚要做什么。',
  '哪些数据进来，要得到什么，什么情况不算对。',
  '一个值、一批有序数据、按名字查，还是一类对象。',
  '先分类、先逐个、还是做到某个条件停止。',
  '分支、循环、函数或类，选能把问题说清楚的那一种。',
  '代码是这个过程的表达，不是起点。',
  '用事先想好的例子运行，对照预期。',
  '能工作之后，再把重复的部分收起来。这一步可以回到前面任何一步。',
];

export const AI_POINTS = [
  { title: '说清需求', note: '要能判断问题是什么，缺了什么约束。' },
  { title: '判断数据结构', note: '列表、字典、类，选错了后面都会别扭。' },
  { title: '看懂执行', note: '知道下一步改的是哪个对象。' },
  { title: '核对生成的代码', note: '能运行，不等于做对了题目。' },
  { title: '设计测试', note: '准备一组自己知道答案的输入。' },
  { title: '定位并修改', note: '报错和错误结果，都要能回到具体的那一行。' },
  { title: '把想法做成程序', note: '最后要的是可靠的结果，不是一段看起来像代码的文字。' },
];

export function walk(node: KnowledgeNode, visit: (node: KnowledgeNode, parent: KnowledgeNode | null) => void, parent: KnowledgeNode | null = null) {
  visit(node, parent);
  node.children?.forEach((child) => walk(child, visit, node));
}

export function findNode(id: string, node: KnowledgeNode = PANORAMA): KnowledgeNode | undefined {
  if (node.id === id) return node;
  for (const child of node.children ?? []) {
    const found = findNode(id, child);
    if (found) return found;
  }
  return undefined;
}

export function linksOf(id: string): { other: string; label: string }[] {
  return LINKS.flatMap((link) => {
    if (link.from === id) return [{ other: link.to, label: link.label }];
    if (link.to === id) return [{ other: link.from, label: link.label }];
    return [];
  });
}

export function branchOf(id: string): string | null {
  const branches = PANORAMA.children ?? [];
  for (const branch of branches) {
    if (branch.id === id) return branch.id;
    let hit = false;
    walk(branch, (node) => {
      if (node.id === id) hit = true;
    });
    if (hit) return branch.id;
  }
  return null;
}

export function knowledgeTargets(): { lessonId: string; sceneId: string }[] {
  const found: { lessonId: string; sceneId: string }[] = [];
  const push = (lessonId?: string, sceneId?: string) => {
    if (lessonId && sceneId) found.push({ lessonId, sceneId });
  };
  walk(PANORAMA, (node) => push(node.lessonId, node.sceneId));
  for (const card of TYPES) push(card.lessonId, card.sceneId);
  for (const pattern of PATTERNS) push(pattern.lessonId, pattern.sceneId);
  for (const spoke of OBJECT_SPOKES) push(spoke.lessonId, spoke.sceneId);
  for (const level of ORG_LEVELS) {
    push(level.lessonId, level.sceneId);
    for (const point of level.points) push(point.lessonId, point.sceneId);
  }
  return found;
}
