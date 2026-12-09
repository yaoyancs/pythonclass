import { box, edge, line, type OopKind, type OopStep, type OopView } from './oopFlow';

export interface InitLab {
  initName?: string;
  initEnergy?: string;
}

const typeCode = `a = int(10)
b = list()
c = dict()

class Pet:
    pass

p = Pet()

print(type(a))
print(type(b))
print(type(c))
print(type(p))`;

const defineCode = `class Pet:
    pass

p1 = Pet()
p2 = Pet()

print(type(p1))
print(type(p2))
print(p1 is p2)`;

const manualCode = `class Pet:
    pass

p1 = Pet()
p1.name = "橘子"
p1.energy = 50

p2 = Pet()
p2.name = "团子"
p2.energy = 80

print(p1.name, p1.energy)
print(p2.name, p2.energy)`;

const initCode = `class Pet:
    def __init__(self, name, energy):
        self.name = name
        self.energy = energy

p1 = Pet("橘子", 50)
p2 = Pet("团子", 80)

print(p1.name, p1.energy)
print(p2.name, p2.energy)`;

const methodCode = `class Pet:
    def __init__(self, name, energy=50):
        self.name = name
        self.energy = energy

    def feed(self, amount=10):
        self.energy += amount

    def play(self):
        self.energy -= 20

    def show(self):
        print(self.name, self.energy)

p1 = Pet("橘子", 50)
p2 = Pet("团子", 80)`;

export const FINALE_OOP: Partial<Record<OopKind, OopStep[]>> = {
  builtin: [
    {
      code: 'a = int(10)',
      focus: 1,
      caption: 'int 是类型。int(10) 创建整数对象。',
      script: '先只出现这一行。',
    },
    {
      code: 'a = int(10)\nb = list()',
      focus: 2,
      caption: 'list 是类型。list() 创建列表对象。',
      script: '对照上一行。',
    },
    {
      code: 'a = int(10)\nb = list()\nc = dict()',
      focus: 3,
      caption: 'dict 是类型。dict() 创建字典对象。',
      script: '三种内置类型，都是类型名加上调用。',
    },
    {
      code: 'a = int(10)\nb = list()\nc = dict()\n\nclass Pet:\n    pass\n\np = Pet()',
      focusLines: [5, 8],
      caption: 'class Pet 定义一种新的类型。Pet() 创建宠物对象。',
      script: '和 int(10)、list()、dict() 放在一起看。',
    },
    {
      code: typeCode,
      focusLines: [10, 11, 12, 13],
      caption: '类的定义是在定义一种新的对象类型。',
      script: '读四行 type。Pet 和 int、list、dict 处在同一层：都是类型。',
      output: "<class 'int'>\n<class 'list'>\n<class 'dict'>\n<class '__main__.Pet'>",
    },
  ],
  define: [
    {
      code: 'class Pet:\n    pass',
      focusLines: [1, 2],
      caption: '定义 Pet 类。这一步还没有实例。',
      script: '类不是装实例的容器。',
    },
    {
      code: 'class Pet:\n    pass\n\np1 = Pet()',
      focus: 4,
      caption: '执行第一次 Pet()，创建实例 A。p1 还没画上。',
      script: '先有实例，再完成赋值。',
    },
    {
      code: 'class Pet:\n    pass\n\np1 = Pet()',
      focus: 4,
      caption: 'p1 绑定实例 A。p1 是名字，不是对象本身。',
      script: '实线表示名字指向实例。',
    },
    {
      code: 'class Pet:\n    pass\n\np1 = Pet()\np2 = Pet()',
      focus: 5,
      caption: '再执行一次 Pet()，创建实例 B。',
      script: '类里不要画出两只宠物。',
    },
    {
      code: 'class Pet:\n    pass\n\np1 = Pet()\np2 = Pet()',
      focus: 5,
      caption: 'p2 绑定实例 B。',
      script: '两个名字，两个实例。',
    },
    {
      code: defineCode,
      focusLines: [7, 8, 9],
      caption: '两个实例的类型都是 Pet。p1 is p2 为 False。',
      script: '类型相同，对象不是同一个。',
      output: "<class '__main__.Pet'>\n<class '__main__.Pet'>\nFalse",
    },
  ],
  attr: [
    {
      code: manualCode,
      caption: '每只宠物都要单独写 name 和 energy。',
      script: '先把重复的赋值摆出来，先不要给 __init__。',
      output: '橘子 50\n团子 80',
    },
    {
      code: manualCode,
      focusLines: [5, 6, 9, 10],
      caption: '四行赋值结构相同，数据不同。',
      script: '问：宠物再多几只，这些赋值要写多少遍？',
      output: '橘子 50\n团子 80',
    },
    {
      code: initCode,
      focusLines: [2, 3, 4, 6, 7],
      caption: '收成 __init__ 之后，创建时把初始值传进去。',
      script: '下一页再逐步看初始化过程。这一拍只看重构前后。',
      output: '橘子 50\n团子 80',
    },
  ],
  init: [
    {
      code: initCode.split('\n').slice(0, 7).join('\n'),
      focus: 7,
      caption: '执行 Pet("橘子", 50)，先创建新实例。p1 还没有绑定。',
      script: '属性还没有出现。__init__ 不负责创建实例。',
    },
    {
      code: initCode.split('\n').slice(0, 7).join('\n'),
      focus: 2,
      caption: '进入 __init__。self 指向新实例，name 和 energy 是局部参数。',
      script: '局部参数和实例属性分在两个区域。',
    },
    {
      code: initCode.split('\n').slice(0, 7).join('\n'),
      focus: 3,
      caption: '执行 self.name = name 之后，实例上才出现 name。',
      script: '右边的 name 是局部参数，左边的 self.name 是实例属性。',
    },
    {
      code: initCode.split('\n').slice(0, 7).join('\n'),
      focus: 4,
      caption: '执行 self.energy = energy 之后，实例上才出现 energy。',
      script: '赋值之前不要画出这项属性。',
    },
    {
      code: initCode.split('\n').slice(0, 7).join('\n'),
      focus: 7,
      caption: '初始化结束。局部参数退出。p1 绑定这个实例，属性留下。',
      script: '__init__ 没有 return 实例。Pet() 的结果就是那个实例。',
    },
  ],
  method: [
    {
      code: methodCode.split('\n').slice(0, 4).join('\n'),
      caption: '先只有初始化。行为下一拍再加。',
      script: '不要先展示完整类。',
    },
    {
      code: methodCode.split('\n').slice(0, 8).join('\n'),
      focusLines: [6, 7],
      caption: 'feed 出现。它写在类里，只有一份。',
      script: '不要在每个实例里面再画一份 feed。',
    },
    {
      code: methodCode.split('\n').slice(0, 11).join('\n'),
      focusLines: [9, 10],
      caption: 'play 出现。',
      script: '仍然是类上的一份定义。',
    },
    {
      code: methodCode.split('\n').slice(0, 14).join('\n'),
      focusLines: [12, 13],
      caption: 'show 出现。',
      script: '下一页再用两只宠物操作这些方法。',
    },
    {
      code: methodCode,
      focusLines: [15, 16],
      caption: 'p1、p2 各绑定一个实例。方法定义没有变成两份。',
      script: '进入双宠物实验。',
    },
  ],
};

export function finaleOopView(kind: OopKind, phase: number, lab?: InitLab): OopView | null {
  if (kind === 'builtin') return builtinView(phase);
  if (kind === 'define') return defineView(phase);
  if (kind === 'attr') return attrView(phase);
  if (kind === 'init') return initView(phase, lab);
  if (kind === 'method') return methodView(phase);
  return null;
}

function builtinView(phase: number): OopView {
  const showList = phase >= 1;
  const showDict = phase >= 2;
  const showPet = phase >= 3;
  return {
    boxes: [
      box('i', 36, 36, 200, 70, 'int', [line('a', 'int(10)', phase === 0)], true, phase === 0),
      box('io', 300, 36, 220, 70, '整数对象', [], true, phase === 0),
      box('l', 36, 130, 200, 70, 'list', [line('b', 'list()', phase === 1)], showList, phase === 1),
      box('lo', 300, 130, 220, 70, '列表对象', [], showList, phase === 1),
      box('d', 36, 224, 200, 70, 'dict', [line('c', 'dict()', phase === 2)], showDict, phase === 2),
      box('do', 300, 224, 220, 70, '字典对象', [], showDict, phase === 2),
      box('p', 36, 318, 200, 70, 'Pet', [line('e', 'Pet()', phase >= 3)], showPet, phase >= 3),
      box('po', 300, 318, 220, 70, '宠物对象', [], showPet, phase >= 3),
    ],
    edges: [
      edge('ei', 236, 70, 300, 70, true, false, phase === 0),
      edge('el', 236, 164, 300, 164, showList, false, phase === 1),
      edge('ed', 236, 258, 300, 258, showDict, false, phase === 2),
      edge('ep', 236, 352, 300, 352, showPet, false, phase >= 3),
    ],
    banner: phase >= 4 ? '类的定义是在定义一种新的对象类型' : '类型名() 创建该类型的对象',
  };
}

function defineView(phase: number): OopView {
  const instA = phase >= 1;
  const var1 = phase >= 2;
  const instB = phase >= 3;
  const var2 = phase >= 4;
  return {
    boxes: [
      box('cls', 360, 16, 260, 80, 'class Pet', [line('k', '自定义类型')], true, phase === 0, true),
      box('a', 80, 180, 240, 90, 'Pet 实例 A', [], instA, phase === 1 || phase === 2),
      box('b', 640, 180, 240, 90, 'Pet 实例 B', [], instB, phase === 3 || phase === 4),
      box('p1', 80, 320, 160, 64, 'p1', [], var1, phase === 2 || phase >= 5),
      box('p2', 720, 320, 160, 64, 'p2', [], var2, phase === 4 || phase >= 5),
    ],
    edges: [
      edge('t1', 420, 96, 200, 180, instA, true, false, 'Pet()'),
      edge('t2', 560, 96, 760, 180, instB, true, false, 'Pet()'),
      edge('e1', 160, 320, 180, 270, var1, false, phase === 2),
      edge('e2', 800, 320, 780, 270, var2, false, phase === 4),
    ],
    banner: phase >= 5 ? '类型相同，不是同一个对象' : '类不保存这些实例',
  };
}

function attrView(phase: number): OopView {
  if (phase < 2) {
    return {
      boxes: [
        box('a', 40, 40, 420, 200, 'p1', [line('n', 'name = "橘子"', phase === 1), line('e', 'energy = 50', phase === 1)], true, phase === 1, false, true),
        box('b', 520, 40, 420, 200, 'p2', [line('n2', 'name = "团子"', phase === 1), line('e2', 'energy = 80', phase === 1)], true, phase === 1, false, true),
      ],
      edges: [],
      banner: '同样的属性设置写了两遍',
    };
  }
  return {
    boxes: [
      box('cls', 40, 40, 420, 220, 'class Pet', [line('i', 'def __init__(self, name, energy)', true), line('a', 'self.name = name'), line('b', 'self.energy = energy')], true, true, false, true),
      box('call', 520, 70, 420, 160, '创建', [line('p', 'p1 = Pet("橘子", 50)'), line('q', 'p2 = Pet("团子", 80)')], true, true, false, true),
    ],
    edges: [edge('e', 460, 150, 520, 150, true, false, true)],
    banner: '创建时传入初始值',
  };
}

function initView(phase: number, lab?: InitLab): OopView {
  const name = lab?.initName || '橘子';
  const energy = lab?.initEnergy || '50';
  const frame = phase >= 1 && phase <= 3;
  const hasName = phase >= 2;
  const hasEnergy = phase >= 3;
  const bound = phase >= 4;
  const lines = [];
  if (hasName) lines.push(line('n', `name → "${name}"`, phase === 2));
  if (hasEnergy) lines.push(line('e', `energy → ${energy}`, phase === 3));
  return {
    boxes: [
      box('local', 24, 36, 430, 250, '局部调用环境', [line('s', 'self → 对象 A', phase === 1), line('nm', `name → "${name}"`, phase >= 1), line('en', `energy → ${energy}`, phase >= 1)], frame, frame, false, true),
      box('obj', 520, 36, 420, 220, phase >= 4 ? '对象 A' : '新创建的 Pet 实例', lines, phase >= 0, phase === 0 || phase === 2 || phase === 3, false, true),
      box('p1', 520, 300, 180, 64, 'p1', [], bound, bound),
    ],
    edges: [
      edge('self', 454, 120, 520, 120, frame, false, true, 'self'),
      edge('bind', 610, 300, 700, 256, bound, false, true),
    ],
    banner: phase === 0 ? '__init__ 还没开始，实例上还没有属性' : phase >= 4 ? '局部参数退出，实例属性留下' : '右边 name 是参数，左边 self.name 才是属性',
  };
}

function methodView(phase: number): OopView {
  const lines = [line('i', '__init__')];
  if (phase >= 1) lines.push(line('f', 'feed', phase === 1));
  if (phase >= 2) lines.push(line('p', 'play', phase === 2));
  if (phase >= 3) lines.push(line('s', 'show', phase === 3));
  return {
    boxes: [
      box('cls', 300, 24, 380, 180, 'Pet', lines, true, true, false, true),
      box('a', 80, 260, 250, 100, 'p1 橘子', [line('e', 'energy = 50')], phase >= 4, false),
      box('b', 640, 260, 250, 100, 'p2 团子', [line('e2', 'energy = 80')], phase >= 4, false),
    ],
    edges: [
      edge('t1', 400, 204, 200, 260, phase >= 4, true),
      edge('t2', 580, 204, 760, 260, phase >= 4, true),
    ],
    banner: '方法在类上，各写一份；数据在各自的实例上',
  };
}
