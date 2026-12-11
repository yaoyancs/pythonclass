/** 第 10 讲知识脉络。只收本学期讲次里出现过的内容。 */

export interface MapNode {
  id: string;
  title: string;
  note: string;
  code?: string;
  lessonId?: string;
  sceneId?: string;
  /** 连到父节点的关系，写在曲线上。 */
  via?: string;
  /** 关联图里指向详图节点。 */
  ref?: string;
  children?: MapNode[];
}

export interface MapEdge {
  from: string;
  to: string;
  label: string;
}

export const BRANCH_INK: Record<string, string> = {
  data: '#0F6E56',
  flow: '#1D4E89',
  struct: '#0E7490',
  fn: '#C2410C',
  oop: '#9F1239',
  mod: '#3F3F46',
  course: '#10211C',
};

function leaf(
  id: string,
  title: string,
  note: string,
  lessonId?: string,
  sceneId?: string,
  code?: string,
): MapNode {
  return { id, title, note, lessonId, sceneId, code };
}

export const DATA: MapNode = {
  id: 'data',
  title: '数据表示',
  note: '变量是绑定到对象的名字。类型决定对象能保存什么、能参加哪些运算；输入在参与数值运算前必须先完成类型转换。',
  lessonId: 'lesson02',
  sceneId: 'scene-ch-01',
  children: [
    {
      id: 'bind',
      title: '变量与对象',
      note: '变量是名字。赋值让名字指向对象。',
      lessonId: 'lesson02',
      sceneId: 'scene-var-01',
      children: [
        leaf('identity', '身份、类型、值', 'is 问是不是同一个对象。type 问类型。值是对象当前的内容。', 'lesson09', 'nx-is'),
        leaf('rebind', '赋值是绑定', 'a = 20 让 a 指向新的整数。b = a 之后，b 仍指向原来的那个对象。', 'lesson09', 'nx-rebind', 'a = 10\nb = a\na = 20'),
      ],
    },
    {
      id: 'types',
      title: '数据类型',
      note: '先看要记下的是数量、测量、是否，还是一段文字。',
      lessonId: 'lesson02',
      sceneId: 'scene-ti-03',
      children: [
        leaf('tint', 'int', '整数、数量、次数。整数运算仍然精确。', 'lesson02', 'scene-num-01'),
        leaf('tfloat', 'float', '小数和测量值。/ 的结果是 float，浮点数是近似值。', 'lesson02', 'scene-num-02'),
        leaf('tbool', 'bool', 'True 和 False。比较和逻辑运算的结果，用来做条件。', 'lesson02', 'scene-bc-01'),
        leaf('tstr', 'str', '文本。和数字拼接或运算前，先看类型是否合适。', 'lesson02', 'scene-str-02'),
        leaf('tnone', 'None', '暂无值。函数没有 return 时得到它。还没有当前宠物时，current 也是 None。', 'lesson08', 'fn-def-return'),
      ],
    },
    {
      id: 'ops',
      title: '运算与表达式',
      note: '表达式先算出一个值，再决定拿它做什么。',
      lessonId: 'lesson02',
      sceneId: 'scene-num-02',
      children: [
        leaf('arith', '算术运算', '+ - * 是加减乘。/ 得到小数，// 整除，% 取余。', 'lesson02', 'scene-num-02', '7 / 2'),
        leaf('prec', '优先级', '先括号，再 * / // %，再 + -。同级从左到右。', 'lesson02', 'scene-num-03'),
        leaf('cmp', '比较', '> 不含等于，>= 才含。== 问值是否相等。', 'lesson02', 'scene-bc-01'),
        leaf('logic', 'and or not', '把几个条件合成一个布尔值。', 'lesson03-2', 'vend-and'),
      ],
    },
    {
      id: 'io',
      title: '输入与输出',
      note: 'input 读入文字，print 负责显示，f-string 把值嵌进文本。',
      lessonId: 'lesson02',
      sceneId: 'scene-ch-01',
      children: [
        leaf('inp', 'input', 'input() 得到的是字符串。', 'lesson01', 'scene-cl-43', 'name = input()'),
        leaf('cast', 'int() 转换', '要拿输入去和数字运算，先转换成 int。', 'lesson02', 'scene-ch-01', 'n = int(input())'),
        leaf('prn', 'print', '把结果显示出来。sep 和 end 可以改分隔和结尾。', 'lesson08', 'fn-why-sep'),
        leaf('fstr', 'f-string', 'f"..." 把花括号里的值嵌进句子。', 'lesson02', 'scene-fs-basic'),
      ],
    },
  ],
};

export const FLOW: MapNode = {
  id: 'flow',
  title: '流程控制',
  note: '顺序、分支和循环决定语句的执行路径。任务属于单次执行、条件分流还是重复处理，决定选用哪一种结构。',
  lessonId: 'lesson04',
  sceneId: 'scene-wrap-overview',
  children: [
    leaf('seq', '顺序', '从上往下做完一句，再做下一句。', 'lesson03-2', 'vend-seq-run'),
    {
      id: 'branch',
      title: '分支',
      note: '条件为真才走进去。多条路从上往下试，命中一条就停。',
      lessonId: 'lesson03-2',
      sceneId: 'vend-elif-intro',
      children: [
        leaf('bif', 'if', '单分支：条件成立才做。', 'lesson03-2', 'vend-if-syntax'),
        leaf('belse', 'if-else', '两条路，必走其中一条。', 'lesson03-2', 'vend-dual-paths'),
        leaf('belif', 'if-elif-else', '多条路按书写顺序试。', 'lesson03-2', 'vend-elif-intro'),
        leaf('bnest', '嵌套条件', '先判断外层，再在里面继续判断。', 'lesson03-2', 'vend-nest-run'),
        leaf('band', '复合条件', 'and、or 把几个布尔值合成一个条件。', 'lesson03-2', 'vend-and'),
        leaf('btern', '条件表达式', '两选一、各自只是一个值时，可以写成一行表达式。', 'lesson03-2', 'vend-ternary-run'),
      ],
    },
    {
      id: 'loop',
      title: '循环',
      note: '同一类操作要重复。已经有一批数据，或次数清楚，用 for。条件要反复判断，用 while。',
      lessonId: 'lesson04',
      sceneId: 'scene-for-flower',
      children: [
        leaf('lwhile', 'while', '先判断条件。为真就执行循环体，再回到条件。循环里要让条件有机会变成假。', 'lesson04', 'scene-while-syntax'),
        leaf('lfor', 'for', '从可迭代对象里依次取出下一项，绑定到循环变量。', 'lesson04', 'scene-for-flower', 'for title in songs:'),
        leaf('lrange', 'range', 'range 产生一串整数。次数清楚时，常和 for 一起用。', 'lesson04', 'scene-for-flower'),
        leaf('lnest', '循环嵌套', '内层走完一轮，外层才前进一项。break 结束的是它所在的那一层。', 'lesson04', 'scene-nest-limit'),
        leaf('lbreak', 'break', '立刻离开这一层循环。', 'lesson04', 'scene-jump-use'),
        leaf('lcont', 'continue', '跳过这一轮剩下的语句，进入下一轮。', 'lesson04', 'scene-jump-need-continue'),
        leaf('lelse', '循环 else', '循环没有被 break 打断时，才会执行写在循环后面的 else。', 'lesson04', 'scene-jump-for-else'),
      ],
    },
    {
      id: 'ideas',
      title: '问题求解',
      note: '先认出问题属于哪一种，再选择判断、遍历或累积。',
      lessonId: 'lesson06',
      sceneId: 'playlist-walk-item',
      children: [
        leaf('judge', '判断', '根据条件采取不同操作。', 'lesson03-2', 'vend-if-syntax'),
        leaf('traverse', '遍历', '对一组数据逐个处理。', 'lesson06', 'playlist-walk-item'),
        leaf('accum', '累积与计数', '循环前准备好累加器或计数器，循环里更新，循环后使用。', 'lesson04', 'scene-for-sum'),
        leaf('best', '最值', '先放一个候选，后面的更大或更小再替换。', 'lesson04', 'scene-for-sum'),
        leaf('search', '搜索', '逐个查看，找到就可以 break。', 'lesson04', 'scene-jump-use'),
        leaf('enum', '枚举', '把可能的情况逐一试过。嵌套循环常用来组合两种变化。', 'lesson04', 'scene-nest-scale'),
      ],
    },
  ],
};

export const STRUCT: MapNode = {
  id: 'struct',
  title: '数据结构',
  note: '一组数据按访问方式组织。序列靠位置，字典靠键，集合靠成员关系；是否可变，决定能否就地修改。',
  lessonId: 'lesson-dict',
  sceneId: 'set-ops-summary',
  children: [
    {
      id: 'sstr',
      title: '字符串',
      note: '有序、不可变的文本序列。',
      lessonId: 'lesson02',
      sceneId: 'scene-str-02',
      children: [
        leaf('sindex', '索引与切片', '下标从 0 开始，也可以从末尾倒数。切片含左不含右。', 'lesson02', 'scene-str-02', 'phone[0:3]'),
        leaf('simmut', '不可变', '不能给其中一格赋值。要新的文字，就切片后再拼接。', 'lesson02', 'scene-str-02'),
        leaf('slen', 'in 与 len', 'in 判断是否包含一段文本。len 得到长度。', 'lesson02', 'scene-str-02'),
      ],
    },
    {
      id: 'slist',
      title: '列表',
      note: '有序、可变、允许重复。适合会增减的一批数据。',
      lessonId: 'lesson06',
      sceneId: 'playlist-why-list',
      children: [
        leaf('lindex', '索引与切片', '和字符串一样从 0 取位置。切片得到新列表。', 'lesson06', 'playlist-index-zero'),
        leaf('ledit', '增删改', 'append、按位置赋值、remove、pop，改的是原来的列表。', 'lesson06', 'playlist-edit-append-ex'),
        leaf('lfind', '查找与排序', '可以按值查找、计数，也可以排序。', 'lesson06', 'playlist-up-sort'),
      ],
    },
    {
      id: 'stup',
      title: '元组',
      note: '有序、不可变、允许重复。适合写定后不该换项的一组数据。',
      lessonId: 'lesson06',
      sceneId: 'tuple-why-need',
      children: [
        leaf('tcomma', '单项要逗号', '只有一项时必须写逗号，否则括号只是分组。', 'lesson06', 'tuple-define-one', 'one = ("晴天",)'),
        leaf('titem', '不能换项', '不能把某一项换成别的对象。', 'lesson06', 'tuple-limit-inner'),
        leaf('tinner', '内部仍可变', '某一项如果是列表，列表里面的内容仍可以改。', 'lesson06', 'tuple-limit-inner'),
      ],
    },
    {
      id: 'sdict',
      title: '字典',
      note: '键值映射。按键定位，键不能重复。',
      lessonId: 'lesson-dict',
      sceneId: 'dict-why-drawer',
      children: [
        leaf('dkey', '键与值', '用键取值、赋值和删除。键唯一，值可以重复。', 'lesson-dict', 'dict-use-get-key'),
        leaf('dorder', '插入顺序', '字典记住插入顺序，查找仍然靠键。它不是序列。', 'lesson-dict', 'dict-walk-traits'),
        leaf('din', 'in 查键', 'in 判断的是键在不在，不是值在不在。', 'lesson-dict', 'dict-use-predict-in'),
        leaf('dwalk', '遍历与统计', '可以直接遍历键，也可以同时取出键和值。计数时键是项目，值是次数。', 'lesson-dict', 'dict-walk-tally'),
      ],
    },
    {
      id: 'sset',
      title: '集合',
      note: '元素唯一，不靠位置组织。适合去重、判断有没有，以及集合运算。',
      lessonId: 'lesson-dict',
      sceneId: 'set-why-need',
      children: [
        leaf('sempty', '空集合', '空集合写 set()。花括号 {} 是空字典。', 'lesson-dict', 'set-define-syntax', 'heard = set()'),
        leaf('smem', '成员与去重', '重复元素只会留下一个。in 判断元素在不在。', 'lesson-dict', 'set-define-dup'),
        leaf('spos', '没有位置索引', '不能用下标取出第几项。', 'lesson-dict', 'set-edit-index'),
        leaf('sop', '交并差', '可以求交集、并集和差集。没有这个元素时，remove 报错，discard 不变。', 'lesson-dict', 'set-ops-inter-union'),
      ],
    },
    leaf('choose', '按需求选择', '会增减用列表，写定不换项用元组，按名字查找用字典，只关心有没有用集合。', 'lesson-dict', 'set-ops-summary'),
  ],
};

export const FN: MapNode = {
  id: 'fn',
  title: '函数设计',
  note: '函数把一段可重复的操作抽象成名字。参数规定传入什么，返回值规定交回什么，作用域规定名字在哪一层有效。',
  lessonId: 'lesson08',
  sceneId: 'fn-def-shape',
  children: [
    {
      id: 'fdef',
      title: '定义与调用',
      note: 'def 写出名字和形参。写出名字并加上括号，才是调用。',
      lessonId: 'lesson08',
      sceneId: 'fn-def-shape',
      children: [
        leaf('fshape', 'def', '函数名后面是形参列表，缩进的部分是函数体。', 'lesson08', 'fn-def-shape'),
        leaf('fparam', '形参与实参', '形参在定义里，实参在调用处。调用时按位置或名字绑定。', 'lesson08', 'fn-def-param'),
        leaf('fcall', '调用才执行', 'def 本身不执行函数体。', 'lesson08', 'fn-why-name'),
      ],
    },
    {
      id: 'fargs',
      title: '参数体系',
      note: '位置参数在前，关键字在后。星号负责收集，也负责拆开。',
      lessonId: 'lesson08',
      sceneId: 'fn-def-param',
      children: [
        leaf('fpos', '位置参数', '调用时按从左到右的顺序绑定。', 'lesson08', 'fn-def-pos'),
        leaf('fkw', '关键字参数', '用名字绑定。关键字必须写在位置实参后面。', 'lesson08', 'fn-ext-keyword'),
        leaf('fdefau', '默认参数', '省略实参时使用默认值。默认参数放在普通参数后面。', 'lesson08', 'fn-ext-default'),
        leaf('fstar', '* 打包', '定义处的 * 把剩余位置参数收成元组。', 'lesson08', 'fn-var-why', 'def f(*args):'),
        leaf('fstar2', '** 打包', '定义处的 ** 把剩余关键字参数收成字典。', 'lesson08', 'fn-var-why'),
        leaf('funpack', '调用处解包', '调用处的 * 把序列拆成位置参数，** 把字典拆成关键字参数。', 'lesson08', 'fn-ext-dict'),
        leaf('fassign', '赋值解包', '左边多个名字可以一次接住一个序列。', 'lesson08', 'fn-unpack-assign'),
      ],
    },
    {
      id: 'fret',
      title: '返回值',
      note: 'return 把对象交给调用处，并结束这次调用。',
      lessonId: 'lesson08',
      sceneId: 'fn-def-return',
      children: [
        leaf('freturn', 'return', '调用处可以用一个名字接住返回的对象。', 'lesson08', 'fn-def-return'),
        leaf('fnone', '没有 return', '函数结束时没有 return，调用结果是 None。', 'lesson08', 'fn-def-none'),
      ],
    },
    {
      id: 'fscope',
      title: '作用域',
      note: '名字在哪里被赋值，就决定它属于哪一层。',
      lessonId: 'lesson08',
      sceneId: 'fn-call-local',
      children: [
        leaf('flocal', '局部变量', '函数里给一个名字赋值，这个名字在整个函数里都是局部的。', 'lesson08', 'fn-call-local'),
        leaf('fread', '读取外层', '函数里只读一个名字时，可以读到函数外面的值。', 'lesson08', 'fn-call-read'),
        leaf('fshadow', '赋值即局部', '函数里一旦给同名变量赋值，这个名字就不再指向外面的那个对象。', 'lesson08', 'fn-call-shadow'),
      ],
    },
    {
      id: 'fobj',
      title: '函数也是对象',
      note: '函数可以赋值、传入，也可以在函数里再调用自己。',
      lessonId: 'lesson08',
      sceneId: 'fn-fnarg-object',
      children: [
        leaf('fpass', '作为参数', '函数名不写括号，传进去的是函数本身。', 'lesson08', 'fn-fnarg-object'),
        leaf('flambda', 'lambda', '只用一次的小函数，可以写成 lambda。', 'lesson08', 'fn-lambda-bridge'),
        leaf('fhigher', '高阶函数', 'map、filter、sorted 接收一个函数，用它处理每一项。', 'lesson08', 'fn-higher-bridge'),
        leaf('frecur', '递归', '先写停下来的条件，再处理更小的一份。', 'lesson08', 'fn-recur-fact'),
      ],
    },
  ],
};

export const OOP: MapNode = {
  id: 'oop',
  title: '面向对象',
  note: '类把状态与行为定义为一种类型。方法通过 self 作用于当前实例；继承复用已有定义，多态使同一次调用作用于不同对象。',
  lessonId: 'lesson09',
  sceneId: 'oop-define',
  children: [
    {
      id: 'oclass',
      title: '类与对象',
      note: '类定义一种新的类型。类名() 每执行一次，得到一个新实例。',
      lessonId: 'lesson09',
      sceneId: 'oop-define',
      children: [
        leaf('odef', 'class', 'class 写出类型的名字。定义本身不创建实例。', 'lesson09', 'oop-define'),
        leaf('omake', '创建实例', '类名() 得到一个新对象。', 'lesson09', 'oop-define', 'cat = Cat("橘子")'),
        leaf('oself', 'self', '实例调用会把这只对象交给第一个形参。self 是这个形参的名字，不是关键字。', 'lesson09', 'sb-call', 'pet.feed()\nPet.feed(pet)'),
        leaf('oinit', '__init__', '实例创建之后，用 __init__ 写入这只对象自己的属性。', 'lesson09', 'oop-init'),
      ],
    },
    {
      id: 'oattr',
      title: '属性',
      note: '实例属性属于这一只。类属性写在类上，大家读到的是同一份。',
      lessonId: 'lesson09',
      sceneId: 'nx-classattr',
      children: [
        leaf('oiattr', '实例属性', 'self.name 写在这一个实例上。', 'lesson09', 'oop-init'),
        leaf('ocattr', '类属性', '定义在类里、方法外面。通过类修改。', 'lesson09', 'nx-classattr'),
        leaf('oshadow', '同名遮蔽', '实例上有同名属性时，读到的是实例那一份，类上的值还在。', 'lesson09', 'nx-shadow'),
      ],
    },
    {
      id: 'omethod',
      title: '方法',
      note: '方法是写在类里、通过对象调用的函数。',
      lessonId: 'lesson09',
      sceneId: 'sb-call',
      children: [
        leaf('odot', '通过对象调用', 'pet.feed() 先找到这只宠物，再调用方法。', 'lesson09', 'sb-call'),
        leaf('oequiv', '类名调用', 'Pet.feed(pet) 把同一个对象写进括号。括号里的实参从后面的形参开始对。', 'lesson09', 'sb-call'),
      ],
    },
    {
      id: 'oref',
      title: '对象引用',
      note: '赋值、容器和参数增加的都是指向，不是一份新对象。',
      lessonId: 'lesson09',
      sceneId: 'nx-alias',
      children: [
        leaf('oalias', '两个名字', 'b = a 之后，两个名字看见同一个列表。append 改的是这个对象。', 'lesson09', 'nx-alias', 'b = a\na.append(30)'),
        leaf('obox', '容器里的对象', '列表和字典里放的是对象的引用。', 'lesson09', 'nx-box'),
        leaf('oarg', '参数传递', '调用时，形参指向传入的那个对象。函数里改可变对象，外面看得到。', 'lesson09', 'nx-arg'),
      ],
    },
    {
      id: 'oidea',
      title: '封装、继承、多态',
      note: '用方法维护状态，用子类复用定义，让同一次调用面对不同对象。',
      lessonId: 'lesson09',
      sceneId: 'nx-oopsum',
      children: [
        leaf('oenc', '封装', '用方法维护对象状态，而不是在外面随意改每一个数。', 'lesson09', 'nx-encap'),
        leaf('oinh', '继承', 'Cat 是一种 Pet。没有重写时，查找会走到父类。', 'lesson09', 'nx-inherit'),
        leaf('oover', '重写', '子类写了同名方法，查找先命中子类。父类的方法还在。', 'lesson09', 'nx-override'),
        leaf('opoly', '多态', '同一句方法调用，不同对象产生不同的行为。', 'lesson09', 'vp-loop'),
      ],
    },
    {
      id: 'ohas',
      title: '对象协作',
      note: '一个对象可以记住别的对象。这是“有”，不是“是一种”。',
      lessonId: 'lesson09',
      sceneId: 'vp-manage',
      children: [
        leaf('ogame', 'PetGame 有 pets', 'PetGame 用列表记住多只宠物，用 current 指向其中一只。它自己不是宠物。', 'lesson09', 'vp-manage'),
      ],
    },
  ],
};

export const MOD: MapNode = {
  id: 'mod',
  title: '模块化设计',
  note: '模块和包按文件组织名称空间，库提供已经实现的功能。import 在当前模块中建立名字，不是把代码复制进来。',
  lessonId: 'lesson09',
  sceneId: 'mod-scale',
  children: [
    {
      id: 'mmod',
      title: '模块',
      note: '一个 .py 文件就是一个可以 import 的模块。',
      lessonId: 'lesson09',
      sceneId: 'mod-own',
      children: [
        leaf('mimport', 'import 建立名字', 'import 在当前文件里建立名字，不是把代码复制过来。', 'lesson09', 'mod-import-ways'),
        leaf('mways', '三种 import', 'import 模块、from 模块 import 名字、import 模块 as 别名。得到的都是当前文件里的名字。', 'lesson09', 'mod-import-ways'),
        leaf('mname', '__name__', '单独运行的文件，__name__ 是 __main__。被 import 时，自测那段不会再执行。', 'lesson09', 'mod-main'),
      ],
    },
    {
      id: 'mpkg',
      title: '包',
      note: '文件夹加上 __init__.py，用来收纳相关模块。',
      lessonId: 'lesson09',
      sceneId: 'mod-package',
      children: [
        leaf('minit', '__init__.py', '有了它，文件夹才能被 import。', 'lesson09', 'mod-package'),
        leaf('mfrom', 'from 包 import', 'from pets import Cat，名字来自包里集中导出的那些模块。', 'lesson09', 'mod-package'),
        leaf('mrel', '相对导入', '包内的模块用 from .pet import Pet 找到同一包里的文件。', 'lesson09', 'mod-package'),
      ],
    },
    {
      id: 'mlib',
      title: '库',
      note: '库是一批现成的模块和包。标准库随 Python 提供，第三方库要安装。',
      lessonId: 'lesson09',
      sceneId: 'lib-three',
      children: [
        leaf('mstd', '标准库', 'math、random、datetime 打开 Python 就能 import。', 'lesson09', 'lib-stdlib'),
        leaf('mthird', '第三方库', 'NumPy、pandas 这类库不随安装包附带，要单独安装。', 'lesson09', 'lib-third'),
        leaf('mpip', '安装名与导入名', 'pip 的名字和代码里 import 的名字有时不同。', 'lesson09', 'lib-pip'),
      ],
    },
    {
      id: 'mproj',
      title: '项目结构',
      note: '游戏规则可以不变，变的是代码放在哪些文件里。',
      lessonId: 'lesson09',
      sceneId: 'mod-package',
      children: [
        leaf('msingle', '单文件', '类、函数和菜单都在 main.py。', 'lesson09', 'vp-play'),
        leaf('msplit', '拆成模块', '宠物类在 pet.py，PetGame 在 game.py，菜单留在 main.py。', 'lesson09', 'mod-own'),
        leaf('mpack', '收成包', '猫和狗再放进 pets 文件夹。', 'lesson09', 'mod-package'),
      ],
    },
    leaf('mreuse', '复用', '函数、类、模块、包管理的是自己的代码。库直接复用已经提供的功能。', 'lesson09', 'lib-three'),
  ],
};

export const BRANCHES: MapNode[] = [DATA, FLOW, STRUCT, FN, OOP, MOD];

function prune(node: MapNode, keep: number): MapNode {
  if (keep <= 0) {
    const { children: _children, ...rest } = node;
    return rest;
  }
  return { ...node, children: node.children?.map((child) => prune(child, keep - 1)) };
}

export const OVERVIEW: MapNode = {
  id: 'course',
  title: '知识脉络',
  note: '程序由数据、执行过程与代码组织三个层面构成，对应数据表示、流程控制、数据结构、函数设计、面向对象和模块化设计。',
  children: BRANCHES.map((branch) => prune(branch, 1)),
};

function rel(id: string, title: string, via: string, ref: string, note: string): MapNode {
  return { id, title, via, ref, note };
}

export interface RelationMap {
  id: string;
  title: string;
  note: string;
  root: MapNode;
}

export const RELATIONS: RelationMap[] = [
  {
    id: 'ref',
    title: '对象与引用',
    note: '赋值、容器元素、参数和 self 建立的都是引用。重新绑定改变名字的指向；修改可变对象时，所有引用都能看见这次修改。',
    root: {
      id: 'rel-ref',
      title: '对象与引用',
      note: '赋值、容器元素、参数和 self 建立的都是引用。重新绑定改变名字的指向；修改可变对象时，所有引用都能看见这次修改。',
      children: [
        rel('rel-bind', '赋值绑定', '名字指向对象', 'rebind', 'a = 20 让名字改指向。b 如果没有重新赋值，仍指向原来的对象。'),
        rel('rel-alias', '可变对象', '改的是对象', 'oalias', 'append 改列表本身，两个名字都看得到。'),
        rel('rel-box', '容器元素', '放进去的是引用', 'obox', '列表、字典里保存的是对象的指向。'),
        rel('rel-arg', '参数传递', '形参接到该对象', 'oarg', '函数里修改可变对象，调用处看得到。'),
        rel('rel-self', 'self', '这一次调用的名字', 'oself', '实例调用自动把对象交给第一个形参。'),
        rel('rel-attr', '属性', '写在对象上', 'oiattr', 'self.name 不是函数里的局部变量，它属于这只对象。'),
      ],
    },
  },
  {
    id: 'iter',
    title: '遍历与迭代',
    note: 'for 从可迭代对象中依次取出下一项并绑定到循环变量。range、序列、字典、集合和对象容器所提供的下一项并不相同。',
    root: {
      id: 'rel-iter',
      title: '遍历与迭代',
      note: 'for 从可迭代对象中依次取出下一项并绑定到循环变量。range、序列、字典、集合和对象容器所提供的下一项并不相同。',
      children: [
        rel('rel-range', 'range', '提供整数', 'lrange', '次数清楚时，用 range 产生下标或次数。'),
        rel('rel-for', 'for', '依次绑定', 'lfor', 'for 不限于整数。它从可迭代对象里取下一项。'),
        rel('rel-seq', '序列', '按位置取出', 'sindex', '字符串、列表、元组都按位置给出下一项。'),
        rel('rel-dict', '字典', '默认得到键', 'dwalk', '直接遍历字典，得到的是键。键和值可以一起取。'),
        rel('rel-set', '集合', '元素，无位置', 'smem', '可以遍历，但不能按下标说第几项。'),
        rel('rel-pets', '一组对象', '取出的是宠物', 'ogame', 'for pet in game.pets 之后，再调用 pet 的方法。'),
      ],
    },
  },
  {
    id: 'names',
    title: '名称与作用域',
    note: '名字的含义取决于它在局部、全局、类或模块的哪一层被建立。同名时，内层遮蔽外层。',
    root: {
      id: 'rel-names',
      title: '名称与作用域',
      note: '名字的含义取决于它在局部、全局、类或模块的哪一层被建立。同名时，内层遮蔽外层。',
      children: [
        rel('rel-var', '变量名', '指向对象', 'bind', '赋值建立或改变这个指向。'),
        rel('rel-fn', '函数名', '指向函数对象', 'fcall', '不写括号时，名字代表函数本身。'),
        rel('rel-param', '形参', '调用时的局部名', 'fparam', '每次调用重新绑定，调用结束就消失。'),
        rel('rel-local', '局部赋值', '整个函数都算局部', 'flocal', '函数里给名字赋值，这个名字就属于函数。'),
        rel('rel-class', '类名', '指向类', 'odef', '类也是对象。类名() 用来创建实例。'),
        rel('rel-import', 'import', '当前模块里的名字', 'mimport', 'import pet 之后，pet 这个名字属于当前文件。'),
        rel('rel-attr2', '属性名', '在对象上', 'oiattr', 'self.energy 通过对象查找，不是在函数的局部名字里查找。'),
      ],
    },
  },
  {
    id: 'calls',
    title: '调用与执行',
    note: '加上括号才开始一次调用。内置函数、自定义函数、高阶函数、方法和实例创建都是调用，差别在于被调用的对象，以及第一个参数从哪里传入。',
    root: {
      id: 'rel-calls',
      title: '调用与执行',
      note: '加上括号才开始一次调用。内置函数、自定义函数、高阶函数、方法和实例创建都是调用，差别在于被调用的对象，以及第一个参数从哪里传入。',
      children: [
        rel('rel-builtin', '内置函数', '直接写名字', 'prn', 'print、len、int 不用 import。'),
        rel('rel-def', '自定义函数', 'def 之后才能调用', 'fcall', '调用暂停在这里，函数体执行完再回来。'),
        rel('rel-high', '高阶函数', '参数本身是函数', 'fhigher', 'map、filter、sorted 用传入的函数处理每一项。'),
        rel('rel-lambda', 'lambda', '当场写出的函数', 'flambda', '适合只使用一次的小函数。'),
        rel('rel-method', '方法', '自动传入对象', 'odot', 'pet.feed() 比普通调用多交出这只宠物。'),
        rel('rel-new', '创建实例', '类名加括号', 'omake', '先得到新实例，再进入 __init__。'),
      ],
    },
  },
  {
    id: 'signs',
    title: '符号与语法',
    note: '符号的含义由它出现的语法位置决定。* 可以是乘法，也可以是参数的打包与解包。',
    root: {
      id: 'rel-signs',
      title: '符号与语法',
      note: '符号的含义由它出现的语法位置决定。* 可以是乘法，也可以是参数的打包与解包。',
      children: [
        rel('rel-star', '*', '乘法，或打包与解包', 'fstar', '表达式里是乘法。定义参数时收集位置参数，调用时把序列拆开。'),
        rel('rel-star2', '**', '关键字的打包与解包', 'fstar2', '定义处收成字典，调用处把字典拆成关键字参数。'),
        rel('rel-eq', '=', '绑定', 'rebind', '让名字指向对象。问相等要用 ==。'),
        rel('rel-br', '[]', '列表、索引、切片', 'sindex', '单独一对方括号是列表。跟在值后面是索引或切片。字典也用方括号按键取值。'),
        rel('rel-par', '()', '调用、元组、优先级', 'fcall', '跟在名字后面是调用。逗号组成元组。包住表达式是先算里面。'),
        rel('rel-curly', '{}', '字典或集合', 'sdict', '里面有键值是字典。只有元素是集合。空白的 {} 是字典。'),
        rel('rel-dot', '.', '属性、方法、模块', 'mimport', '对象后面取属性或方法。模块后面取它里面的名字。'),
        rel('rel-in', 'in', '成员检测', 'din', '字符串问是否包含，列表和集合问元素，字典问键。'),
        rel('rel-colon', ':', '开始一个块', 'fshape', '分支、循环、函数和类的体，都在冒号后面缩进。切片和字典里也会用到冒号。'),
      ],
    },
  },
  {
    id: 'reuse',
    title: '抽象与复用',
    note: '函数抽象操作，类抽象数据与行为，模块和包抽象文件组织，库则直接复用已有实现。',
    root: {
      id: 'rel-reuse',
      title: '抽象与复用',
      note: '函数抽象操作，类抽象数据与行为，模块和包抽象文件组织，库则直接复用已有实现。',
      children: [
        rel('rel-fn', '函数', '收起一段操作', 'fdef', '同一计算换数据时调用。'),
        rel('rel-cls', '类', '收起数据与行为', 'oclass', '同一类事物有自己的状态和操作。'),
        rel('rel-inh', '继承', '复用已有定义', 'oinh', '子类得到父类已经写好的方法。'),
        rel('rel-poly', '多态', '一次调用，多种对象', 'opoly', '调用的句子不变，对象不同，行为就不同。'),
        rel('rel-mod', '模块', '收起一个文件', 'mmod', '相关的名字放进同一个 .py。'),
        rel('rel-pkg', '包', '收起一组模块', 'mpkg', '文件夹把相关模块放在一起。'),
        rel('rel-lib', '库', '复用现成功能', 'mlib', '标准库随 Python 提供，第三方库安装后再导入。'),
      ],
    },
  },
];

export const EDGES: MapEdge[] = [
  { from: 'rebind', to: 'oalias', label: '重新绑定名字，和修改同一个对象，是两件事' },
  { from: 'oalias', to: 'oarg', label: '形参接到的是传入的那个对象' },
  { from: 'oarg', to: 'oself', label: 'self 也是一次调用里指向对象的名字' },
  { from: 'oself', to: 'oiattr', label: 'self.name 写在对象上，不是局部变量' },
  { from: 'lfor', to: 'lrange', label: 'range 负责产生整数，for 负责逐个绑定' },
  { from: 'lfor', to: 'traverse', label: '对一组数据逐个处理，就是遍历' },
  { from: 'lfor', to: 'ogame', label: '一组宠物同样用 for 逐只取出' },
  { from: 'sindex', to: 'lindex', label: '都从 0 按位置取' },
  { from: 'lindex', to: 'titem', label: '元组也能按下标取，但不能换项' },
  { from: 'simmut', to: 'titem', label: '字符串和元组都不能替换其中一项' },
  { from: 'tinner', to: 'oalias', label: '外层不能换项，里面的列表对象仍可修改' },
  { from: 'din', to: 'smem', label: 'in 在字典里问键，在集合里问元素' },
  { from: 'sdict', to: 'sset', label: '花括号有键值是字典，只有元素是集合' },
  { from: 'tstr', to: 'sstr', label: 'str 既是一种类型，也是一条文本序列' },
  { from: 'fstar', to: 'funpack', label: '定义处收集，调用处拆开' },
  { from: 'arith', to: 'fstar', label: '同一个 *，在表达式里是乘法，在参数里是打包' },
  { from: 'fparam', to: 'oself', label: '普通形参和 self，都是把对象交给名字' },
  { from: 'fcall', to: 'odot', label: '方法调用会先把对象交给第一个形参' },
  { from: 'omake', to: 'oinit', label: '类名() 创建实例，__init__ 再写入属性' },
  { from: 'fscope', to: 'oiattr', label: '局部名字在函数里，属性在对象上' },
  { from: 'mimport', to: 'bind', label: 'import 也是在当前文件建立一个名字' },
  { from: 'fdef', to: 'oclass', label: '函数收操作，类把操作和数据放在一起' },
  { from: 'oinh', to: 'fdef', label: '继承复用的是已经写好的定义' },
  { from: 'tnone', to: 'fnone', label: '没有 return，调用结果就是 None' },
  { from: 'lbreak', to: 'search', label: '找到之后可以用 break 离开这一层' },
];

export interface CompareBoard {
  id: string;
  title: string;
  note: string;
  cols: string[];
  rows: { name: string; ink: string; cells: string[] }[];
}

export const COMPARES: CompareBoard[] = [
  {
    id: 'containers',
    title: '五种数据怎么选',
    note: '按可变性、能否按位置或按键访问、是否允许重复，以及 in 检测的对象来选择。',
    cols: ['可变', '位置索引', '切片', '重复', 'in 在问', '适合'],
    rows: [
      { name: 'str', ink: BRANCH_INK.struct, cells: ['否', '有', '有', '字符可重复', '是否包含', '一段文本'] },
      { name: 'list', ink: BRANCH_INK.struct, cells: ['是', '有', '有', '可以', '有没有元素', '会增减的一批'] },
      { name: 'tuple', ink: BRANCH_INK.struct, cells: ['否', '有', '有', '可以', '有没有元素', '写定不换项'] },
      { name: 'dict', ink: BRANCH_INK.struct, cells: ['是', '无', '无', '键不重复', '有没有这个键', '按键查找'] },
      { name: 'set', ink: BRANCH_INK.struct, cells: ['是', '无', '无', '不允许', '有没有元素', '去重与集合运算'] },
    ],
  },
  {
    id: 'control',
    title: '三种结构怎么选',
    note: '按任务是顺序执行、条件分流，还是按条件或按数据重复，选择顺序、分支、while 或 for。',
    cols: ['什么时候用', '关键写法', '容易混的一点'],
    rows: [
      { name: '顺序', ink: BRANCH_INK.flow, cells: ['做完一件再做下一件', '从上往下', '没有条件，也没有回头'] },
      { name: '分支', ink: BRANCH_INK.flow, cells: ['按条件选一条路', 'if / elif / else', '命中一条就不再往下试'] },
      { name: 'while', ink: BRANCH_INK.flow, cells: ['条件要反复判断', '先判断再执行', '循环里要让条件能变假'] },
      { name: 'for', ink: BRANCH_INK.flow, cells: ['已有一批数据，或次数清楚', 'for 变量 in 可迭代对象', '不是先写一个计数再手动加一'] },
    ],
  },
  {
    id: 'callable',
    title: '函数与方法',
    note: '函数与方法都要调用才执行。方法调用时，接收者会自动作为第一个参数传入。',
    cols: ['怎么写', '第一个参数', '典型例子'],
    rows: [
      { name: '内置函数', ink: BRANCH_INK.fn, cells: ['名字(参数)', '括号里的第一个实参', 'len(data)、print(x)'] },
      { name: '自定义函数', ink: BRANCH_INK.fn, cells: ['先 def，再调用', '对应第一个形参', 'f(a, b=10)'] },
      { name: '高阶函数', ink: BRANCH_INK.fn, cells: ['把函数传进去', '传入的是函数对象', 'sorted(items, key=...)'] },
      { name: '方法', ink: BRANCH_INK.oop, cells: ['对象.方法()', '自动传入该对象', 'pet.feed()'] },
    ],
  },
  {
    id: 'modules',
    title: '模块、包与库',
    note: '模块和包说明代码如何存放，库说明这批代码由谁提供。',
    cols: ['是什么', '例子', '代码里'],
    rows: [
      { name: '模块', ink: BRANCH_INK.mod, cells: ['可导入的一个文件', 'pet.py、math', 'import pet'] },
      { name: '包', ink: BRANCH_INK.mod, cells: ['放模块的文件夹', 'pets', 'import pets'] },
      { name: '标准库', ink: BRANCH_INK.mod, cells: ['随 Python 提供的一批模块和包', 'math、random', 'import math'] },
      { name: '第三方库', ink: BRANCH_INK.mod, cells: ['要安装的一批模块和包', 'NumPy、pandas', '安装后再 import'] },
    ],
  },
];

/** 虚拟宠物案例。thread 与六条主线同名。 */
export interface SolveStep {
  ask: string;
  thread: string;
  ink: string;
  note: string;
  code: string;
}

export const SOLVE_TASK = '饥饿初值 80，进食减少 20，下限 0。多只宠物。Pet 在 pet.py，入口在 main.py。';

export const SOLVE_STEPS: SolveStep[] = [
  {
    ask: '名字与饥饿',
    thread: '数据表示',
    ink: BRANCH_INK.data,
    note: 'str，int。',
    code: 'name = "橘子"\nhunger = 80',
  },
  {
    ask: '减少饥饿',
    thread: '流程控制',
    ink: BRANCH_INK.flow,
    note: '不小于 20 则减 20，否则置 0。',
    code: 'if hunger >= 20:\n    hunger -= 20\nelse:\n    hunger = 0',
  },
  {
    ask: '多只宠物',
    thread: '数据结构',
    ink: BRANCH_INK.struct,
    note: '列表按顺序存放。',
    code: 'pets = ["橘子", "团子"]',
  },
  {
    ask: '提取 eat',
    thread: '函数设计',
    ink: BRANCH_INK.fn,
    note: '传入饥饿值，返回结果。',
    code: 'def eat(hunger):\n    if hunger >= 20:\n        return hunger - 20\n    return 0',
  },
  {
    ask: '封装为 Pet',
    thread: '面向对象',
    ink: BRANCH_INK.oop,
    note: '状态与 eat 同属一个类。',
    code: 'pet = Pet("橘子", 80)\npet.eat()',
  },
  {
    ask: '划分文件',
    thread: '模块化设计',
    ink: BRANCH_INK.mod,
    note: '类在 pet.py，入口在 main.py。',
    code: 'import pet\npet.Pet("橘子", 80).eat()',
  },
];

export const TREES = {
  overview: OVERVIEW,
  data: DATA,
  flow: FLOW,
  struct: STRUCT,
  fn: FN,
  oop: OOP,
  mod: MOD,
} as const;

export type TreeId = keyof typeof TREES;

export const TREE_SCENE: Record<TreeId, string> = {
  overview: 'review-overview',
  data: 'review-data',
  flow: 'review-flow',
  struct: 'review-struct',
  fn: 'review-fn',
  oop: 'review-oop',
  mod: 'review-mod',
};

export const MAP_NAV: { sceneId: string; label: string; group: 'thread' | 'review' }[] = [
  { sceneId: 'review-overview', label: '总图', group: 'thread' },
  { sceneId: 'review-data', label: '数据', group: 'thread' },
  { sceneId: 'review-flow', label: '流程控制', group: 'thread' },
  { sceneId: 'review-struct', label: '数据结构', group: 'thread' },
  { sceneId: 'review-fn', label: '函数', group: 'thread' },
  { sceneId: 'review-oop', label: '对象', group: 'thread' },
  { sceneId: 'review-mod', label: '模块', group: 'thread' },
  { sceneId: 'review-links', label: '关联', group: 'review' },
  { sceneId: 'review-compare', label: '对比', group: 'review' },
  { sceneId: 'review-evolve', label: '案例', group: 'review' },
];

export function walkMap(node: MapNode, visit: (node: MapNode, parent: MapNode | null, depth: number) => void, parent: MapNode | null = null, depth = 0) {
  visit(node, parent, depth);
  node.children?.forEach((child) => walkMap(child, visit, node, depth + 1));
}

export function maxDepth(node: MapNode): number {
  if (!node.children?.length) return 0;
  return 1 + Math.max(...node.children.map(maxDepth));
}

export function idsDeeperParents(node: MapNode, limit: number): Set<string> {
  const open = new Set<string>();
  walkMap(node, (item, _parent, depth) => {
    if (depth < limit && item.children?.length) open.add(item.id);
  });
  return open;
}

const CANON = new Map<string, { node: MapNode; sceneId: string }>();

function indexTree(node: MapNode, sceneId: string) {
  if (!CANON.has(node.id)) CANON.set(node.id, { node, sceneId });
  node.children?.forEach((child) => indexTree(child, sceneId));
}

for (const [id, tree] of Object.entries(TREES)) {
  if (id === 'overview') continue;
  indexTree(tree, TREE_SCENE[id as TreeId]);
}
indexTree(OVERVIEW, TREE_SCENE.overview);

export function canonOf(id: string): { node: MapNode; sceneId: string } | undefined {
  return CANON.get(id);
}

export function findIn(root: MapNode, id: string): MapNode | undefined {
  if (root.id === id) return root;
  for (const child of root.children ?? []) {
    const found = findIn(child, id);
    if (found) return found;
  }
  return undefined;
}

export function edgesOf(id: string): MapEdge[] {
  return EDGES.filter((edge) => edge.from === id || edge.to === id);
}

export function otherEnd(edge: MapEdge, id: string): string {
  return edge.from === id ? edge.to : edge.from;
}

export function knowledgeTargets(): { lessonId: string; sceneId: string }[] {
  const found: { lessonId: string; sceneId: string }[] = [];
  const push = (node: MapNode) => {
    if (node.lessonId && node.sceneId) found.push({ lessonId: node.lessonId, sceneId: node.sceneId });
  };
  for (const tree of Object.values(TREES)) walkMap(tree, push);
  for (const relation of RELATIONS) {
    walkMap(relation.root, (node) => {
      const target = node.ref ? canonOf(node.ref) : undefined;
      if (target?.node.lessonId && target.node.sceneId) {
        found.push({ lessonId: target.node.lessonId, sceneId: target.node.sceneId });
      }
    });
  }
  return found;
}

export function allNodes(): MapNode[] {
  const nodes: MapNode[] = [];
  for (const tree of Object.values(TREES)) walkMap(tree, (node) => nodes.push(node));
  for (const relation of RELATIONS) walkMap(relation.root, (node) => nodes.push(node));
  return nodes;
}
