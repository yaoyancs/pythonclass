import type { OopView } from './oopFlow';
import { box, edge, line } from './oopFlow';

export type OopDrillId = 'ex1' | 'ex2' | 'ex3' | 'ex4' | 'ex5' | 'ex6' | 'ex7' | 'ex8' | 'ex9';

export type DrillKind = 'read' | 'fix' | 'lab';

export interface DrillStep {
  focus?: number;
  focusLines?: number[];
  caption: string;
  script: string;
  output?: string;
}

export const DRILL_KIND: Record<OopDrillId, DrillKind> = {
  ex1: 'read',
  ex2: 'read',
  ex3: 'read',
  ex4: 'fix',
  ex5: 'fix',
  ex6: 'lab',
  ex7: 'lab',
  ex8: 'lab',
  ex9: 'lab',
};

export const PHONE_CODE = `class Phone:
    pass

p1 = Phone()
p2 = Phone()
p3 = p1

p1.color = "black"
p2.color = "white"
p3.color = "blue"

print(p1.color)
print(p2.color)
print(p1 is p3)`;

export const USER_CODE = `class User:
    def __init__(self, name):
        self.name = name
        name = "游客"

u = User("小明")
print(u.name)`;

export const HEAL_CODE = `class Player:
    def __init__(self, hp):
        self.hp = hp

    def heal(self, n):
        self.hp += n

p1 = Player(50)
p2 = Player(80)

p1.heal(10)
Player.heal(p2, 20)
p1.heal(5)

print(p1.hp, p2.hp)`;

export const VIDEO_BUG = `class Video:
    def __init__(self, title):
        title = title

v = Video("Python入门")
print(v.title)`;

export const VIDEO_FIX = `class Video:
    def __init__(self, title):
        self.title = title

v = Video("Python入门")
print(v.title)`;

export const LIGHT_BUG = `class Light:
    def __init__(self):
        self.state = False

    def turn_on():
        self.state = True

lamp = Light()
lamp.turn_on()`;

export const LIGHT_FIX = `class Light:
    def __init__(self):
        self.state = False

    def turn_on(self):
        self.state = True

lamp = Light()
lamp.turn_on()
print(lamp.state)`;

export const READ_STEPS: Record<'ex1' | 'ex2' | 'ex3', DrillStep[]> = {
  ex1: [
    { focus: 1, caption: '先有 Phone 类，还没有实例。', script: '让学生先数 Phone() 出现了几次。' },
    { focus: 4, caption: 'p1 = Phone() 创建实例 1，p1 引用它。', script: '第一次调用类，得到第一个实例。' },
    { focus: 5, caption: 'p2 = Phone() 再创建实例 2。p1 和 p2 指向不同实例。', script: '第二次调用又得到一个新实例。' },
    { focus: 6, caption: 'p3 = p1 只增加一个变量。没有新的 Phone()。', script: '强调赋值复制的是引用，不是对象。' },
    { focus: 8, caption: 'p1.color = "black" 写在实例 1 上。', script: '属性跟着实例走。' },
    { focus: 9, caption: 'p2.color = "white" 写在实例 2 上。', script: '两个实例的 color 互不影响。' },
    { focus: 10, caption: 'p3.color = "blue" 改的是 p1 和 p3 共同引用的实例。', script: '问：p1.color 会跟着变吗？先让学生说，再点下一步。' },
    {
      focusLines: [12, 13, 14],
      caption: 'p1.color 已是 blue，p2.color 仍是 white，p1 和 p3 是同一个对象。',
      script: '对照学生预测，再公布输出。',
      output: 'blue\nwhite\nTrue',
    },
  ],
  ex2: [
    { focus: 1, caption: 'User 的初始化方法有一个形参 name。', script: '先看定义，还没有调用。' },
    { focus: 6, caption: '调用 User("小明")：self 引用新实例，形参 name 接到 "小明"。', script: '把调用栈帧单独画出来。' },
    { focus: 3, caption: 'self.name = name 在实例上创建 name 属性，值是 "小明"。', script: '左边是实例属性，右边是形参的当前值。' },
    { focus: 4, caption: 'name = "游客" 只改局部形参。实例上的 name 仍是 "小明"。', script: '这是本题要分开的两样东西。' },
    {
      focus: 7,
      caption: '初始化结束，栈帧消失。实例属性还在，所以打印 "小明"。',
      script: '问学生：为什么不是游客？',
      output: '小明',
    },
  ],
  ex3: [
    { focusLines: [8, 9], caption: '两个 Player 实例：生命值 50 和 80。方法定义只在类里一份。', script: '先摆好对象，再谈调用。' },
    { focus: 11, caption: 'p1.heal(10)：self 引用实例 1，n 是 10。p1.hp 变成 60。', script: '实例调用会把实例自动传给第一个形参。' },
    { focus: 12, caption: 'Player.heal(p2, 20)：self 引用实例 2。p2.hp 变成 100。', script: '类名调用必须自己把实例放在第一个参数位置。' },
    { focus: 13, caption: 'p1.heal(5)：self 又回到实例 1。p1.hp 变成 65。', script: '前一次调用留下的生命值还在。' },
    { focus: 15, caption: '两次治疗都作用在各自的 self 上。', script: '让学生用表格把三次 self 说出来。', output: '65 100' },
  ],
};

export const HEAL_ROWS = [
  { stmt: '初始化完成', self: '—', p1: '50', p2: '80', from: 0 },
  { stmt: 'p1.heal(10)', self: '实例 1', p1: '60', p2: '80', from: 1 },
  { stmt: 'Player.heal(p2, 20)', self: '实例 2', p1: '60', p2: '100', from: 2 },
  { stmt: 'p1.heal(5)', self: '实例 1', p1: '65', p2: '100', from: 3 },
];

const READ_QUESTIONS: Record<'ex1' | 'ex2' | 'ex3', string[]> = {
  ex1: [
    '程序创建了几个 Phone 实例？',
    'p1、p2、p3 分别引用哪个实例？',
    '修改 p3.color 会影响 p1.color 吗？',
    '程序最终输出什么？',
  ],
  ex2: ['程序输出「小明」还是「游客」？为什么？'],
  ex3: [
    '每次调用 heal 时，self 分别引用哪个实例？',
    '每次调用后，两个实例的 hp 分别是多少？',
    'Player.heal(p2, 20) 为什么可以正常执行？',
  ],
};

export function readQuestions(id: 'ex1' | 'ex2' | 'ex3') {
  return READ_QUESTIONS[id];
}

let drillOn = false;
const drillListeners = new Set<() => void>();

export function setOopDrillOn(value: boolean) {
  drillOn = value;
  drillListeners.forEach((listener) => listener());
}

export function getOopDrillOn() {
  return drillOn;
}

export function subscribeOopDrill(listener: () => void) {
  drillListeners.add(listener);
  return () => {
    drillListeners.delete(listener);
  };
}

export function readFocus(id: OopDrillId, phase: number): { line?: number; lines?: number[] } | undefined {
  if (id !== 'ex1' && id !== 'ex2' && id !== 'ex3') return undefined;
  if (!drillOn) return undefined;
  const step = READ_STEPS[id][Math.min(phase, READ_STEPS[id].length - 1)];
  return { line: step?.focus, lines: step?.focusLines };
}

export function readView(id: 'ex1' | 'ex2' | 'ex3', phase: number): OopView {
  if (id === 'ex1') return phoneView(phase);
  if (id === 'ex2') return userView(phase);
  return healView(phase);
}

function phoneView(phase: number): OopView {
  const i1 = phase >= 1;
  const i2 = phase >= 2;
  const p3 = phase >= 3;
  const c1 = phase >= 4;
  const c2 = phase >= 5;
  const blue = phase >= 6;
  const color1 = blue ? 'blue' : 'black';
  return {
    banner: phase >= 7 ? '输出：blue / white / True' : phase === 3 ? 'p3 = p1，没有新实例' : undefined,
    boxes: [
      box('cls', 380, 12, 200, 56, 'Phone 类', [line('pass', 'pass')], true, phase === 0),
      box('p1', 24, 120, 72, 44, 'p1', [], i1, phase === 1 || phase === 6),
      box('p2', 24, 230, 72, 44, 'p2', [], i2, phase === 2),
      box('p3', 24, 330, 72, 44, 'p3', [], p3, phase === 3 || phase === 6),
      box(
        'i1',
        180,
        100,
        240,
        c1 ? 96 : 64,
        '实例 1',
        c1 ? [line('c1', `color: "${color1}"`, phase === 4 || phase === 6)] : [],
        i1,
        phase === 6,
      ),
      box(
        'i2',
        560,
        210,
        240,
        c2 ? 96 : 64,
        '实例 2',
        c2 ? [line('c2', 'color: "white"', phase === 5)] : [],
        i2,
        phase === 2 || phase === 5,
      ),
    ],
    edges: [
      edge('e1', 96, 142, 180, 140, i1, false, phase === 1 || phase === 6),
      edge('e2', 96, 252, 560, 250, i2, false, phase === 2),
      edge('e3', 96, 352, 180, 180, p3, false, phase === 3 || phase === 6),
      edge('t1', 420, 68, 280, 100, i1, true),
      edge('t2', 520, 68, 680, 210, i2, true),
    ],
  };
}

function userView(phase: number): OopView {
  const call = phase >= 1;
  const attr = phase >= 2;
  const local = phase >= 3;
  const done = phase >= 4;
  const frame = call && !done;
  return {
    banner: done ? 'u.name → "小明"' : undefined,
    boxes: [
      box('cls', 24, 16, 280, 88, 'User 类', [line('init', 'def __init__(self, name)')], true, phase === 0),
      box('u', 24, 180, 72, 44, 'u', [], call, done),
      box(
        'inst',
        160,
        160,
        230,
        attr ? 88 : 64,
        'User 实例',
        attr ? [line('nm', 'name: "小明"', phase === 2 || done)] : [],
        call,
        phase === 2 || done,
      ),
      box(
        'frame',
        460,
        150,
        280,
        120,
        '__init__ 调用',
        [
          line('self', 'self → 新实例', phase === 1),
          line('arg', local ? 'name = "游客"' : 'name = "小明"', local),
        ],
        frame,
        true,
        true,
      ),
    ],
    edges: [
      edge('eu', 96, 202, 160, 200, call),
      edge('es', 460, 190, 390, 190, frame, false, true, 'self'),
    ],
  };
}

function healView(phase: number): OopView {
  const hp1 = phase >= 3 ? 65 : phase >= 1 ? 60 : 50;
  const hp2 = phase >= 2 ? 100 : 80;
  const frame = phase >= 1 && phase <= 3;
  const self1 = phase === 1 || phase === 3;
  const self2 = phase === 2;
  const n = phase === 1 ? '10' : phase === 2 ? '20' : '5';
  return {
    banner: phase >= 4 ? '输出：65 100' : undefined,
    boxes: [
      box('cls', 330, 8, 280, 100, 'Player 类', [line('m', 'def heal(self, n)'), line('b', 'self.hp += n')], true),
      box('p1', 16, 160, 72, 44, 'p1', [], true, self1),
      box('p2', 16, 300, 72, 44, 'p2', [], true, self2),
      box('i1', 140, 140, 210, 88, '实例 1', [line('h1', `hp: ${hp1}`, self1)], true, self1),
      box('i2', 140, 280, 210, 88, '实例 2', [line('h2', `hp: ${hp2}`, self2)], true, self2),
      box(
        'frame',
        520,
        180,
        280,
        110,
        'heal 调用',
        [line('s', self2 ? 'self → 实例 2' : 'self → 实例 1', true), line('n', `n = ${n}`)],
        frame,
        true,
        true,
      ),
    ],
    edges: [
      edge('e1', 88, 182, 140, 180, true, false, self1),
      edge('e2', 88, 322, 140, 320, true, false, self2),
      edge('fs', 520, 220, 350, self2 ? 310 : 180, frame, false, true, 'self'),
    ],
  };
}

export function fixLooksSolved(id: 'ex4' | 'ex5', code: string) {
  if (id === 'ex4') return /self\.title\s*=/.test(code);
  return /def\s+turn_on\s*\(\s*self\s*\)/.test(code);
}
