import { FINALE_OOP, finaleOopView } from './finaleOop';

export type OopKind = 'builtin' | 'define' | 'attr' | 'init' | 'method' | 'self' | 'wrap';

export interface OopStep {
  code: string;
  focus?: number;
  focusLines?: number[];
  caption: string;
  script: string;
  output?: string;
  ask?: string;
}

export interface GLine {
  id: string;
  text: string;
  hot?: boolean;
}

export interface GBox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines: GLine[];
  hot?: boolean;
  show: boolean;
  dashed?: boolean;
  /** 大屏演示用的大字号。 */
  large?: boolean;
}

export interface GEdge {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
  hot?: boolean;
  show: boolean;
  label?: string;
  /** 先横再竖再横，避免斜线穿过旁边的格子。 */
  elbow?: boolean;
}

export interface OopView {
  boxes: GBox[];
  edges: GEdge[];
  banner?: string;
}

const builtinCode = `s = "hello"
s.upper()

lst = [10, 20, 30]
lst.append(40)

d = {"name": "橘子"}
d.keys()

print(type(s))
print(type(lst))
print(type(d))`;

const defineCode = `class Cat:
    pass

cat1 = Cat()
cat2 = Cat()

print(type(cat1))
print(type(cat2))
print(cat1 is cat2)`;

const attrCode = `class Cat:
    pass

cat1 = Cat()
cat2 = Cat()

cat1.name = "橘子"
cat1.hunger = 80
cat2.name = "奶茶"
cat2.hunger = 60

print(cat1.name)
print(cat2.hunger)

cat1.hunger = 30

print(cat1.hunger)
print(cat2.hunger)

print(cat1.energy)`;

const manualCode = `class Cat:
    pass

cat1 = Cat()
cat1.name = "橘子"
cat1.hunger = 80

cat2 = Cat()
cat2.name = "奶茶"
cat2.hunger = 60

print(cat1.name, cat1.hunger)
print(cat2.name, cat2.hunger)`;

const wishCode = `class Cat:
    pass

cat1 = Cat("橘子", 80)
cat2 = Cat("奶茶", 60)`;

const initCode = `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

cat1 = Cat("橘子", 80)
cat2 = Cat("奶茶", 60)`;

const methodCode = `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(self):
        self.hunger -= 20

cat1 = Cat("橘子", 80)
cat2 = Cat("奶茶", 60)

cat1.eat()
cat2.eat()`;

export const OOP_STEPS: Record<OopKind, OopStep[]> = {
  builtin: [
    {
      code: '# 已经用过的对象',
      caption: '这些写法，前面都写过。',
      script: '先不定义新类。让学生认出自己用过的对象。',
    },
    {
      code: 's = "hello"',
      focus: 1,
      caption: 's 引用一个字符串对象。',
      script: '变量在左边，对象在右边。先只出现这一对。',
    },
    {
      code: 's = "hello"\ns.upper()',
      focus: 2,
      caption: 'upper() 返回新字符串 "HELLO"，原来的 "hello" 还在。',
      script: '点名：调用的是对象的方法，返回值是另一个字符串。',
    },
    {
      code: 's = "hello"\ns.upper()\n\nlst = [10, 20, 30]',
      focus: 4,
      caption: 'lst 引用一个列表对象。',
      script: '换一种对象，仍然是变量指向对象。',
    },
    {
      code: 's = "hello"\ns.upper()\n\nlst = [10, 20, 30]\nlst.append(40)',
      focus: 5,
      caption: 'append(40) 改的是原来那个列表。',
      script: '和 upper 对比：这个方法改对象自己。',
    },
    {
      code: 's = "hello"\ns.upper()\n\nlst = [10, 20, 30]\nlst.append(40)\n\nd = {"name": "橘子"}',
      focus: 7,
      caption: 'd 引用一个字典对象。',
      script: '第三种对象。数据组织方式又不一样。',
    },
    {
      code: 's = "hello"\ns.upper()\n\nlst = [10, 20, 30]\nlst.append(40)\n\nd = {"name": "橘子"}\nd.keys()',
      focus: 8,
      caption: 'keys() 返回字典的键视图。',
      script: '方法照样写在对象后面。',
    },
    {
      code: builtinCode.split('\n').slice(0, 8).join('\n'),
      focusLines: [1, 4, 7],
      caption: '先看三个变量：s、lst、d。',
      script: '问：这些代码有什么共同特点？先让学生看变量。',
      ask: '这些代码有什么共同特点？',
    },
    {
      code: builtinCode.split('\n').slice(0, 8).join('\n'),
      focusLines: [2, 5, 8],
      caption: '再看三个方法：upper()、append()、keys()。',
      script: '方法名不同，写法相同。',
    },
    {
      code: builtinCode.split('\n').slice(0, 8).join('\n'),
      focusLines: [2, 5, 8],
      caption: '共同形式：对象.方法()',
      script: '把这句留在屏幕上。这是后面所有方法调用的样子。',
    },
    {
      code: builtinCode,
      focusLines: [10, 11, 12],
      caption: 'type 打印出它们各自的类型。',
      script: '带学生读三行结果。尖括号里的 class 就是类型。',
      output: "<class 'str'>\n<class 'list'>\n<class 'dict'>",
    },
    {
      code: builtinCode,
      focusLines: [10, 11, 12],
      caption: 'str、list、dict 是 Python 提供的类型。我们一直在创建它们的对象。',
      script: '虚线表示类型关系，不是变量引用。不同类型有不同的数据和方法。',
      ask: '既然 Python 可以提供 str、list、dict，我们能不能定义自己的类型，例如 Cat？',
    },
  ],
  define: [
    {
      code: 'class Cat:\n    pass',
      focusLines: [1, 2],
      caption: 'class 定义类型。执行后，Cat 引用这个类对象。',
      script: 'class 是关键字。Cat 用大驼峰。pass 表示里面先空着。',
    },
    {
      code: 'class Cat:\n    pass\n\ncat1 = Cat()',
      focus: 4,
      caption: 'Cat() 创建出第一个实例。这一步赋值还没完成。',
      script: '先看到新实例，先不要画出 cat1。',
    },
    {
      code: 'class Cat:\n    pass\n\ncat1 = Cat()',
      focus: 4,
      caption: 'cat1 引用这个实例。',
      script: '实线是变量引用。实例不是写在变量里面的。',
    },
    {
      code: 'class Cat:\n    pass\n\ncat1 = Cat()\ncat2 = Cat()',
      focus: 5,
      caption: '再执行一次 Cat()，得到另一个实例。',
      script: '两个实例互不包含。',
    },
    {
      code: 'class Cat:\n    pass\n\ncat1 = Cat()\ncat2 = Cat()',
      focus: 5,
      caption: 'cat2 引用第二个实例。',
      script: '类和实例之间用虚线，表示类型，不是包含。',
    },
    {
      code: defineCode,
      focusLines: [7, 8, 9],
      caption: '两个变量的类型相同，引用的对象不同。',
      script: '读三行结果。is 比较的是是不是同一个对象。',
      output: "<class '__main__.Cat'>\n<class '__main__.Cat'>\nFalse",
      ask: 'cat1 和 cat2 是同一个对象吗？',
    },
    {
      code: defineCode,
      caption: '类定义一种类型，实例是该类型的具体对象，变量引用对象。',
      script: '用这一句收住，先不讲属性和 __init__。',
    },
  ],
  attr: [
    {
      code: attrCode.split('\n').slice(0, 5).join('\n'),
      caption: '两只猫都在，但还没有名字和饥饿值。',
      script: '承接上一页的两个空实例。',
    },
    {
      code: attrCode.split('\n').slice(0, 7).join('\n'),
      focus: 7,
      caption: '给 cat1 加上 name。',
      script: '属性出现在实例里面，不是出现在类里面。',
    },
    {
      code: attrCode.split('\n').slice(0, 8).join('\n'),
      focus: 8,
      caption: '再给 cat1 加上 hunger。',
      script: '逐条赋值，不要一次显示完。',
    },
    {
      code: attrCode.split('\n').slice(0, 9).join('\n'),
      focus: 9,
      caption: 'cat2 有自己的 name。',
      script: '看箭头：改的是第二个实例。',
    },
    {
      code: attrCode.split('\n').slice(0, 10).join('\n'),
      focus: 10,
      caption: 'cat2 有自己的 hunger。两只猫各存各的。',
      script: '同一类的实例，属性集合可以接下来再演示“不必相同”。',
    },
    {
      code: attrCode.split('\n').slice(0, 13).join('\n'),
      focusLines: [12, 13],
      caption: '用对象.属性读取。',
      script: '读到的是这一只猫自己的值。',
      output: '橘子\n60',
    },
    {
      code: attrCode.split('\n').slice(0, 15).join('\n'),
      focus: 15,
      caption: 'cat1.hunger = 30 只改实例 1。',
      script: '同时高亮代码、cat1 的箭头、hunger 这一行。实例 2 仍是 60。',
    },
    {
      code: `class Cat:
    pass

cat1 = Cat()
cat2 = Cat()

cat1.name = "橘子"
cat1.hunger = 80
cat2.name = "奶茶"
cat2.hunger = 60

cat1.hunger = 30

print(cat1.hunger)
print(cat2.hunger)`,
      focusLines: [14, 15],
      caption: '再读一次：一只是 30，另一只仍是 60。',
      script: '用输出确认两个实例互不影响。前面的打印已经看过，这里只保留这一次读取。',
      output: '30\n60',
    },
    {
      code: `class Cat:
    pass

cat1 = Cat()
cat1.name = "橘子"
cat1.hunger = 30

print(cat1.energy)`,
      focus: 8,
      caption: '访问还没有的属性，会报 AttributeError。',
      script: '普通类可以临时加属性，但不能读取不存在的属性。问：每次都手写这些赋值，有没有更统一的办法？',
      output: "AttributeError: 'Cat' object has no attribute 'energy'",
      ask: '每创建一只猫，都要手动添加这些属性。有没有更方便、更统一的方式？',
    },
  ],
  init: [
    {
      code: manualCode,
      caption: '现在每次都要先创建，再逐个赋值。',
      script: '把重复摆出来，先别给 __init__。空类能创建实例，属性要事后逐条写上。',
      output: '橘子 80\n奶茶 60',
    },
    {
      code: manualCode,
      focusLines: [5, 6, 9, 10],
      caption: '四行赋值都是在给新实例写初始值。',
      script: '联系函数：重复的操作可以收成函数。这里要收成创建时自动做的初始化。',
      output: '橘子 80\n奶茶 60',
    },
    {
      code: wishCode,
      focusLines: [4, 5],
      caption: '创建时希望直接传入名字和饥饿值。',
      script: '这是目标写法。运行会得到 TypeError。下一拍再给出能实现它的 __init__。',
      output: 'TypeError: Cat() takes no arguments',
    },
    {
      code: initCode.split('\n').slice(0, 4).join('\n'),
      focusLines: [2, 3, 4],
      caption: '__init__ 是初始化方法。对象创建之后才会进入它。',
      script: '不要说 __init__ 负责创建对象。先不讲 __new__。',
    },
    {
      code: initCode.split('\n').slice(0, 6).join('\n'),
      focus: 6,
      caption: '调用 Cat("橘子", 80)，准备创建实例。',
      script: '高亮这一整句调用。',
    },
    {
      code: initCode.split('\n').slice(0, 6).join('\n'),
      focus: 6,
      caption: '实例先出现，还没有 name 和 hunger。cat1 也还没指向它。',
      script: '强调顺序：先有对象，再初始化。',
    },
    {
      code: initCode.split('\n').slice(0, 6).join('\n'),
      focus: 2,
      caption: '进入 __init__。self 指向正在初始化的实例，name 和 hunger 接到实参。',
      script: '单独画出这次调用的栈帧。实参和形参的绑定在栈帧里完成。',
    },
    {
      code: initCode.split('\n').slice(0, 6).join('\n'),
      focus: 3,
      caption: 'self.name 是实例属性，右边的 name 是形参。用形参的值设置属性。',
      script: '两个 name 不在同一个作用域，不是同一个变量。',
    },
    {
      code: initCode.split('\n').slice(0, 6).join('\n'),
      focus: 4,
      caption: '同样设置 hunger。',
      script: '属性写在实例上，不写在栈帧里。',
    },
    {
      code: initCode.split('\n').slice(0, 6).join('\n'),
      focus: 6,
      caption: '这次调用结束。形参消失，实例属性还在。cat1 指向它。',
      script: '__init__ 没有把实例 return 出去。赋值完成，是因为 Cat() 的结果就是那个实例。',
    },
    {
      code: initCode,
      focus: 7,
      caption: '再调用一次。这次 self 指向新实例。',
      script: '同一个 __init__，换一个正在初始化的对象。',
    },
    {
      code: initCode,
      focusLines: [3, 4],
      caption: '新实例得到自己的 name 和 hunger。',
      script: '看栈帧里的 self 换了指向。',
    },
    {
      code: initCode,
      focus: 7,
      caption: 'cat2 指向第二只猫。同一个初始化方法，两份不同的数据。',
      script: '收束：创建对象和初始化对象是先后两件事。',
    },
  ],
  method: [
    {
      code: methodCode.split('\n').slice(0, 4).join('\n'),
      caption: '数据已经在创建时放好。接下来让猫能吃东西。',
      script: '先只显示 __init__，方法下一拍再加。',
    },
    {
      code: methodCode.split('\n').slice(0, 8).join('\n'),
      focusLines: [6, 7],
      caption: 'eat 写在类里，只写一份。',
      script: '不要在每只猫里面再画一份 eat 的代码。',
    },
    {
      code: methodCode.split('\n').slice(0, 9).join('\n'),
      focus: 9,
      caption: 'cat1 是初始化之后的橘子，hunger 为 80。',
      script: '创建过程上一页已经走过，这里直接看到结果。先不要放出第二只猫。',
    },
    {
      code: methodCode.split('\n').slice(0, 10).join('\n'),
      focus: 10,
      caption: 'cat2 是奶茶，hunger 为 60。',
      script: '两只猫，一份 eat。',
    },
    {
      code: methodCode.split('\n').slice(0, 12).join('\n'),
      focus: 12,
      caption: '调用 cat1.eat()。',
      script: '先高亮调用，再沿箭头找到实例。这一步还没有调用 cat2.eat()。',
    },
    {
      code: methodCode.split('\n').slice(0, 12).join('\n'),
      focusLines: [6, 12],
      caption: '从这只猫找到类里定义的 eat。',
      script: '方法在类上，数据在实例上。',
    },
    {
      code: methodCode.split('\n').slice(0, 12).join('\n'),
      focus: 7,
      caption: '进入 eat。这次 self 就是 cat1 指着的那只猫。',
      script: '栈帧里只有这次调用的 self。',
    },
    {
      code: methodCode.split('\n').slice(0, 12).join('\n'),
      focus: 7,
      caption: 'self.hunger -= 20，橘子的饥饿值从 80 变成 60。',
      script: '奶茶不要动。',
    },
    {
      code: methodCode.split('\n').slice(0, 12).join('\n'),
      focus: 12,
      caption: '调用结束，栈帧消失。属性留在实例上。',
      script: '方法调用结束，self 这个形参也不再存在。',
    },
    {
      code: methodCode,
      focus: 13,
      caption: 'cat2.eat() 用的还是同一个 eat。self 换成奶茶。',
      script: '饥饿值从 60 变成 40。橘子保持 60。',
    },
    {
      code: methodCode,
      caption: '同一个方法，每次调用绑定不同的实例。',
      script: '留下三个问题，下一页专门讲 self。',
      ask: '调用 cat1.eat() 时，self 指向谁？',
    },
  ],
  self: [
    {
      code: `cat1 = {"name": "橘子", "hunger": 80}

def eat(cat):
    cat["hunger"] -= 20

eat(cat1)
print(cat1["hunger"])`,
      focusLines: [3, 6],
      caption: '普通函数要自己传入要改的那只猫。',
      script: '左边用字典。形参 cat 决定改哪一份数据。',
      output: '60',
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(self):
        self.hunger -= 20

cat1 = Cat("橘子", 80)
cat1.eat()
print(cat1.hunger)`,
      focusLines: [6, 10],
      caption: '实例方法把这件事放在点号前面。',
      script: '对照：形参 cat 对 self，实参 cat1 对点号前的 cat1。两边都要确定操作哪个对象。不要把字典和 Cat 实例混在一个例子里。',
      output: '60',
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(self):
        self.hunger -= 20

cat1 = Cat("橘子", 80)
cat1.eat()
print(cat1.hunger)`,
      focus: 10,
      caption: '点号前面的对象，就是这次要操作的实例。',
      script: '下一拍把 cat1 移到参数位置。说明这是帮助理解的等价形式，不是解释器在替换源代码。',
      output: '60',
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(self):
        self.hunger -= 20

cat1 = Cat("橘子", 80)
Cat.eat(cat1)
print(cat1.hunger)`,
      focus: 10,
      caption: '对这个普通实例方法，cat1.eat() 等价于 Cat.eat(cat1)。',
      script: '实参 cat1 准备绑定给形参 self。',
      output: '60',
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(self):
        self.hunger -= 20

cat1 = Cat("橘子", 80)
Cat.eat(cat1)
print(cat1.hunger)`,
      focus: 6,
      caption: '实参 cat1 绑定到形参 self，然后再执行方法体。',
      script: 'self 是形参，不是实例里的永久属性。',
      output: '60',
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(self):
        self.hunger -= 20

cat1 = Cat("橘子", 80)
cat2 = Cat("奶茶", 60)`,
      caption: 'self 指向这次点号前面的那只猫。',
      script: '独立演示每次回到 80 和 60。连续调用则保留刚才减过的结果。方法定义始终只有一份。',
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(obj):
        obj.hunger -= 20

cat1 = Cat("橘子", 80)
cat1.eat()
print(cat1.hunger)`,
      focus: 6,
      caption: '第一个形参写成 obj 也能运行。self 不是关键字。',
      script: '规范仍然使用 self。这里只证明它是普通形参名。',
      output: '60',
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(self):
        self.hunger -= 20

cat1 = Cat("橘子", 80)
cat2 = Cat("奶茶", 60)
cat1.eat()
cat2.eat()
print(cat1.hunger, cat2.hunger)`,
      focusLines: [11, 12],
      caption: 'self 是形参，引用这一次调用绑定的实例。',
      script: '收束：方法定义在类中，数据在各自的实例中。不同调用可以让 self 指向不同实例。self.hunger 是当前实例的属性。',
      output: '60 40',
    },
  ],
  wrap: [
    {
      code: methodCode.split('\n').slice(0, 8).join('\n'),
      caption: '类里放着初始化，也放着行为。',
      script: '用一张图把前面的内容合上。不要再讲新语法。',
    },
    {
      code: methodCode.split('\n').slice(0, 10).join('\n'),
      focusLines: [9, 10],
      caption: '两次调用，得到两个实例。变量分别引用它们。',
      script: '类不包含实例。变量也不写在实例里面。',
    },
    {
      code: methodCode.split('\n').slice(0, 12).join('\n'),
      focus: 12,
      caption: '调用方法时，才把其中一只猫绑到这次调用上。',
      script: '可以再走一遍：创建、初始化、调用 eat，让饥饿值变化。这一步只调用了 cat1.eat()。',
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(self):
        self.hunger -= 20

cat1 = Cat("橘子", 80)
cat2 = Cat("奶茶", 60)
cat1.eat()
print(cat1.hunger)
print(cat2.hunger)`,
      focusLines: [12, 13],
      caption: '橘子吃过之后是 60，奶茶仍是 60。',
      script: '问学生下面几句，用图来答，不背定义。',
      output: '60\n60',
      ask: '方法只写了一份，为什么两只猫的 hunger 可以不同？',
    },
  ],
};

export function oopStep(kind: OopKind, phase: number): OopStep {
  const steps = OOP_STEPS[kind];
  return steps[Math.min(Math.max(phase, 0), steps.length - 1)];
}

export function box(
  id: string,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  lines: GLine[],
  show: boolean,
  hot = false,
  dashed = false,
  large = false,
): GBox {
  return { id, x, y, w, h, title, lines, show, hot, dashed, large };
}

export function edge(
  id: string,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  show: boolean,
  dashed = false,
  hot = false,
  label?: string,
): GEdge {
  return { id, x1, y1, x2, y2, show, dashed, hot, label };
}

export const line = (id: string, text: string, hot = false): GLine => ({ id, text, hot });

export function oopView(
  kind: OopKind,
  phase: number,
  lab?: { hunger1: number; hunger2: number; who: 'cat1' | 'cat2' | null; initName?: string; initEnergy?: string },
): OopView {
  const finale = finaleOopView(kind, phase, lab);
  if (finale) return finale;
  if (kind === 'builtin') return builtinView(phase);
  if (kind === 'define') return defineView(phase);
  if (kind === 'attr') return attrView(phase);
  if (kind === 'init') return initView(phase);
  if (kind === 'method') return methodView(phase);
  if (kind === 'self') return selfView(phase, lab);
  return wrapView(phase);
}

function builtinView(phase: number): OopView {
  const showS = phase >= 1;
  const showUp = phase >= 2;
  const showL = phase >= 3;
  const showA = phase >= 4;
  const showD = phase >= 5;
  const showK = phase >= 6;
  const hotVar = phase === 7;
  const hotFn = phase === 8 || phase === 9;
  const types = phase >= 10;
  const links = phase >= 11;
  return {
    banner: phase === 9 ? '对象.方法()' : undefined,
    boxes: [
      box('var-s', 16, 36, 72, 40, 's', [], showS, hotVar),
      box('obj-s', 150, 24, 210, 78, '字符串对象', [line('s-val', '"hello"', phase === 2)], showS, phase === 1 || phase === 2),
      box('ret-s', 390, 24, 180, 64, 'upper()', [line('s-ret', '返回 "HELLO"')], showUp, hotFn || phase === 2),
      box('var-lst', 16, 150, 72, 40, 'lst', [], showL, hotVar),
      box(
        'obj-lst',
        150,
        132,
        230,
        96,
        '列表对象',
        [line('lst-val', showA ? 'append → [10, 20, 30, 40]' : '[10, 20, 30]', showA || hotFn)],
        showL,
        phase === 3 || phase === 4 || hotFn,
      ),
      box('var-d', 16, 276, 72, 40, 'd', [], showD, hotVar),
      box('obj-d', 150, 258, 230, 78, '字典对象', [line('d-val', '{"name": "橘子"}')], showD, phase === 5 || phase === 6),
      box('ret-d', 410, 258, 250, 64, 'keys()', [line('d-keys', "dict_keys(['name'])")], showK, phase === 6 || hotFn),
      box('cls-str', 700, 24, 150, 52, 'str', [], types, links),
      box('cls-list', 700, 140, 150, 52, 'list', [], types, links),
      box('cls-dict', 700, 258, 150, 52, 'dict', [], types, links),
    ],
    edges: [
      edge('e-s', 88, 56, 150, 56, showS, false, hotVar),
      edge('e-lst', 88, 170, 150, 170, showL, false, hotVar),
      edge('e-d', 88, 296, 150, 296, showD, false, hotVar),
      edge('t-s', 360, 50, 700, 50, links, true),
      edge('t-lst', 380, 170, 700, 166, links, true),
      edge('t-d', 380, 290, 700, 284, links, true),
    ],
  };
}

function defineView(phase: number): OopView {
  const inst1 = phase >= 1;
  const var1 = phase >= 2;
  const inst2 = phase >= 3;
  const var2 = phase >= 4;
  return {
    boxes: [
      box('var-Cat', 24, 36, 88, 44, 'Cat', [], true, phase === 0),
      box('cls-Cat', 180, 20, 250, 88, 'Cat 类对象', [line('pass', 'pass')], true, phase === 0),
      box('obj-1', 180, 160, 230, 72, '实例 1', [], inst1, phase === 1 || phase === 2),
      box('var-cat1', 24, 176, 88, 44, 'cat1', [], var1, phase === 2 || phase >= 5),
      box('obj-2', 560, 160, 230, 72, '实例 2', [], inst2, phase === 3 || phase === 4),
      box('var-cat2', 820, 176, 88, 44, 'cat2', [], var2, phase === 4 || phase >= 5),
    ],
    edges: [
      edge('e-cat', 112, 58, 180, 58, true, false, phase === 0),
      edge('e-1', 112, 198, 180, 196, var1, false, phase === 2),
      edge('e-2', 820, 198, 790, 196, var2, false, phase === 4),
      edge('t-1', 295, 108, 295, 160, inst1, true, false, '类型'),
      edge('t-2', 360, 90, 640, 160, inst2, true),
    ],
  };
}

function attrView(phase: number): OopView {
  const n1 = phase >= 1;
  const h1 = phase >= 2;
  const n2 = phase >= 3;
  const h2 = phase >= 4;
  const hunger = phase >= 6 ? '30' : '80';
  const hotH = phase === 6;
  return {
    boxes: [
      box('cls', 360, 16, 200, 64, 'Cat 类对象', [line('empty', 'pass')], true),
      box('v1', 24, 140, 80, 44, 'cat1', [], true, phase === 6),
      box(
        'i1',
        160,
        120,
        230,
        h1 ? 110 : n1 ? 84 : 64,
        '实例 1',
        [
          ...(n1 ? [line('n1', 'name: "橘子"', phase === 1)] : []),
          ...(h1 ? [line('h1', `hunger: ${hunger}`, hotH || phase === 1)] : []),
        ],
        true,
        phase === 6 || phase === 8,
      ),
      box('v2', 520, 140, 80, 44, 'cat2', [], true),
      box(
        'i2',
        660,
        120,
        230,
        h2 ? 110 : n2 ? 84 : 64,
        '实例 2',
        [
          ...(n2 ? [line('n2', 'name: "奶茶"', phase === 3)] : []),
          ...(h2 ? [line('h2', 'hunger: 60', phase === 4 || phase === 6)] : []),
        ],
        true,
        false,
      ),
    ],
    edges: [
      edge('e1', 104, 162, 160, 160, true, false, phase === 6),
      edge('e2', 600, 162, 660, 160, true),
      edge('t1', 275, 80, 250, 120, true, true),
      edge('t2', 500, 80, 740, 120, true, true),
    ],
  };
}

function initView(phase: number): OopView {
  const showClass = phase >= 3;
  const inst1 = phase >= 5;
  const frame1 = phase >= 6 && phase <= 8;
  const name1 = phase >= 7;
  const hunger1 = phase >= 8;
  const bound1 = phase >= 9;
  const call2 = phase >= 10;
  const frame2 = phase === 10 || phase === 11;
  const attrs2 = phase >= 11;
  const bound2 = phase >= 12;
  const h1Lines: GLine[] = [];
  if (name1) h1Lines.push(line('n', 'name: "橘子"', phase === 7));
  if (hunger1) h1Lines.push(line('h', 'hunger: 80', phase === 8));
  const h2Lines: GLine[] = attrs2
    ? [line('n2', 'name: "奶茶"', phase === 11), line('h2', 'hunger: 60', phase === 11)]
    : [];
  return {
    boxes: [
      box('manual1', 36, 28, 440, 250, '第一只猫', [line('a', 'name = "橘子"'), line('b', 'hunger = 80')], phase <= 1, phase === 1, false, true),
      box('manual2', 504, 28, 440, 250, '第二只猫，同样两行', [line('c', 'name = "奶茶"'), line('d', 'hunger = 60')], phase <= 1, phase === 1, false, true),
      box('wish', 160, 90, 660, 180, '希望创建时一次传入', [line('w', 'Cat("橘子", 80)')], phase === 2, true, false, true),
      box('cls', 24, 150, 280, 120, 'Cat 类', [line('init', 'def __init__(self, name, hunger)', phase === 3 || phase === 6)], showClass, phase === 3),
      box('v1', 24, 310, 80, 44, 'cat1', [], bound1, phase === 9),
      box('i1', 140, 290, 210, name1 ? 100 : 64, phase >= 9 ? '实例 1' : '新实例', h1Lines, inst1, phase === 5),
      box(
        'frame',
        400,
        280,
        280,
        130,
        phase >= 10 ? '__init__ 调用' : '__init__ 调用',
        phase >= 10 && frame2
          ? [line('s', 'self → 新实例', true), line('nm', 'name = "奶茶"'), line('hg', 'hunger = 60')]
          : [line('s', 'self → 新实例', phase === 6), line('nm', 'name = "橘子"', phase === 7), line('hg', 'hunger = 80', phase === 8)],
        frame1 || frame2,
        true,
      ),
      box('v2', 720, 310, 80, 44, 'cat2', [], bound2, phase === 12),
      box('i2', 720, 150, 210, attrs2 ? 100 : 64, '新实例', h2Lines, call2, phase === 10),
    ],
    edges: [
      edge('e1', 104, 332, 140, 322, bound1, false, phase === 9),
      edge('fs', 400, 330, 350, 330, frame1, false, true),
      edge('fs2', 540, 280, 800, 250, frame2, false, true),
      edge('e2', 760, 310, 800, 250, bound2),
      edge('t1', 160, 270, 220, 290, inst1 && (phase <= 9 || phase >= 12), true),
    ],
  };
}

function methodView(phase: number): OopView {
  const eat = phase >= 1;
  const i1 = phase >= 2;
  const i2 = phase >= 3;
  const call1 = phase >= 4 && phase <= 8;
  const frame = phase === 6 || phase === 7;
  const h1 = phase >= 7 ? '60' : '80';
  const h2 = phase >= 9 ? '40' : '60';
  const frame2 = phase === 9;
  return {
    boxes: [
      box(
        'cls',
        300,
        12,
        300,
        eat ? 110 : 72,
        'Cat 类',
        [line('init', '__init__(self, name, hunger)'), ...(eat ? [line('eat', 'eat(self)', phase === 5 || phase === 9)] : [])],
        true,
        phase === 1 || phase === 5,
      ),
      box('v1', 16, 180, 80, 44, 'cat1', [], i1, call1),
      box('i1', 140, 160, 210, 100, '实例 1', [line('n', 'name: "橘子"'), line('h', `hunger: ${h1}`, phase === 7)], i1, call1),
      box('v2', 520, 180, 80, 44, 'cat2', [], i2, frame2),
      box('i2', 650, 160, 210, 100, '实例 2', [line('n2', 'name: "奶茶"'), line('h2', `hunger: ${h2}`, frame2)], i2, frame2),
      box('fr', 140, 300, 250, 72, 'eat 调用', [line('self', phase === 9 ? 'self → 实例 2' : 'self → 实例 1', true)], frame || frame2, true),
    ],
    edges: [
      edge('e1', 96, 202, 140, 200, i1, false, call1),
      edge('e2', 600, 202, 650, 200, i2, false, frame2),
      edge('look1', 245, 160, 400, 110, phase === 5, false, true),
      edge('look2', 750, 160, 520, 110, frame2, false, true),
      edge('self1', 265, 300, 245, 260, frame, false, true),
      edge('self2', 390, 330, 700, 260, frame2, false, true),
      edge('t1', 250, 122, 230, 160, i1, true),
      edge('t2', 500, 122, 720, 160, i2, true),
    ],
  };
}

function selfView(phase: number, lab?: { hunger1: number; hunger2: number; who: 'cat1' | 'cat2' | null }): OopView {
  if (phase === 0) {
    return {
      boxes: [
        box('fn', 24, 40, 250, 90, 'def eat(cat)', [line('body', 'cat["hunger"] -= 20')], true, true),
        box('call', 24, 170, 180, 56, '调用', [line('c', 'eat(cat1)', true)], true, true),
        box('dict', 360, 40, 240, 110, '字典 cat1', [line('n', 'name: "橘子"'), line('h', 'hunger: 60')], true),
      ],
      edges: [edge('p', 200, 198, 360, 100, true, false, true, '实参 cat1 → 形参 cat')],
    };
  }
  if (phase === 1) {
    return {
      boxes: [
        box('fn', 24, 24, 250, 90, 'def eat(self)', [line('body', 'self.hunger -= 20')], true, true),
        box('call', 24, 150, 200, 56, '调用', [line('c', 'cat1.eat()', true)], true, true),
        box('inst', 360, 24, 240, 110, 'Cat 实例 cat1', [line('n', 'name: "橘子"'), line('h', 'hunger: 60')], true),
      ],
      edges: [edge('p', 220, 178, 360, 80, true, false, true, '点号前的 cat1 → self')],
    };
  }
  if (phase === 2) {
    return {
      banner: 'cat1.eat()',
      boxes: [
        box('call', 80, 80, 240, 70, '调用', [line('c', 'cat1 . eat()', true)], true, true),
        box('inst', 460, 70, 240, 100, '实例', [line('n', 'name: "橘子"'), line('h', 'hunger: 80')], true),
      ],
      edges: [edge('ref', 320, 115, 460, 115, true)],
    };
  }
  if (phase === 3) {
    return {
      banner: 'Cat.eat(cat1)',
      boxes: [
        box('call', 80, 80, 280, 70, '等价调用', [line('c', 'Cat.eat(cat1)', true)], true, true),
        box('inst', 460, 70, 240, 100, '实例', [line('n', 'name: "橘子"'), line('h', 'hunger: 80')], true),
      ],
      edges: [edge('ref', 360, 115, 460, 115, true, false, true, '实参')],
    };
  }
  if (phase === 4) {
    return {
      boxes: [
        box('cls', 24, 24, 220, 80, 'Cat 类', [line('eat', 'eat(self)')], true),
        box('fr', 280, 24, 240, 100, '本次调用', [line('self', 'self → cat1 的实例', true)], true, true),
        box('inst', 580, 24, 240, 100, '实例', [line('n', 'name: "橘子"'), line('h', 'hunger: 80')], true, true),
      ],
      edges: [edge('b', 520, 80, 580, 80, true, false, true)],
    };
  }
  if (phase === 6) {
    return {
      boxes: [
        box('cls', 24, 40, 280, 90, 'Cat 类', [line('eat', 'eat(obj)', true)], true, true),
        box('note', 340, 40, 360, 90, '形参名', [line('a', 'obj 也能用'), line('b', '规范仍写 self')], true),
      ],
      edges: [],
    };
  }
  const who = phase === 5 ? lab?.who ?? null : null;
  const h1 = phase === 5 ? lab?.hunger1 ?? 80 : 80;
  const h2 = phase === 5 ? lab?.hunger2 ?? 60 : 60;
  return {
    boxes: [
      box('cls', 300, 16, 240, 80, 'Cat 类', [line('eat', 'eat(self)')], true),
      box('v1', 16, 150, 80, 44, 'cat1', [], true, who === 'cat1'),
      box('i1', 130, 130, 210, 100, '实例 1', [line('n', 'name: "橘子"'), line('h', `hunger: ${h1}`, who === 'cat1')], true, who === 'cat1'),
      box('v2', 520, 150, 80, 44, 'cat2', [], true, who === 'cat2'),
      box('i2', 640, 130, 210, 100, '实例 2', [line('n2', 'name: "奶茶"'), line('h2', `hunger: ${h2}`, who === 'cat2')], true, who === 'cat2'),
      box('fr', 300, 280, 250, 70, '本次调用', [line('self', who ? `self → ${who === 'cat1' ? '实例 1' : '实例 2'}` : 'self', Boolean(who))], phase >= 5, Boolean(who)),
    ],
    edges: [
      edge('e1', 96, 172, 130, 172, true, false, who === 'cat1'),
      edge('e2', 600, 172, 640, 172, true, false, who === 'cat2'),
      edge('s1', 360, 280, 230, 230, who === 'cat1', false, true),
      edge('s2', 500, 300, 700, 230, who === 'cat2', false, true),
    ],
  };
}

function wrapView(phase: number): OopView {
  const cats = phase >= 1;
  const eating = phase >= 2;
  const done = phase >= 3;
  return {
    boxes: [
      box(
        'cls',
        300,
        8,
        280,
        120,
        'Cat',
        [line('init', '__init__：初始化属性', phase === 0), line('eat', 'eat：实例行为', eating)],
        true,
        phase === 0,
      ),
      box('v1', 16, 200, 80, 44, 'cat1', [], cats),
      box(
        'i1',
        130,
        170,
        220,
        110,
        '实例 1',
        [line('n', 'name: "橘子"'), line('h', `hunger: ${done ? '60' : '80'}`, done)],
        cats,
        done,
      ),
      box('v2', 520, 200, 80, 44, 'cat2', [], cats),
      box('i2', 640, 170, 220, 110, '实例 2', [line('n2', 'name: "奶茶"'), line('h2', 'hunger: 60')], cats),
      box('fr', 300, 320, 240, 64, '调用', [line('self', 'self → 实例 1')], eating && !done, true),
    ],
    edges: [
      edge('e1', 96, 222, 130, 220, cats),
      edge('e2', 600, 222, 640, 220, cats),
      edge('t1', 360, 128, 230, 170, cats, true),
      edge('t2', 520, 128, 720, 170, cats, true),
      edge('m', 420, 128, 420, 170, eating, false, true, '调用时绑定'),
      edge('s', 360, 320, 250, 280, eating && !done, false, true),
    ],
  };
}

for (const [key, steps] of Object.entries(FINALE_OOP)) {
  if (steps) OOP_STEPS[key as OopKind] = steps;
}
