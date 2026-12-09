import { box, edge, line, type OopView } from '../shop-class/oopFlow';
import type { OopStep } from '../shop-class/oopFlow';

export type SelfKind = 'conflict' | 'add' | 'call' | 'name' | 'why' | 'unify';
export type SpeakMode = 'none' | 'self' | 'obj';
export type CallDef = 'bare' | 'self';
export type CallHow = 'inst' | 'cls' | 'cls-arg';

export interface SelfStep extends OopStep {
  hold?: boolean;
  explain?: string;
}

const listeners = new Set<() => void>();
let pickedCode: string | null = null;

export function publishSelfCode(code: string | null) {
  if (pickedCode === code) return;
  pickedCode = code;
  listeners.forEach((listener) => listener());
}

export function getSelfCode() {
  return pickedCode;
}

export function subscribeSelfCode(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const speakFn = `def speak():
    print("Hello!")

speak()`;

export const ERR_EXTRA = 'TypeError: Pet.speak() takes 0 positional arguments but 1 was given';
export const ERR_MISSING = "TypeError: Pet.speak() missing 1 required positional argument: 'self'";
export const ERR_PRED = 'TypeError: A.f() takes 1 positional argument but 2 were given';

export function modeCode(mode: SpeakMode): string {
  const slot = mode === 'none' ? '' : mode === 'self' ? 'self' : 'obj';
  const head = slot ? `def speak(${slot}):` : 'def speak():';
  return `class Pet:
    ${head}
        print("Hello!")

p = Pet()
p.speak()`;
}

export function modeError(mode: SpeakMode): string | undefined {
  return mode === 'none' ? ERR_EXTRA : undefined;
}

export function modeOutput(mode: SpeakMode): string {
  return mode === 'none' ? ERR_EXTRA : 'Hello!';
}

const bareDef = `class Pet:
    def speak():
        print("Hello!")`;

const selfDef = `class Pet:
    def speak(self):
        print("Hello!")`;

export function comboCode(def: CallDef, how: CallHow): string {
  const body = def === 'bare' ? bareDef : selfDef;
  if (how === 'inst') return `${body}\n\np = Pet()\np.speak()`;
  if (how === 'cls-arg') return `${body}\n\np = Pet()\nPet.speak(p)`;
  return `${body}\n\nPet.speak()`;
}

export function comboResult(def: CallDef, how: CallHow): { ok: boolean; text: string; passed: string } {
  if (def === 'bare' && how === 'inst') {
    return { ok: false, text: ERR_EXTRA, passed: '实例 p，没有形参接收' };
  }
  if (def === 'bare' && how === 'cls') {
    return { ok: true, text: 'Hello!', passed: '没有自动传入' };
  }
  if (def === 'self' && how === 'inst') {
    return { ok: true, text: 'Hello!', passed: '实例 p → self' };
  }
  if (def === 'self' && how === 'cls-arg') {
    return { ok: true, text: 'Hello!', passed: '括号里的 p → self' };
  }
  return { ok: false, text: ERR_MISSING, passed: '没有传入实例，self 空着' };
}

export const whyBase = `class Pet:
    def speak(self):
        print(self.name, "打招呼")

p1 = Pet()
p1.name = "橘子"

p2 = Pet()
p2.name = "团子"`;

export function whyCode(who: 'p1' | 'p2') {
  return `${whyBase}\n${who}.speak()`;
}

const feedFn = `def feed(p, amount):
    p.energy += amount

p1 = Pet()
p1.energy = 50
feed(p1, 10)
print(p1.energy)`;

const feedMethod = `class Pet:
    def feed(self, amount):
        self.energy += amount

p1 = Pet()
p1.energy = 50
p1.feed(10)
print(p1.energy)`;

const feedBoth = `class Pet:
    def feed(self, amount):
        self.energy += amount

p1 = Pet()
p1.energy = 50
# p1.feed(10) 等价于 Pet.feed(p1, 10)
p1.feed(10)
print(p1.energy)`;

export const PREDICTS: { id: string; title: string; code: string; answer: string; why: string }[] = [
  {
    id: 'two',
    title: '1',
    code: `class A:
    def f(x):
        print(x)

A().f(10)`,
    answer: ERR_PRED,
    why: '实例调用会先传入实例，再传入 10。f 只有形参 x。实例对应 x，10 没有形参可接，函数体不会执行。',
  },
  {
    id: 'y',
    title: '2',
    code: `class A:
    def f(x, y):
        print(y)

A().f(10)`,
    answer: '10',
    why: '实例进入 x，括号里的 10 进入 y。打印的是 y。',
  },
  {
    id: 'cls',
    title: '3',
    code: `class A:
    def f():
        print("Hello")

A.f()`,
    answer: 'Hello',
    why: '通过类调用，不会自动传入实例。f 没有形参，所以能打印。',
  },
];

export const SELF_STEPS: Record<SelfKind, SelfStep[]> = {
  conflict: [
    {
      code: speakFn,
      focus: 4,
      caption: '这是普通函数。括号里没有参数，能打印。',
      script: '第1步：先展示没有放进类的函数，并运行。',
      output: 'Hello!',
    },
    {
      code: modeCode('none'),
      focus: 6,
      caption: '只把函数放进类。调用仍写成 p.speak()。',
      script: '第2步：改写成类里的方法，先不要运行，也不要出现 self。',
      ask: '这段代码能正常运行吗？',
      hold: true,
      output: ERR_EXTRA,
      explain: '报错说传入了 1 个，定义接受 0 个。',
    },
    {
      code: modeCode('none'),
      focus: 6,
      caption: '调用时没有写参数，Python 仍认为传入了 1 个。',
      script: '第3步：只指出多出来的数量。先不要解释 self。',
      ask: '明明没有传入参数，为什么 Python 认为传入了一个参数？',
      output: ERR_EXTRA,
    },
  ],
  add: [
    {
      code: modeCode('none'),
      focus: 6,
      caption: '先停在没有形参的定义。用上面三个选项切换。',
      script: '第1步：没有 self。看到自动传入的实例没有形参可接，以及 TypeError。',
      output: ERR_EXTRA,
    },
  ],
  call: [
    {
      code: comboCode('bare', 'inst'),
      focus: 6,
      caption: '自己搭配方法定义和调用方式。不要先看完整对照表。',
      script: '切换定义和调用。每次看完整代码、调用式、实际传入、绑定和结果。',
      output: ERR_EXTRA,
    },
  ],
  why: [
    {
      code: `class Pet:
    def speak(self):
        print(self.name, "打招呼")`,
      focus: 3,
      caption: '打招呼要用到这只宠物的名字。名字还不在方法里。',
      script: '先不写 __init__。问名字该放在哪里。',
    },
    {
      code: whyBase.split('\n').slice(0, 6).join('\n'),
      focusLines: [5, 6],
      caption: '名字写在 p1 绑定的那一个实例上。',
      script: '属性在实例上，方法仍只有一份。',
    },
    {
      code: whyBase,
      focusLines: [8, 9],
      caption: 'p2 有另一个名字。speak 没有再抄一份。',
      script: '两个实例，一份方法定义。',
    },
    {
      code: whyCode('p1'),
      focus: 10,
      caption: '点哪一只，self 就绑到哪一个实例。',
      script: '点 p1，再点 p2。上面的方法格子不要变成两份。',
      output: '橘子 打招呼',
    },
  ],
  unify: [
    {
      code: `class Pet:
    pass

${feedFn}`,
      focusLines: [5, 10],
      caption: '普通函数：p1 进入 p，10 进入 amount。',
      script: '两段代码都从 energy = 50 开始，不是连续喂了两次。',
      output: '60',
    },
    {
      code: feedMethod,
      focusLines: [2, 7],
      caption: '实例方法：p1 进入 self，10 进入 amount。',
      script: '箭头分别指到 self 和 amount。',
      output: '60',
    },
    {
      code: feedBoth,
      focusLines: [7, 8],
      caption: '对这个普通实例方法，p1.feed(10) 可以理解成 Pet.feed(p1, 10)。',
      script: '这是帮助理解当前调用的等价形式，不是所有属性访问的文本替换规则。',
      output: '60',
    },
  ],
  name: PREDICTS.map((item, index) => ({
    code: item.code,
    caption: `预测 ${index + 1}：先不要运行。`,
    script: `第 ${index + 1} 题先让学生预测，再揭晓，再运行，并看参数怎么绑定。`,
    ask: '结果是什么？',
    hold: true,
    output: item.answer,
  })),
};

export function selfStep(kind: SelfKind, phase: number): SelfStep {
  const steps = SELF_STEPS[kind];
  return steps[Math.min(Math.max(phase, 0), steps.length - 1)]!;
}

export function selfView(
  kind: SelfKind,
  phase: number,
  who: 'p1' | 'p2' | null,
  mode: SpeakMode = 'none',
  combo: { def: CallDef; how: CallHow } = { def: 'bare', how: 'inst' },
  revealed = false,
): OopView {
  if (kind === 'conflict') return conflictView(phase);
  if (kind === 'add') return modeView(mode);
  if (kind === 'call') return comboView(combo.def, combo.how);
  if (kind === 'name') return predictView(phase, revealed);
  if (kind === 'why') return whyView(phase, who);
  return unifyView(phase);
}

function conflictView(phase: number): OopView {
  if (phase === 0) {
    return {
      boxes: [
        box('fn', 40, 80, 360, 120, 'def speak()', [line('b', 'print("Hello!")')], true, true, false, true),
        box('call', 560, 90, 320, 100, '调用', [line('c', 'speak()', true)], true, true, false, true),
      ],
      edges: [edge('e', 400, 140, 560, 140, true, false, true, '没有实参')],
      banner: '普通函数：括号里有什么，就传入什么',
    };
  }
  return {
    boxes: [
      box('call', 80, 24, 820, 78, 'p.speak()', [line('c', '括号是空的', true)], true, true, false, true),
      box('mid', 80, 140, 820, 78, '实际传入', [line('a', phase >= 2 ? '实例 p' : '先预测', phase >= 2)], true, phase >= 2, false, true),
      box('fn', 80, 260, 820, 90, 'def speak():', [line('p', '没有形参可以接收', true)], true, true, false, true),
    ],
    edges: [
      edge('e1', 490, 102, 490, 140, phase >= 1, false, true),
      edge('e2', 490, 218, 490, 260, phase >= 2, false, true),
    ],
    banner: phase >= 2 ? '传入 1 个，定义接受 0 个' : '先预测，再运行',
  };
}

function modeView(mode: SpeakMode): OopView {
  const slot = mode === 'none' ? '没有形参' : mode === 'self' ? 'self → 实例 p' : 'obj → 实例 p';
  const head = mode === 'none' ? 'def speak():' : mode === 'self' ? 'def speak(self):' : 'def speak(obj):';
  return {
    boxes: [
      box('call', 160, 16, 660, 72, 'p.speak()', [line('c', '实例调用', true)], true, true, false, true),
      box('eq', 160, 130, 660, 72, 'Pet.speak(p)', [line('a', '自动传入实例 p', true)], true, true, false, true),
      box('fn', 160, 244, 660, 100, head, [line('s', slot, true)], true, true, false, true),
    ],
    edges: [
      edge('e1', 490, 88, 490, 130, true, false, true, '自动传入实例'),
      edge('e2', 490, 202, 490, 244, true, false, mode !== 'none', mode === 'none' ? '没有形参' : '参数绑定'),
    ],
    banner: mode === 'none' ? '实例已经传入，没有形参接收' : '需要一个形参接收自动传入的实例',
  };
}

function comboView(def: CallDef, how: CallHow): OopView {
  const result = comboResult(def, how);
  const call =
    how === 'inst' ? 'p.speak()' : how === 'cls-arg' ? 'Pet.speak(p)' : 'Pet.speak()';
  const auto = how === 'inst' ? '会自动传入实例' : '不会自动传入实例';
  return {
    boxes: [
      box('def', 24, 36, 280, 120, '方法定义', [line('d', def === 'bare' ? 'def speak():' : 'def speak(self):', true)], true, true),
      box('call', 360, 36, 280, 120, '调用', [line('c', call, true), line('u', auto)], true, true),
      box('bind', 690, 36, 260, 140, '参数绑定', [line('b', result.passed, true), line('r', result.ok ? 'Hello!' : 'TypeError', !result.ok)], true, true),
    ],
    edges: [
      edge('e1', 304, 96, 360, 96, true, false, true),
      edge('e2', 640, 96, 690, 96, true, false, true),
    ],
    banner: how === 'inst' ? '通过实例调用，会自动传入实例' : '通过类调用，不自动传入实例',
  };
}

function whyView(phase: number, who: 'p1' | 'p2' | null): OopView {
  const show2 = phase >= 2;
  const live = phase >= 3;
  const h1 = who === 'p1' || (live && who == null);
  const h2 = who === 'p2';
  return {
    boxes: [
      box('m', 300, 12, 380, 78, '同一份 speak', [line('s', 'def speak(self)')], true, true, false, true),
      box('v1', 24, 150, 200, 130, 'p1 · 橘子', [line('n', 'name = "橘子"', who === 'p1')], phase >= 1, who === 'p1', false, true),
      box('v2', 560, 150, 200, 130, 'p2 · 团子', [line('n2', 'name = "团子"', who === 'p2')], show2, who === 'p2', false, true),
      box('fr', 250, 310, 480, 80, who ? `${who}.speak()` : '尚未调用', [line('self', who ? `self → ${who}` : ' ', Boolean(who))], live, Boolean(who), false, true),
    ],
    edges: [
      edge('t1', 400, 90, 124, 150, phase >= 1, true, h1 && who === 'p1'),
      edge('t2', 580, 90, 660, 150, show2, true, h2),
      edge('s1', 340, 310, 124, 280, who === 'p1', false, true),
      edge('s2', 640, 310, 660, 280, who === 'p2', false, true),
    ],
    banner:
      who === 'p1' ? 'self.name → "橘子" → 橘子 打招呼' : who === 'p2' ? 'self.name → "团子" → 团子 打招呼' : '方法只画一份',
  };
}

function unifyView(phase: number): OopView {
  if (phase === 0) {
    return {
      boxes: [
        box('call', 30, 40, 250, 90, 'feed(p1, 10)', [line('c', '两个实参')], true, true),
        box('p', 420, 24, 220, 80, '形参 p', [line('a', 'p1', true)], true, true),
        box('amt', 420, 140, 220, 80, '形参 amount', [line('b', '10', true)], true, true),
        box('obj', 720, 70, 220, 100, '实例', [line('e', 'energy 50 → 60')], true),
      ],
      edges: [
        edge('e1', 280, 70, 420, 64, true, false, true, 'p1'),
        edge('e2', 280, 100, 420, 180, true, false, true, '10'),
        edge('e3', 640, 64, 720, 110, true, false, false),
      ],
      banner: 'p1 进 p，10 进 amount',
    };
  }
  if (phase === 1) {
    return {
      boxes: [
        box('call', 30, 40, 280, 100, 'p1.feed(10)', [line('c', '点号前是 p1')], true, true),
        box('self', 430, 24, 230, 80, '形参 self', [line('a', '实例 p1', true)], true, true),
        box('amt', 430, 150, 230, 80, '形参 amount', [line('b', '10', true)], true, true),
        box('obj', 730, 70, 220, 110, '实例属性', [line('e', 'energy 50 → 60', true)], true, true),
      ],
      edges: [
        edge('e1', 310, 70, 430, 64, true, false, true, 'p1'),
        edge('e2', 310, 110, 430, 190, true, false, true, '10'),
        edge('e3', 660, 64, 730, 110, true, false, true, 'self.energy'),
      ],
      banner: '改的是实例的 energy，不是变量名 p1',
    };
  }
  return {
    boxes: [
      box('a', 40, 50, 400, 120, 'p1.feed(10)', [line('s', 'self ← p1'), line('m', 'amount ← 10')], true, true, false, true),
      box('b', 520, 50, 420, 120, 'Pet.feed(p1, 10)', [line('s2', 'self ← p1', true), line('m2', 'amount ← 10', true)], true, true, false, true),
    ],
    edges: [edge('e', 440, 110, 520, 110, true, false, true, '等价理解')],
    banner: '只针对这种普通实例方法，不是一切点号的替换规则',
  };
}

function predictView(phase: number, revealed: boolean): OopView {
  const item = PREDICTS[phase] ?? PREDICTS[0]!;
  const source = item.code.split('\n').map((text, index) => line(`c${index}`, text.length > 0 ? text.replace(/^ +/, (spaces) => '\u00A0'.repeat(spaces.length)) : ' '));
  if (!revealed) {
    return {
      boxes: [box('code', 70, 24, 840, 230, `第 ${item.title} 题`, source, true, true)],
      edges: [],
      banner: '先预测。揭晓之前不显示参数怎么走。',
    };
  }
  const binding =
    phase === 0
      ? [line('b', '先传入实例，再传入 10'), line('c', '形参只有 x'), line('d', '实例对应 x，10 多出来', true), line('e', '函数体没有执行')]
      : phase === 1
        ? [line('b', '实例 → x'), line('c', '10 → y', true), line('d', '打印 y')]
        : [line('b', '类调用不传入实例'), line('c', 'f 没有形参', true), line('d', '打印 Hello')];
  return {
    boxes: [
      box('code', 24, 24, 460, 230, `第 ${item.title} 题`, source, true, false),
      box('bind', 520, 24, 436, 230, '参数怎么走', binding, true, true),
    ],
    edges: [edge('e', 484, 140, 520, 140, true, false, true)],
    banner: '可以运行，对照这个结果',
  };
}
