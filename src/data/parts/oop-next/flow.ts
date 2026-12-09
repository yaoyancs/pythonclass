import { box, edge, line, type GBox, type OopStep, type OopView } from '../shop-class/oopFlow';
import { EXTRA_FINALE_PAGES, FINALE_BY_ID } from './finalePages';

export interface NextFrame {
  boxes: {
    id: string;
    title: string;
    lines: string[];
    hot?: boolean;
    dashed?: boolean;
    lineHot?: number;
  }[];
  edges?: { from: string; to: string; label?: string; hot?: boolean; dashed?: boolean }[];
  banner?: string;
}

export interface NextPage {
  id: string;
  title: string;
  part: string;
  mode?: 'property' | 'lab' | 'spawn' | 'guard' | 'trio';
  steps: OopStep[];
  frames: NextFrame[];
}

const step = (
  code: string,
  caption: string,
  script: string,
  extra?: Partial<OopStep>,
): OopStep => ({ code, caption, script, ...extra });

export const NEXT_PAGES: NextPage[] = [
  {
    id: 'nx-shared',
    title: '同一条上限写了两遍',
    part: '类属性与实例属性',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.max_hunger = 100
        self.max_energy = 100

cat1 = Cat("橘子")
cat2 = Cat("奶茶")`,
        '每只猫各自记下名字和饥饿值，也各自记下同一条上限。',
        '先沿用上一阶段的写法，把两只猫都创建出来。让学生指出哪些数会因猫而不同，哪些数两只猫完全一样。',
      ),
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.max_hunger = 100
        self.max_energy = 100

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
print(cat1.name, cat1.hunger)
print(cat2.name, cat2.hunger)
print(cat1.max_hunger, cat2.max_hunger)`,
        '共同规则被复制进了每一个实例。',
        '问：上限如果改成 120，要改几处？预期是两处，猫再多就更多。这不是 Python 的限制，是我们把共同规则写成了实例属性。',
        { output: '橘子 80\n奶茶 80\n100 100', ask: '共同规则是否需要在每个实例里重复设置？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'c1', title: '实例 cat1', lines: ['name = "橘子"', 'hunger = 80', 'max_hunger = 100', 'max_energy = 100'], hot: true },
          { id: 'c2', title: '实例 cat2', lines: ['name = "奶茶"', 'hunger = 80', 'max_hunger = 100', 'max_energy = 100'] },
        ],
        banner: '名字和饥饿值各自不同；上限却写了两遍',
      },
      {
        boxes: [
          { id: 'c1', title: '实例 cat1', lines: ['name = "橘子"', 'hunger = 80', 'max_hunger = 100', 'max_energy = 100'], lineHot: 2 },
          { id: 'c2', title: '实例 cat2', lines: ['name = "奶茶"', 'hunger = 80', 'max_hunger = 100', 'max_energy = 100'], lineHot: 2 },
        ],
        banner: '相同的规则不该靠复制来保持一致',
      },
    ],
  },
  {
    id: 'nx-classattr',
    title: '类属性',
    part: '类属性与实例属性',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.max_hunger = 100
        self.max_energy = 100`,
        '上一页的上限写在初始化方法里，所以每只猫各有一份。',
        '告诉学生：下面不是解释器自动把实例属性搬到类上，而是我们改写法。',
      ),
      step(
        `class Cat:
    max_hunger = 100
    max_energy = 100

    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = Cat("奶茶")`,
        '共同规则放到类里，只写一次。',
        '类体里直接写的名字属于类。__init__ 里 self.xxx 仍然是这只猫自己的状态。对照两只猫：名字和饥饿值分开，上限只出现在类上。',
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['（还没有上限）'], dashed: true },
          { id: 'c1', title: '实例', lines: ['max_hunger = 100', 'max_energy = 100'], hot: true },
        ],
      },
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100', 'max_energy = 100'], dashed: true, hot: true },
          { id: 'c1', title: '实例 cat1', lines: ['name = "橘子"', 'hunger = 80'] },
          { id: 'c2', title: '实例 cat2', lines: ['name = "奶茶"', 'hunger = 80'] },
        ],
        banner: '上限只写在类上',
      },
    ],
  },
  {
    id: 'nx-access',
    title: '访问类属性',
    part: '类属性与实例属性',
    steps: [
      step(
        `class Cat:
    max_hunger = 100
    max_energy = 100

    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
print(Cat.max_hunger)`,
        '用类名可以直接读到类属性。',
        '先走类名这条路，结果是 100。再问：实例上并没有 max_hunger 这一项，cat1.max_hunger 会怎样？',
        { output: '100' },
      ),
      step(
        `class Cat:
    max_hunger = 100
    max_energy = 100

    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
print(Cat.max_hunger)
print(cat1.max_hunger)
print(cat2.max_hunger)`,
        '两只猫读到的是同一条类属性。',
        '实例字典里只有 name 和 hunger。点号仍能读到 100，是因为找不到时会继续到类里找。下一页把这条路径走完。',
        { output: '100\n100\n100' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true, hot: true },
          { id: 'v', title: 'Cat.max_hunger', lines: ['100'] },
        ],
        edges: [{ from: 'v', to: 'cls', hot: true }],
      },
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true, hot: true },
          { id: 'c1', title: '实例 cat1', lines: ['name', 'hunger', '（没有 max_hunger）'] },
          { id: 'c2', title: '实例 cat2', lines: ['name', 'hunger', '（没有 max_hunger）'] },
        ],
        edges: [
          { from: 'c1', to: 'cls', label: '读到 100', hot: true },
          { from: 'c2', to: 'cls', label: '读到 100' },
        ],
      },
    ],
  },
  {
    id: 'nx-lookup',
    title: '属性查找机制',
    part: '类属性与实例属性',
    steps: [
      step(
        `class Cat:
    max_hunger = 100

    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
print(cat1.max_hunger)`,
        '从这一次读取开始。',
        '只看 cat1.max_hunger。先别说答案，按“先实例、再类”往下走。',
        { focus: 9 },
      ),
      step(
        `class Cat:
    max_hunger = 100

    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
print(cat1.max_hunger)`,
        '实例里没有 max_hunger。',
        '高亮实例。学生应看到只有 name 和 hunger。查找还没结束。',
        { focus: 9 },
      ),
      step(
        `class Cat:
    max_hunger = 100

    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
print(cat1.max_hunger)`,
        '再到所属的类，找到并返回 100。',
        '这是属性查找，不是把类属性复制进实例。所以两只猫读到的是同一处。',
        { focus: 9, output: '100' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'c1', title: '实例 cat1', lines: ['name = "橘子"', 'hunger = 80'], hot: true },
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true },
        ],
        edges: [{ from: 'c1', to: 'cls', label: '1 先查实例', dashed: true }],
        banner: '查找开始',
      },
      {
        boxes: [
          { id: 'c1', title: '实例 cat1', lines: ['name = "橘子"', 'hunger = 80'], hot: true },
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true },
        ],
        edges: [{ from: 'c1', to: 'cls', label: '实例中不存在', hot: true }],
      },
      {
        boxes: [
          { id: 'c1', title: '实例 cat1', lines: ['name = "橘子"', 'hunger = 80'] },
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true, hot: true, lineHot: 0 },
        ],
        edges: [{ from: 'c1', to: 'cls', label: '2 再查类 → 100', hot: true }],
      },
    ],
  },
  {
    id: 'nx-classset',
    title: '通过类修改类属性',
    part: '类属性与实例属性',
    steps: [
      step(
        `class Cat:
    max_hunger = 100

    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
print(cat1.max_hunger, cat2.max_hunger)`,
        '修改前，两只猫都读到 100。',
        '先确认它们读的是同一条类属性。',
        { output: '100 100' },
      ),
      step(
        `class Cat:
    max_hunger = 100

    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
Cat.max_hunger = 120
print(cat1.max_hunger, cat2.max_hunger)
print(Cat.max_hunger)`,
        '改类上的那一处，两只猫下次读取都变成 120。',
        '赋值写在类名上，改的是类属性本身。实例里仍然没有同名属性，查找还是落到类上。',
        { output: '120 120\n120' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true },
          { id: 'c1', title: 'cat1', lines: ['读到 100'] },
          { id: 'c2', title: 'cat2', lines: ['读到 100'] },
        ],
        edges: [
          { from: 'c1', to: 'cls' },
          { from: 'c2', to: 'cls' },
        ],
      },
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 120'], dashed: true, hot: true, lineHot: 0 },
          { id: 'c1', title: 'cat1', lines: ['读到 120'], hot: true },
          { id: 'c2', title: 'cat2', lines: ['读到 120'], hot: true },
        ],
        edges: [
          { from: 'c1', to: 'cls', hot: true },
          { from: 'c2', to: 'cls', hot: true },
        ],
        banner: 'Cat.max_hunger = 120',
      },
    ],
  },
  {
    id: 'nx-shadow',
    title: '通过实例修改同名属性',
    part: '类属性与实例属性',
    steps: [
      step(
        `cat1.max_hunger = 150`,
        '先预测三行打印。',
        '不要先跑。问：这一句是在改类，还是给 cat1 新加一项？猫2和类上的值会不会跟着变？',
        { ask: 'print(cat1.max_hunger)、cat2、Cat 分别是什么？', focus: 1 },
      ),
      step(
        `class Cat:
    max_hunger = 100

    def __init__(self, name):
        self.name = name

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
cat1.max_hunger = 150
print(cat1.max_hunger)
print(cat2.max_hunger)
print(Cat.max_hunger)`,
        'cat1 上出现了同名实例属性，把类属性挡住了。',
        '对实例赋值不会改类属性。查找先在实例命中 150，就不再去类里。cat2 没有这项，仍然读到类上的 100。这叫遮蔽。',
        { output: '150\n100\n100' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true },
          { id: 'c1', title: '实例 cat1', lines: ['？'] , hot: true },
          { id: 'c2', title: '实例 cat2', lines: ['（没有这项）'] },
        ],
        banner: '赋值之前，三处分别读到多少？',
      },
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true },
          { id: 'c1', title: '实例 cat1', lines: ['max_hunger = 150'], hot: true, lineHot: 0 },
          { id: 'c2', title: '实例 cat2', lines: ['查找落到类 → 100'] },
        ],
        edges: [
          { from: 'c1', to: 'cls', label: '被挡住', dashed: true },
          { from: 'c2', to: 'cls', label: '100', hot: true },
        ],
      },
    ],
  },
  {
    id: 'nx-del',
    title: '删除实例属性',
    part: '类属性与实例属性',
    steps: [
      step(
        `class Cat:
    max_hunger = 100

cat1 = Cat()
cat2 = Cat()
cat1.max_hunger = 150
print(cat1.max_hunger)`,
        '删除前，cat1 用的是自己的 150。',
        '承接遮蔽。现在删掉这一项，查找路径会恢复。',
        { output: '150' },
      ),
      step(
        `class Cat:
    max_hunger = 100

    def __init__(self):
        pass

cat1 = Cat()
cat2 = Cat()
cat1.max_hunger = 150
del cat1.max_hunger
print(cat1.max_hunger)
print(cat2.max_hunger)
print(Cat.max_hunger)`,
        '删掉实例上的同名属性后，又读到类属性。',
        'del 去掉的是 cat1 自己的那一项，类属性还在。再访问时：实例没有 → 类里有 → 100。',
        { output: '100\n100\n100' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'c1', title: '实例 cat1', lines: ['max_hunger = 150'], hot: true },
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true },
        ],
        edges: [{ from: 'c1', to: 'cls', dashed: true, label: '被挡住' }],
      },
      {
        boxes: [
          { id: 'c1', title: '实例 cat1', lines: ['（已删除）'], hot: true },
          { id: 'cls', title: '类 Cat', lines: ['max_hunger = 100'], dashed: true, hot: true },
        ],
        edges: [{ from: 'c1', to: 'cls', hot: true, label: '重新落到类' }],
      },
    ],
  },
  {
    id: 'nx-count',
    title: '用类属性计数',
    part: '类属性与实例属性',
    steps: [
      step(
        `class Cat:
    count = 0

    def __init__(self, name):
        self.name = name
        Cat.count += 1

Cat("橘子")
Cat("奶茶")
print(Cat.count)`,
        '用类名修改，统计的是类上的同一个 count。',
        '创建两只猫，count 从 0 到 1 再到 2。强调 Cat.count += 1 读的是类属性，写回的也是类属性。',
        { output: '2' },
      ),
      step(
        `class Cat:
    count = 0

    def __init__(self, name):
        self.name = name
        self.count += 1

Cat("橘子")
Cat("奶茶")
print(Cat.count)`,
        '写成 self.count += 1 时，类上的 count 仍是 0。',
        'self.count += 1 先读到类属性 0，加 1 后赋值给实例，于是新建了实例属性。类属性没被修改。两只猫各有自己的 count=1，Cat.count 还是 0。',
        { output: '0', ask: '为什么看起来加过，类上的计数却不动？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['count = 2'], dashed: true, hot: true },
          { id: 'c1', title: 'cat1', lines: ['name = "橘子"'] },
          { id: 'c2', title: 'cat2', lines: ['name = "奶茶"'] },
        ],
        banner: 'Cat.count += 1',
      },
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['count = 0'], dashed: true },
          { id: 'c1', title: 'cat1', lines: ['count = 1'], hot: true },
          { id: 'c2', title: 'cat2', lines: ['count = 1'], hot: true },
        ],
        banner: 'self.count += 1 写到了实例上',
      },
    ],
  },
  {
    id: 'nx-toys',
    title: '可变类属性陷阱',
    part: '类属性与实例属性',
    steps: [
      step(
        `class Cat:
    toys = []

    def __init__(self, name):
        self.name = name

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
cat1.toys.append("球")
print(cat1.toys)
print(cat2.toys)`,
        '两个实例共享同一个列表。',
        '类属性 toys 是一个列表对象。append 没有赋值新列表，只是修改那个共享对象。所以奶茶的玩具列表里也出现了球。',
        { output: "['球']\n['球']" },
      ),
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.toys = []

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
cat1.toys.append("球")
print(cat1.toys)
print(cat2.toys)`,
        '在初始化时各自创建列表，玩具就分开了。',
        'self.toys = [] 每次调用都新建一个列表，并放进当前实例。改 cat1 不会碰到 cat2。先预测再看输出。',
        { output: "['球']\n[]", ask: '哪一种写法里，两只猫的 toys 是同一个列表？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['toys →'], dashed: true },
          { id: 'lst', title: '同一个列表', lines: ['"球"'], hot: true },
          { id: 'c1', title: 'cat1', lines: ['没有自己的 toys'] },
          { id: 'c2', title: 'cat2', lines: ['没有自己的 toys'] },
        ],
        edges: [
          { from: 'cls', to: 'lst', hot: true },
          { from: 'c1', to: 'lst', label: '共享' },
          { from: 'c2', to: 'lst', label: '共享' },
        ],
      },
      {
        boxes: [
          { id: 'c1', title: 'cat1', lines: ['toys →'], hot: true },
          { id: 'l1', title: '列表 A', lines: ['"球"'], hot: true },
          { id: 'c2', title: 'cat2', lines: ['toys →'] },
          { id: 'l2', title: '列表 B', lines: ['（空）'] },
        ],
        edges: [
          { from: 'c1', to: 'l1', hot: true },
          { from: 'c2', to: 'l2' },
        ],
      },
    ],
  },
  {
    id: 'nx-alias',
    title: '对象赋值',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = cat1`,
        'cat2 = cat1 没有再创建一只猫。',
        '复习变量引用。赋值是让新名字指向已有对象。问学生现在有几只猫。预期：一只，两个名字。',
      ),
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = cat1
cat2.name = "奶茶"
print(cat1.name)
print(cat1 is cat2)`,
        '改 cat2.name，就是改那一只猫的名字。',
        '两个变量引用同一个实例。所以 cat1.name 也变成奶茶，is 的结果是 True。',
        { output: '奶茶\nTrue' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: '变量 cat1', lines: ['引用'] },
          { id: 'b', title: '变量 cat2', lines: ['引用'] },
          { id: 'o', title: '同一只猫', lines: ['name = "橘子"'], hot: true },
        ],
        edges: [
          { from: 'a', to: 'o', hot: true },
          { from: 'b', to: 'o', hot: true },
        ],
      },
      {
        boxes: [
          { id: 'a', title: '变量 cat1', lines: ['引用'] },
          { id: 'b', title: '变量 cat2', lines: ['引用'] },
          { id: 'o', title: '同一只猫', lines: ['name = "奶茶"'], hot: true, lineHot: 0 },
        ],
        edges: [
          { from: 'a', to: 'o' },
          { from: 'b', to: 'o', hot: true, label: '改的是这里' },
        ],
      },
    ],
  },
  {
    id: 'nx-arg',
    title: '对象作为函数参数',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")

def feed(pet):
    pet.hunger -= 20

feed(cat1)
print(cat1.hunger)`,
        '形参 pet 和 cat1 指向同一只猫。',
        '调用时，pet 被绑定到实参引用的那个实例。函数里改 pet.hunger，外面的 cat1 看得到。这和前面的 self 是同一件事：多一个名字指向同一个对象。',
        { output: '60' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'c', title: '变量 cat1', lines: ['实参'] },
          { id: 'p', title: '形参 pet', lines: ['调用时绑定'], hot: true },
          { id: 'o', title: '实例', lines: ['hunger = 60'], hot: true, lineHot: 0 },
        ],
        edges: [
          { from: 'c', to: 'o' },
          { from: 'p', to: 'o', hot: true, label: '同一个对象' },
        ],
      },
    ],
  },
  {
    id: 'nx-rebind',
    title: '修改对象与重新绑定变量',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")

def change(pet):
    pet.hunger = 30

change(cat1)
print(cat1.hunger, cat1.name)`,
        '改属性：外面的猫被改了。',
        'pet.hunger = 30 没有给 pet 换对象，只改了它指向的那只猫。',
        { output: '30 橘子' },
      ),
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")

def change(pet):
    pet = Cat("小白")

change(cat1)
print(cat1.name)`,
        '重新绑定形参：外面的变量不动。',
        'pet = Cat("小白") 只让局部名字 pet 指向新实例。cat1 仍指向原来的橘子。函数结束，局部绑定消失，小白不再被这个名字引用。',
        { output: '橘子' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'c', title: 'cat1', lines: ['引用'] },
          { id: 'p', title: 'pet', lines: ['引用'], hot: true },
          { id: 'o', title: '橘子', lines: ['hunger = 30'], hot: true },
        ],
        edges: [
          { from: 'c', to: 'o' },
          { from: 'p', to: 'o', hot: true },
        ],
      },
      {
        boxes: [
          { id: 'c', title: 'cat1', lines: ['仍指向橘子'] },
          { id: 'o', title: '橘子', lines: ['name = "橘子"', 'hunger = 80'] },
          { id: 'p', title: 'pet', lines: ['改指向'], hot: true },
          { id: 'n', title: '新实例 小白', lines: ['函数内新建'], hot: true },
        ],
        edges: [
          { from: 'c', to: 'o' },
          { from: 'p', to: 'n', hot: true },
        ],
      },
    ],
  },
  {
    id: 'nx-return',
    title: '对象作为函数返回值',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

def create_cat(name):
    cat = Cat(name)
    return cat

pet = create_cat("橘子")
print(pet.name)`,
        '局部变量消失，不表示对象消失。',
        '函数里的 cat 是局部名字。return 把这个名字所引用的对象交出去，外面的 pet 接住它。函数结束后局部绑定没有了，对象还在，因为 pet 仍引用它。',
        { output: '橘子' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'local', title: '函数内 cat', lines: ['绑定结束'], dashed: true },
          { id: 'pet', title: '外面的 pet', lines: ['接住返回值'], hot: true },
          { id: 'o', title: '实例', lines: ['name = "橘子"'], hot: true },
        ],
        edges: [
          { from: 'local', to: 'o', dashed: true },
          { from: 'pet', to: 'o', hot: true },
        ],
      },
    ],
  },
  {
    id: 'nx-roster',
    title: '使用容器管理对象',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

    def eat(self):
        self.hunger -= 20

cats = [Cat("橘子"), Cat("奶茶"), Cat("小白")]
for cat in cats:
    cat.eat()
print([cat.hunger for cat in cats])`,
        '列表保存的是三只猫的引用。',
        '循环变量 cat 依次指向列表里的不同对象。每一次 cat.eat() 改的是当前这只猫。三只猫的饥饿值都变成 60，它们仍是三个不同实例。',
        { output: '[60, 60, 60]' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'lst', title: '列表 cats', lines: ['[0]', '[1]', '[2]'] },
          { id: 'a', title: '橘子', lines: ['hunger = 60'], hot: true },
          { id: 'b', title: '奶茶', lines: ['hunger = 60'] },
          { id: 'c', title: '小白', lines: ['hunger = 60'] },
        ],
        edges: [
          { from: 'lst', to: 'a', label: 'cat 先到这里', hot: true },
          { from: 'lst', to: 'b' },
          { from: 'lst', to: 'c' },
        ],
        banner: '循环变量依次改引用，不新建猫',
      },
    ],
  },
  {
    id: 'nx-copy',
    title: '赋值、浅复制与深复制',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `import copy

class Cat:
    def __init__(self, name):
        self.name = name
        self.toys = ["球"]

cat1 = Cat("橘子")
cat2 = cat1
cat3 = copy.copy(cat1)
cat4 = copy.deepcopy(cat1)
cat1.toys.append("鱼")
print(cat2.toys)
print(cat3.toys)
print(cat4.toys)`,
        '先看结果，再对引用图。',
        '让学生先预测三个列表。然后解释：cat2 与 cat1 是同一个实例；cat3 是新实例，但 toys 仍指向原来的列表；cat4 是新实例，列表也是新的。',
        { output: "['球', '鱼']\n['球', '鱼']\n['球']", ask: '谁和橘子是同一只猫？谁只是共用玩具列表？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'o1', title: 'cat1 / cat2', lines: ['同一实例', 'toys →'], hot: true },
          { id: 'o3', title: 'cat3 浅复制', lines: ['新实例', 'toys →'] },
          { id: 'o4', title: 'cat4 深复制', lines: ['新实例', 'toys →'] },
          { id: 'l1', title: '列表', lines: ['球', '鱼'], hot: true },
          { id: 'l4', title: '另一列表', lines: ['球'] },
        ],
        edges: [
          { from: 'o1', to: 'l1', hot: true },
          { from: 'o3', to: 'l1', label: '仍是这个列表' },
          { from: 'o4', to: 'l4', label: '新列表' },
        ],
        banner: '深复制得到新的猫，和新的玩具列表',
      },
    ],
  },
  {
    id: 'nx-refdrill',
    title: '引用关系预测',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `import copy

class Cat:
    def __init__(self, name):
        self.name = name
        self.toys = ["球"]

a = Cat("橘子")
b = a
c = copy.copy(a)
d = copy.deepcopy(a)
b.name = "奶茶"
c.toys.append("鱼")
d.toys = ["逗猫棒"]`,
        '先预测 a.name、a.toys、c is a、d.toys。',
        '问四件事：a.name 是什么？a.toys 里有什么？c 是不是 a？d.toys 改成新列表后，a 的列表变不变？给学生时间，再进入下一步。',
        { ask: 'a.name、a.toys、c is a、d.toys' },
      ),
      step(
        `import copy

class Cat:
    def __init__(self, name):
        self.name = name
        self.toys = ["球"]

a = Cat("橘子")
b = a
c = copy.copy(a)
d = copy.deepcopy(a)
b.name = "奶茶"
c.toys.append("鱼")
d.toys = ["逗猫棒"]
print(a.name)
print(a.toys)
print(c is a)
print(d.toys)`,
        '对照预测。',
        'b 和 a 同一只，名字变成奶茶。浅复制的 c 与 a 共用列表，append 两边都看得到。d.toys = ... 是给 d 换了一个新列表，a 的列表不受影响。',
        { output: "奶茶\n['球', '鱼']\nFalse\n['逗猫棒']" },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'q', title: '预测', lines: ['a.name = ?', 'a.toys = ?', 'c is a = ?', 'd.toys = ?'] },
        ],
        banner: '先填这四项',
      },
      {
        boxes: [
          { id: 'a', title: 'a 与 b', lines: ['name = 奶茶', 'toys 与 c 共享'], hot: true },
          { id: 'c', title: 'c 浅复制', lines: ['另一只猫', '列表里有 球、鱼'] },
          { id: 'd', title: 'd 深复制', lines: ['toys 换成新列表', '逗猫棒'] },
        ],
      },
    ],
  },
  {
    id: 'nx-badstate',
    title: '对象状态失去约束',
    part: '封装与接口',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

cat = Cat("橘子")
cat.hunger = -500
cat.energy = 10000
print(cat.hunger, cat.energy)`,
        '语法允许，不表示状态合理。',
        '程序能跑，打印出负数饥饿和一万能量。问：如果饥饿值表示“还差多少才吃饱”，-500 还有意义吗？能改，不等于该这么改。',
        { output: '-500 10000', ask: '任何修改都合理吗？' },
      ),
    ],
    frames: [
      {
        boxes: [{ id: 'o', title: '实例', lines: ['hunger = -500', 'energy = 10000'], hot: true }],
        banner: '状态已经无法解释',
      },
    ],
  },
  {
    id: 'nx-eatmethod',
    title: '通过方法管理状态',
    part: '封装与接口',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

    def eat(self, amount):
        if amount < 0:
            raise ValueError("喂食量不能为负数")
        self.hunger = max(0, self.hunger - amount)

cat = Cat("橘子")
cat.eat(30)
print(cat.hunger)
cat.eat(100)
print(cat.hunger)`,
        '规则放进方法：不能喂负数，饥饿值不低于 0。',
        '外部还是可以写 cat.hunger = -1，所以这还不是访问限制。这一步先把“怎样改才合法”集中到一个地方。',
        { output: '50\n0' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'm', title: '方法 eat', lines: ['检查 amount', '再改 hunger'], dashed: true, hot: true },
          { id: 'o', title: '实例', lines: ['hunger 经方法更新'] },
        ],
        edges: [{ from: 'm', to: 'o', label: '只按规则改', hot: true }],
      },
    ],
  },
  {
    id: 'nx-encap',
    title: '封装',
    part: '封装与接口',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

    def eat(self, amount):
        self.hunger = max(0, self.hunger - amount)

cat = Cat("橘子")
cat.eat(20)
print(cat.hunger)`,
        '外部只调用吃，不自己拼饥饿公式。',
        '画三层：外部调用、对外接口、内部状态。封装是把数据和行为放在一起，并约定外面该用什么。它不是“把代码放进 class 就结束了”。',
        { focus: 10, output: '60' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'out', title: '外部调用', lines: ['cat.eat(20)'] },
          { id: 'api', title: '接口', lines: ['eat(amount)'], hot: true },
          { id: 'inn', title: '内部状态', lines: ['hunger 怎样变化'], dashed: true },
        ],
        edges: [
          { from: 'out', to: 'api', hot: true },
          { from: 'api', to: 'inn' },
        ],
        banner: '隐藏的是变化规则，留下的是能用的操作',
      },
    ],
  },
  {
    id: 'nx-single',
    title: '单下划线属性',
    part: '封装与接口',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self._hunger = 80

cat = Cat("橘子")
print(cat._hunger)
cat._hunger = 10
print(cat._hunger)`,
        '单下划线是约定：这是内部数据。',
        '外面仍然读得到、也改得了。它不会报错。下划线是给读代码的人看的，不是访问锁。',
        { output: '80\n10' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'o', title: '实例', lines: ['_hunger = 10'], hot: true },
          { id: 'n', title: '约定', lines: ['请通过方法修改', '语法并不阻止'] },
        ],
      },
    ],
  },
  {
    id: 'nx-double',
    title: '双下划线属性',
    part: '封装与接口',
    steps: [
      step(
        `class Cat:
    def __init__(self):
        self.__hunger = 80

cat = Cat()
print(vars(cat))`,
        '名字被改写成 _Cat__hunger。',
        '这是类内部的名称改写，避免子类无意覆盖。它不是“绝对私有”。用改写后的名字仍然可以访问。不要把它讲成安全边界。',
        { output: "{'_Cat__hunger': 80}" },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'src', title: '写下的名字', lines: ['self.__hunger'] },
          { id: 'o', title: '实例字典', lines: ['_Cat__hunger = 80'], hot: true },
        ],
        edges: [{ from: 'src', to: 'o', label: '名称改写', hot: true }],
      },
    ],
  },
  {
    id: 'nx-getter',
    title: 'getter 与 setter',
    part: '封装与接口',
    steps: [
      step(
        `class Cat:
    def __init__(self):
        self._hunger = 80

    def get_hunger(self):
        return self._hunger

    def set_hunger(self, value):
        if not 0 <= value <= 100:
            raise ValueError("饥饿值超出范围")
        self._hunger = value

cat = Cat()
cat.set_hunger(40)
print(cat.get_hunger())`,
        '读写都走方法，检查放在 setter 里。',
        '这样合法。接着问：调用处变成 get、set，读起来比 cat.hunger 长。能不能检查的同时，仍用属性那种写法？下一页就是这件事。',
        { output: '40', ask: '怎样保留 cat.hunger = 40 这种写法？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'call', title: '调用', lines: ['set_hunger(40)', 'get_hunger()'], hot: true },
          { id: 'o', title: '实例', lines: ['_hunger = 40'] },
        ],
      },
    ],
  },
  {
    id: 'nx-property',
    title: '用 property 检查赋值',
    part: '封装与接口',
    mode: 'property',
    steps: [
      step(
        `class Cat:
    def __init__(self):
        self._hunger = 80

    @property
    def hunger(self):
        return self._hunger

    @hunger.setter
    def hunger(self, value):
        if not 0 <= value <= 100:
            raise ValueError("饥饿值超出范围")
        self._hunger = value

cat = Cat()
cat.hunger = 40
print(cat.hunger)`,
        '赋值会进入 setter。右侧可以改不同的值。',
        '学生输入 40：条件通过，_hunger 改变。输入 -5 或 150：抛出 ValueError，原值保留。输入不是在绕过方法，而是属性写法触发了方法。',
        { output: '40' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'set', title: 'hunger.setter', lines: ['检查 0 到 100', '通过才写入'], dashed: true, hot: true },
          { id: 'o', title: '实例', lines: ['_hunger = 80'] },
        ],
        edges: [{ from: 'set', to: 'o', label: 'cat.hunger = ...' }],
      },
    ],
  },
  {
    id: 'nx-encsum',
    title: '三种写法怎么选',
    part: '封装与接口',
    steps: [
      step(
        `# 普通属性：cat.hunger = 80
# 方法：cat.eat(20)
# 单下划线：内部约定
# 双下划线：名称改写
# property：赋值时检查`,
        '不是每个属性都要藏起来。',
        '让学生选：名字要不要 setter？通常不要，改名没有危险范围。饥饿值若有合法区间，方法或 property 更合适。问一句错法：双下划线是为了让别人绝对读不到。预期纠正：只是改名，仍可访问。',
        { ask: '名字、饥饿值、玩具列表，哪个更需要检查？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: '直接属性', lines: ['名字'] },
          { id: 'b', title: '方法', lines: ['eat'] },
          { id: 'c', title: 'property', lines: ['有范围的饥饿值'], hot: true },
        ],
        banner: '按数据会不会进入非法状态来选',
      },
    ],
  },
  {
    id: 'nx-needcls',
    title: '所有方法都需要 self 吗？',
    part: '类方法与静态方法',
    steps: [
      step(
        `class Cat:
    count = 0

    def __init__(self, name):
        self.name = name
        Cat.count += 1

print(Cat.count)`,
        '查一共创建了几只猫，并不需要某一只猫。',
        'eat 必须知道改哪一只。计数已经在类上。如果写成必须先 new 一只猫才能问数量，这个要求是多余的。',
        { ask: '读 count 时，self 指向谁才合理？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['count'], dashed: true, hot: true },
          { id: 'o', title: '某一只猫', lines: ['这份查询用不到'] },
        ],
      },
    ],
  },
  {
    id: 'nx-classmethod',
    title: '类方法',
    part: '类方法与静态方法',
    steps: [
      step(
        `class Cat:
    count = 0

    def __init__(self, name):
        self.name = name
        Cat.count += 1

    @classmethod
    def get_count(cls):
        return cls.count

Cat("橘子")
print(Cat.get_count())`,
        '调用类方法时，cls 绑定到这个类。',
        'Cat.get_count() 不会传入某一只猫。cls 就是 Cat，所以 cls.count 读到类属性。也可以用实例调用，传入的仍然是它的类，不是实例。',
        { output: '1' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'call', title: 'Cat.get_count()', lines: ['没有实例参数'] },
          { id: 'cls', title: 'cls', lines: ['绑定到类 Cat'], hot: true },
        ],
        edges: [{ from: 'call', to: 'cls', hot: true, label: '自动传入类' }],
      },
    ],
  },
  {
    id: 'nx-selfcls',
    title: 'self 与 cls',
    part: '类方法与静态方法',
    steps: [
      step(
        `class Cat:
    count = 2

    def eat(self):
        self.hunger = 60

    @classmethod
    def get_count(cls):
        return cls.count

cat = Cat()
cat.hunger = 80
cat.eat()`,
        '实例方法：self 是这只猫。',
        '对照调用。eat 的第一个参数由实例自动填上。',
      ),
      step(
        `class Cat:
    count = 2

    def eat(self):
        self.hunger = 60

    @classmethod
    def get_count(cls):
        return cls.count

print(Cat.get_count())`,
        '类方法：cls 是类，不是某一只猫。',
        '两张图并排记：self 沿实例走，cls 沿类走。不要把 cls 理解成“当前对象的别名”。',
        { output: '2' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'm', title: 'eat', lines: ['self'], hot: true },
          { id: 'o', title: '实例 cat', lines: ['hunger'], hot: true },
        ],
        edges: [{ from: 'm', to: 'o', label: 'self', hot: true }],
      },
      {
        boxes: [
          { id: 'm', title: 'get_count', lines: ['cls'], hot: true },
          { id: 'c', title: '类 Cat', lines: ['count = 2'], dashed: true, hot: true },
        ],
        edges: [{ from: 'm', to: 'c', label: 'cls', hot: true }],
      },
    ],
  },
  {
    id: 'nx-fromstr',
    title: '从字符串创建对象',
    part: '类方法与静态方法',
    steps: [
      step(
        `class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    @classmethod
    def from_string(cls, data):
        name, hunger = data.split(",")
        return cls(name, int(hunger))

cat = Cat.from_string("橘子,80")
print(cat.name, cat.hunger)`,
        '从一行文本造出一只猫。',
        '普通写法是调用者自己拆字符串再 Cat(...)。from_string 把拆分放进类，返回新实例。cls(...) 在这里就是 Cat(...)。若以后有子类调用，cls 会是那个子类。',
        { output: '橘子 80' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 's', title: '字符串', lines: ['"橘子,80"'] },
          { id: 'm', title: 'from_string', lines: ['拆开', 'cls(...)'], hot: true },
          { id: 'o', title: '新实例', lines: ['name', 'hunger'], hot: true },
        ],
        edges: [
          { from: 's', to: 'm' },
          { from: 'm', to: 'o', hot: true, label: '返回' },
        ],
      },
    ],
  },
  {
    id: 'nx-static',
    title: '静态方法',
    part: '类方法与静态方法',
    steps: [
      step(
        `class Cat:
    @staticmethod
    def valid_hunger(value):
        return 0 <= value <= 100

print(Cat.valid_hunger(80))
print(Cat.valid_hunger(-1))`,
        '不自动接收实例，也不接收类。',
        '它和写在类外面的函数几乎一样。放进类里，是因为这个判断属于“饥饿值”这组规则，调用时用 Cat.valid_hunger 能看出归属。不要用它去读 self 或 cls。',
        { output: 'True\nFalse' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'f', title: 'valid_hunger', lines: ['只有 value'], hot: true },
          { id: 'no', title: '不会绑定', lines: ['没有 self', '没有 cls'] },
        ],
        edges: [{ from: 'f', to: 'no', dashed: true, label: '不自动传入' }],
      },
    ],
  },
  {
    id: 'nx-choose',
    title: '三种方法的对比与选择',
    part: '类方法与静态方法',
    steps: [
      step(
        `# 喂这只猫 → 实例方法 eat(self)
# 统计猫的数量 → 类方法 get_count(cls)
# 判断一个数是否在 0 到 100 → 静态方法`,
        '先看功能依赖什么数据。',
        '课堂三问。1 让当前这只猫睡觉：要实例，用实例方法。2 从 "名字,饥饿" 创建：要类来构造，用类方法。3 判断能量值合不合法、且不读猫的数据：静态方法或普通函数都可以，放在类中只是为了归类。',
        { ask: '“给所有猫的上限加 10”更接近哪一种？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: '实例方法', lines: ['绑定实例', '改这只猫'] },
          { id: 'b', title: '类方法', lines: ['绑定类', '读或造类一级的数据'], hot: true },
          { id: 'c', title: '静态方法', lines: ['不绑定', '只处理传入的值'] },
        ],
      },
    ],
  },
  {
    id: 'nx-player',
    title: '从宠物扩展到玩家',
    part: '对象组合',
    steps: [
      step(
        `class Player:
    def __init__(self, name):
        self.name = name

class Cat:
    def __init__(self, name):
        self.name = name

player = Player("小明")
cat = Cat("橘子")`,
        '玩家和猫是两种对象。',
        '到这里一只猫自己的行为已经够用。新需求是：一个人可以带猫。先别继承。问学生是“玩家是一种猫”还是“玩家拥有猫”。预期是拥有。',
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: '玩家 小明', lines: ['name'], hot: true },
          { id: 'c', title: '猫 橘子', lines: ['name'] },
        ],
        edges: [{ from: 'p', to: 'c', label: '可以拥有', dashed: true }],
        banner: '两个对象，关系还没写进属性',
      },
    ],
  },
  {
    id: 'nx-dot',
    title: '属性可以引用其他对象',
    part: '对象组合',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

    def eat(self):
        self.hunger -= 20

class Player:
    def __init__(self, name, pet):
        self.name = name
        self.pet = pet

cat = Cat("橘子")
player = Player("小明", cat)
print(player.pet.name)
player.pet.eat()
print(player.pet.hunger)`,
        '连续点号：先找到玩家，再找到他的宠物，再调用。',
        'player.pet 的值是猫这个对象，不是字符串。player.pet.name 是在那个对象上读 name。player.pet.eat() 的 self 是这只猫，不是玩家。',
        { output: '橘子\n60' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: '玩家', lines: ['name = 小明', 'pet →'], hot: true },
          { id: 'c', title: '猫', lines: ['name = 橘子', 'hunger = 60'], hot: true },
        ],
        edges: [{ from: 'p', to: 'c', hot: true, label: 'player.pet' }],
      },
    ],
  },
  {
    id: 'nx-adopt',
    title: '一个玩家拥有多个宠物',
    part: '对象组合',
    steps: [
      step(
        `class Player:
    def __init__(self, name):
        self.name = name
        self.pets = []

    def adopt(self, pet):
        self.pets.append(pet)

class Cat:
    def __init__(self, name):
        self.name = name

player = Player("小明")
player.adopt(Cat("橘子"))
player.adopt(Cat("奶茶"))
print(len(player.pets))
print(player.pets[0].name)`,
        '列表里新增的是对象引用。',
        '每点一次领养，列表多一个槽，槽指向一只已经存在或刚创建的宠物。玩家不把猫的名字抄成自己的字符串列表，否则就丢了猫的行为。',
        { output: '2\n橘子' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: '玩家.pets', lines: ['[0] →', '[1] →'], hot: true },
          { id: 'a', title: '橘子', lines: ['Cat'] },
          { id: 'b', title: '奶茶', lines: ['Cat'] },
        ],
        edges: [
          { from: 'p', to: 'a', hot: true, label: '[0]' },
          { from: 'p', to: 'b', label: '[1]' },
        ],
      },
    ],
  },
  {
    id: 'nx-feedall',
    title: '多个对象协作',
    part: '对象组合',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

    def eat(self):
        self.hunger -= 20

class Player:
    def __init__(self, name):
        self.name = name
        self.pets = []

    def adopt(self, pet):
        self.pets.append(pet)

    def feed_all(self):
        for pet in self.pets:
            pet.eat()

player = Player("小明")
player.adopt(Cat("橘子"))
player.adopt(Cat("奶茶"))
player.feed_all()
print([pet.hunger for pet in player.pets])`,
        '玩家负责遍历，每只宠物负责自己吃。',
        '逐步看循环：feed_all 的 self 是玩家；pet.eat 的 self 换成当前那只宠物。职责不要写反：玩家不直接减饥饿值。',
        { output: '[60, 60]' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: 'Player.feed_all', lines: ['管理：逐个调用'], hot: true },
          { id: 'a', title: '橘子.eat', lines: ['hunger 80→60'], hot: true },
          { id: 'b', title: '奶茶.eat', lines: ['hunger 80→60'] },
        ],
        edges: [
          { from: 'p', to: 'a', hot: true, label: 'eat' },
          { from: 'p', to: 'b', label: 'eat' },
        ],
      },
    ],
  },
  {
    id: 'nx-compose',
    title: '对象组合',
    part: '对象组合',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.hunger = 80

    def eat(self):
        self.hunger -= 20

class Player:
    def __init__(self):
        self.pets = []

player = Player()
player.pets.append(Cat("橘子"))
player.pets[0].eat()
print(player.pets[0].hunger)`,
        '复杂系统来自对象引用和互相调用。',
        '这里的“组合”是广义的：一个对象的属性引用另一个对象，并由方法协作。不必把每条箭头都叫成 UML 里严格的组合。下一模块才会遇到“猫是一种宠物”。',
        { focus: 14, output: '60' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: '玩家', lines: ['持有宠物列表'] },
          { id: 'c', title: '宠物', lines: ['管自己的饥饿和能量'], hot: true },
        ],
        edges: [{ from: 'p', to: 'c', label: '引用 + 调用' }],
        banner: '有什么，就用属性指向它',
      },
    ],
  },
  {
    id: 'nx-dup',
    title: '猫和狗出现共同代码',
    part: '继承与方法重写',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def sleep(self):
        self.energy = min(100, self.energy + 30)

class Dog:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def sleep(self):
        self.energy = min(100, self.energy + 30)`,
        '两段初始化、两段睡觉，几乎相同。',
        '并排看。名字、饥饿、能量、睡觉都一样。猫稍后有 play，狗有 walk，那些先别合并。问：相同部分复制两份，改睡觉规则要改几处？',
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'c', title: 'Cat', lines: ['name, hunger, energy', 'sleep'], dashed: true },
          { id: 'd', title: 'Dog', lines: ['name, hunger, energy', 'sleep'], dashed: true, hot: true },
        ],
        banner: '相同实现写了两遍',
      },
    ],
  },
  {
    id: 'nx-extract',
    title: '抽象共同特征',
    part: '继承与方法重写',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def sleep(self):
        self.energy = min(100, self.energy + 30)

class Cat(Pet):
    def play(self):
        self.energy = max(0, self.energy - 10)

class Dog(Pet):
    def walk(self):
        self.energy = max(0, self.energy - 30)`,
        '共同部分收到 Pet，特有行为留在猫和狗。',
        '这是我们在改设计。Pet 不是运行时从猫里自动抽出来的。play 仍只属于猫，walk 仍只属于狗。',
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: 'Pet', lines: ['__init__', 'sleep'], dashed: true, hot: true },
          { id: 'c', title: 'Cat', lines: ['play'] },
          { id: 'd', title: 'Dog', lines: ['walk'] },
        ],
        edges: [
          { from: 'c', to: 'p', label: '共同部分' },
          { from: 'd', to: 'p' },
        ],
      },
    ],
  },
  {
    id: 'nx-inherit',
    title: '定义继承关系',
    part: '继承与方法重写',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def sleep(self):
        self.energy = min(100, self.energy + 30)

class Cat(Pet):
    def play(self):
        self.energy = max(0, self.energy - 10)

class Dog(Pet):
    def walk(self):
        self.energy = max(0, self.energy - 30)

cat = Cat("橘子")
print(cat.name, cat.hunger)`,
        'Cat(Pet) 表示猫这种宠物。',
        'Pet 是父类，Cat、Dog 是子类。括号里写父类名。创建猫时，虽然 Cat 没写 __init__，仍会用到 Pet 的初始化。下一页专门看方法从哪来。',
        { output: '橘子 80' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: '父类 Pet', lines: ['__init__', 'sleep'], dashed: true },
          { id: 'c', title: '子类 Cat', lines: ['play'], hot: true },
          { id: 'd', title: '子类 Dog', lines: ['walk'] },
        ],
        edges: [
          { from: 'c', to: 'p', hot: true },
          { from: 'd', to: 'p' },
        ],
      },
    ],
  },
  {
    id: 'nx-usesleep',
    title: '子类使用父类方法',
    part: '继承与方法重写',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def sleep(self):
        self.energy = min(100, self.energy + 30)

class Cat(Pet):
    def play(self):
        self.energy = max(0, self.energy - 10)

cat = Cat("橘子")
cat.sleep()
print(cat.energy)`,
        'Cat 里没有 sleep，调用仍然成功。',
        '能量从 60 变成 90。方法没有被复制进 Cat 的源代码。调用时才去找。',
        { output: '90' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'o', title: '实例 橘子', lines: ['energy = 90'], hot: true },
          { id: 'c', title: '类 Cat', lines: ['只有 play'], dashed: true },
          { id: 'p', title: '类 Pet', lines: ['sleep'], dashed: true, hot: true },
        ],
        edges: [{ from: 'o', to: 'p', label: 'sleep 在这里', hot: true }],
      },
    ],
  },
  {
    id: 'nx-mro',
    title: '继承中的方法查找',
    part: '继承与方法重写',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def sleep(self):
        self.energy = min(100, self.energy + 30)

class Cat(Pet):
    def play(self):
        self.energy = max(0, self.energy - 10)

cat = Cat("橘子")
cat.sleep()
print(cat.energy)`,
        '从实例出发。',
        '当前实例是橘子。方法不存放在实例里。',
        { focus: 15 },
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def sleep(self):
        self.energy = min(100, self.energy + 30)

class Cat(Pet):
    def play(self):
        self.energy = max(0, self.energy - 10)

cat = Cat("橘子")
cat.sleep()
print(cat.energy)`,
        'Cat 中没有 sleep。',
        '子类没有这份定义，继续往父类。不是失败。',
        { focus: 15 },
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def sleep(self):
        self.energy = min(100, self.energy + 30)

class Cat(Pet):
    def play(self):
        self.energy = max(0, self.energy - 10)

cat = Cat("橘子")
cat.sleep()
print(cat.energy)`,
        '在 Pet 找到 sleep，并把这只猫绑成 self。',
        '强调没有发生复制。以后改 Pet.sleep，猫调用到的就是改过的那一个方法。self 仍是这只猫，所以能量写在猫的实例上。',
        { focus: 15, output: '90' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'o', title: '实例', lines: ['橘子'], hot: true },
          { id: 'c', title: 'Cat', lines: ['play'], dashed: true },
          { id: 'p', title: 'Pet', lines: ['sleep'], dashed: true },
        ],
        edges: [{ from: 'o', to: 'c', label: '1 实例的类', hot: true }],
      },
      {
        boxes: [
          { id: 'o', title: '实例', lines: ['橘子'] },
          { id: 'c', title: 'Cat', lines: ['没有 sleep'], dashed: true, hot: true },
          { id: 'p', title: 'Pet', lines: ['sleep'], dashed: true },
        ],
        edges: [{ from: 'c', to: 'p', label: '2 父类', hot: true }],
      },
      {
        boxes: [
          { id: 'o', title: '实例', lines: ['self 就是它'], hot: true },
          { id: 'p', title: 'Pet.sleep', lines: ['找到'], dashed: true, hot: true },
        ],
        edges: [{ from: 'p', to: 'o', label: '绑定当前实例', hot: true }],
        banner: '继承不是把方法抄进子类',
      },
    ],
  },
  {
    id: 'nx-diffeat',
    title: '子类需要不同的行为',
    part: '继承与方法重写',
    steps: [
      step(
        `class Pet:
    def eat(self):
        self.hunger = max(0, self.hunger - 20)`,
        '如果都叫 eat，规则却不同，怎么办？',
        '猫每吃一次饥饿减 20，狗减 30。调用的人希望都写 pet.eat()。问：再写一个 dog_eat 行不行？行，但列表里一键喂食时又要分支。先把问题留下。',
        { ask: '怎样保留同一个方法名，又执行不同规则？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'c', title: '猫的规则', lines: ['hunger - 20'] },
          { id: 'd', title: '狗的规则', lines: ['hunger - 30'], hot: true },
        ],
        banner: '调用都写成 eat()',
      },
    ],
  },
  {
    id: 'nx-override',
    title: '方法重写',
    part: '继承与方法重写',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

    def eat(self):
        self.hunger = max(0, self.hunger - 20)

class Dog(Pet):
    def eat(self):
        self.hunger = max(0, self.hunger - 30)

class Cat(Pet):
    pass

cat = Cat("橘子")
dog = Dog("旺财")
cat.eat()
dog.eat()
print(cat.hunger, dog.hunger)`,
        '子类定义同名方法后，查找先命中子类。',
        '猫没有重写，用 Pet.eat，80 变 60。狗的查找在 Dog 就停了，80 变 50。父类方法仍在，只是这次没被用到。',
        { output: '60 50' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cat', title: '猫的查找', lines: ['Cat 没有 eat', '用 Pet.eat', '60'], hot: true },
          { id: 'dog', title: '狗的查找', lines: ['Dog.eat 命中', '50'], hot: true },
        ],
        banner: '同名方法覆盖的是查找结果，不是删掉父类',
      },
    ],
  },
  {
    id: 'nx-subinit',
    title: '子类初始化问题',
    part: '继承与方法重写',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

class Dog(Pet):
    def __init__(self, name, breed):
        self.breed = breed

dog = Dog("旺财", "柯基")
print(dog.breed)
print(hasattr(dog, "name"))`,
        'breed 有，name 没有。',
        '子类一旦自己写了 __init__，创建对象时调用的就是这一份，父类的 __init__ 不会额外自动再跑。hasattr 为 False。若改成 print(dog.name)，就是 AttributeError。',
        { output: '柯基\nFalse', ask: 'dog.name 能读到吗？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'o', title: 'Dog 实例', lines: ['breed = 柯基', '没有 name'], hot: true },
          { id: 'p', title: 'Pet.__init__', lines: ['这次没有执行'], dashed: true },
        ],
        banner: '不会自动再调用父类初始化',
      },
    ],
  },
  {
    id: 'nx-super',
    title: 'super()',
    part: '继承与方法重写',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

class Dog(Pet):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed

dog = Dog("旺财", "柯基")
print(dog.name, dog.breed, dog.hunger)`,
        '只有一只狗。两个初始化方法里的 self 都是它。',
        '先进入 Dog.__init__。super().__init__(name) 按父类找到 Pet.__init__，self 仍是这只狗，于是写入 name 和 hunger。回到 Dog.__init__ 再写 breed。单继承下可以先这样理解；super 实际遵循方法解析顺序。',
        { output: '旺财 柯基 80' },
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

class Dog(Pet):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed

dog = Dog("旺财", "柯基")
print(dog.name, dog.breed, dog.hunger)`,
        '调用栈：Dog.__init__ → Pet.__init__ → 回到 Dog.__init__。',
        '不要理解成创建了两只动物。Pet.__init__ 没有做 Dog(...)。它只是函数，操作传入的那个 self。',
        { focus: 8, output: '旺财 柯基 80' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'o', title: '唯一的 Dog 实例', lines: ['正在初始化'], hot: true },
          { id: 'd', title: 'Dog.__init__', lines: ['self 指向它'], dashed: true, hot: true },
          { id: 'p', title: 'Pet.__init__', lines: ['同一个 self'], dashed: true },
        ],
        edges: [{ from: 'd', to: 'o', hot: true }, { from: 'p', to: 'o' }],
      },
      {
        boxes: [
          { id: 'o', title: '这只狗', lines: ['name = 旺财', 'hunger = 80', 'breed = 柯基'], hot: true },
          { id: 'd', title: 'Dog.__init__', lines: ['写 breed'], hot: true },
          { id: 'p', title: 'Pet.__init__', lines: ['已写 name、hunger'] },
        ],
        edges: [{ from: 'p', to: 'o' }, { from: 'd', to: 'o', hot: true, label: '返回后继续' }],
      },
    ],
  },
  {
    id: 'nx-isorhas',
    title: '继承还是组合？',
    part: '继承与方法重写',
    steps: [
      step(
        `# 猫是一种宠物 → 继承
# 玩家拥有宠物 → 组合
# 只是两段代码长得像 → 先不要继承`,
        '先问是不是“是一种”。',
        '三个判断：猫是宠物，用继承。玩家拥有宠物，用属性引用。电量和宠物都有“数值减少”，不能因此让宠物继承电池。重复代码可以抽函数，不必抽父子类。',
        { ask: '背包里装着宠物，背包要继承宠物吗？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'is', title: 'is-a', lines: ['Cat → Pet'], hot: true },
          { id: 'has', title: 'has-a', lines: ['Player → pets'] },
        ],
      },
    ],
  },
  {
    id: 'nx-mix',
    title: '玩家拥有不同类型的宠物',
    part: '多态与鸭子类型',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name

class Dog:
    def __init__(self, name):
        self.name = name

pets = [
    Cat("橘子"),
    Dog("旺财"),
    Cat("奶茶"),
]
print([type(pet).__name__ for pet in pets])`,
        '一个列表里有猫也有狗。',
        '需求是一键喂食。学生会想写 if。先把列表关系看清：三项都是宠物实例，类型并不相同。',
        { focusLines: [10, 11, 12, 13], output: "['Cat', 'Dog', 'Cat']" },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'l', title: 'pets', lines: ['[0]', '[1]', '[2]'] },
          { id: 'a', title: 'Cat 橘子', lines: ['eat'] },
          { id: 'b', title: 'Dog 旺财', lines: ['eat'], hot: true },
          { id: 'c', title: 'Cat 奶茶', lines: ['eat'] },
        ],
        edges: [
          { from: 'l', to: 'a' },
          { from: 'l', to: 'b', hot: true },
          { from: 'l', to: 'c' },
        ],
      },
    ],
  },
  {
    id: 'nx-iftype',
    title: '是否需要判断对象类型？',
    part: '多态与鸭子类型',
    steps: [
      step(
        `def feed_all(pets):
    for pet in pets:
        if type(pet) is Cat:
            pet.eat()
        elif type(pet) is Dog:
            pet.eat()`,
        '两个分支里的调用其实一样。',
        '让学生圈出 if 和 elif 里面的语句。都是 pet.eat()。类型判断没有贡献不同的代码，只是在重复。新动物来了还得再加分支。',
        { ask: '分支里的语句有什么不同？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: 'Cat 分支', lines: ['if type is Cat'], hot: true },
          { id: 'b', title: 'Dog 分支', lines: ['elif type is Dog'], hot: true },
          { id: 'call', title: '实际执行', lines: ['pet.eat()'], hot: true },
        ],
        edges: [
          { from: 'a', to: 'call', hot: true, label: '同一句' },
          { from: 'b', to: 'call', label: '同一句' },
        ],
        banner: '判断了类型，调用却相同',
      },
    ],
  },
  {
    id: 'nx-onecall',
    title: '同一种调用，不同的行为',
    part: '多态与鸭子类型',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

    def eat(self):
        self.hunger -= 20

class Cat(Pet):
    pass

class Dog(Pet):
    def eat(self):
        self.hunger -= 30

pets = [Cat("橘子"), Dog("旺财"), Cat("奶茶")]
for pet in pets:
    pet.eat()
print([pet.hunger for pet in pets])`,
        '同一句 pet.eat()，猫减 20，狗减 30。',
        '循环变量依次引用不同实例。查找按各自的类走。输出 60、50、60。调用点不写动物名字。',
        { output: '[60, 50, 60]' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'call', title: 'pet.eat()', lines: ['语句不变'], hot: true },
          { id: 'cat', title: '当前是猫', lines: ['Pet.eat', '-20'] },
          { id: 'dog', title: '下一只是狗', lines: ['Dog.eat', '-30'], hot: true },
        ],
        edges: [
          { from: 'call', to: 'cat', label: '猫' },
          { from: 'call', to: 'dog', hot: true, label: '狗，当前' },
        ],
      },
    ],
  },
  {
    id: 'nx-rabbit',
    title: '多态的价值',
    part: '多态与鸭子类型',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

    def eat(self):
        self.hunger -= 20

class Cat(Pet):
    pass

class Dog(Pet):
    def eat(self):
        self.hunger -= 30

class Rabbit(Pet):
    def eat(self):
        self.hunger -= 10

def feed_all(pets):
    for pet in pets:
        pet.eat()

pets = [Cat("橘子"), Dog("旺财"), Rabbit("雪球")]
feed_all(pets)
print([pet.hunger for pet in pets])`,
        '增加兔子，喂食函数一个字都不用改。',
        '前提是兔子也提供 eat，并且语义是“进食、降低饥饿”。如果兔子的 eat 表示别的事，调用仍能跑，但系统的意思就错了。',
        { focusLines: [16, 17], output: '[60, 50, 70]' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'f', title: 'feed_all', lines: ['只写 pet.eat()'], hot: true },
          { id: 'r', title: '新的 Rabbit', lines: ['eat -10'] },
        ],
        edges: [{ from: 'f', to: 'r', label: '原函数可处理' }],
      },
    ],
  },
  {
    id: 'nx-duck',
    title: '鸭子类型',
    part: '多态与鸭子类型',
    steps: [
      step(
        `class EmailNotifier:
    def send(self, message):
        print("邮件通知：", message)

class AppNotifier:
    def send(self, message):
        print("应用通知：", message)

def notify(notifier, message):
    notifier.send(message)

notify(EmailNotifier(), "该喂食了")
notify(AppNotifier(), "该喂食了")`,
        '统一调用不依赖它们有同一个父类。',
        '这两个通知器没有共同的自定义父类。notify 只要求对象有 send(message)，并且真的是在“发出这条消息”。名字相同但意思不同，就不能塞进这个函数。',
        { output: '邮件通知： 该喂食了\n应用通知： 该喂食了' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'n', title: 'notify', lines: ['notifier.send'], hot: true },
          { id: 'e', title: '邮件', lines: ['send'] },
          { id: 'a', title: '应用', lines: ['send'] },
        ],
        edges: [
          { from: 'n', to: 'e', label: 'send' },
          { from: 'n', to: 'a', hot: true, label: 'send' },
        ],
        banner: '调用 send，不要求同一个父类',
      },
    ],
  },
  {
    id: 'nx-len',
    title: '重新认识 Python 内置操作',
    part: '多态与鸭子类型',
    steps: [
      step(
        `print(len("hello"))
print(len([10, 20, 30]))
print(len({"name": "橘子"}))`,
        '同一个 len，字符串、列表、字典都能用。',
        '前面已经学过这些类型。len 并不知道每一种类型的内部结构，它要求对象按约定提供长度。下一模块看自定义类型怎样接上这种约定。',
        { output: '5\n3\n1' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'l', title: 'len(obj)', lines: ['内置操作'], hot: true },
          { id: 'a', title: 'str', lines: ['5'] },
          { id: 'b', title: 'list', lines: ['3'] },
          { id: 'c', title: 'dict', lines: ['1'] },
        ],
        edges: [
          { from: 'l', to: 'a' },
          { from: 'l', to: 'b' },
          { from: 'l', to: 'c' },
        ],
      },
    ],
  },
  {
    id: 'nx-print',
    title: '打印自定义对象',
    part: '特殊方法',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat = Cat("橘子")
print(cat)`,
        '默认打印看不出这是哪只猫。',
        '输出类似 <__main__.Cat object at 0x...>。对调试不友好。问：print 要显示名字和饥饿值，应该改 print，还是让对象自己说明自己？',
        { ask: '怎样让打印结果可读？' },
      ),
    ],
    frames: [
      {
        boxes: [{ id: 'o', title: 'print(cat)', lines: ['默认只有类型和地址'], hot: true }],
      },
    ],
  },
  {
    id: 'nx-str',
    title: '__str__',
    part: '特殊方法',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

    def __str__(self):
        return f"{self.name}，饥饿值：{self.hunger}"

cat = Cat("橘子")
print(cat)`,
        'print 使用对象的字符串表示。',
        'print 要字符串时会调用 __str__。返回值是我们写的那一句。这只是显示，没有改 hunger。',
        { output: '橘子，饥饿值：80' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: 'print', lines: ['需要字符串'], hot: true },
          { id: 's', title: '__str__', lines: ['返回说明文字'], hot: true },
        ],
        edges: [{ from: 'p', to: 's', hot: true, label: '调用' }],
      },
    ],
  },
  {
    id: 'nx-lenm',
    title: '__len__',
    part: '特殊方法',
    steps: [
      step(
        `class PetCollection:
    def __init__(self):
        self.pets = []

    def add(self, pet):
        self.pets.append(pet)

    def __len__(self):
        return len(self.pets)

box = PetCollection()
box.add("橘子")
box.add("旺财")
print(len(box))`,
        'len(box) 调用 __len__。',
        '集合的长度自然就是宠物个数。__len__ 里再交给列表的 len。这样自定义容器接上了内置函数。',
        { output: '2' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'l', title: 'len(box)', lines: ['内置函数'], hot: true },
          { id: 'o', title: 'PetCollection', lines: ['__len__ → 2'], hot: true },
        ],
        edges: [{ from: 'l', to: 'o', hot: true }],
      },
    ],
  },
  {
    id: 'nx-is',
    title: '对象身份与对象相等',
    part: '特殊方法',
    steps: [
      step(
        `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p1 = Point(2, 3)
p2 = Point(2, 3)
print(p1 is p2)
print(p1 == p2)`,
        '两个点坐标相同，却不是同一个对象。',
        'is 问身份，结果 False。没有写 __eq__ 时，== 也按身份比较，所以也是 False。相同的值不等于同一个对象。',
        { output: 'False\nFalse' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: 'p1', lines: ['(2, 3)'] },
          { id: 'b', title: 'p2', lines: ['(2, 3)'], hot: true },
        ],
        banner: '两个对象，坐标一样',
      },
    ],
  },
  {
    id: 'nx-eq',
    title: '__eq__',
    part: '特殊方法',
    steps: [
      step(
        `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return self.x == other.x and self.y == other.y

p1 = Point(2, 3)
p2 = Point(2, 3)
p3 = Point(0, 1)
print(p1 is p2)
print(p1 == p2)
print(p1 == p3)`,
        '身份仍不同，坐标相等则为真。',
        '== 现在走 __eq__。is 不受影响。和不是 Point 的对象比较时返回 NotImplemented，让 Python 按另一种方式处理，而不是直接 True/False 乱答。',
        { output: 'False\nTrue\nFalse' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: 'p1', lines: ['x=2', 'y=3'] },
          { id: 'b', title: 'p2', lines: ['x=2', 'y=3'], hot: true },
        ],
        edges: [{ from: 'a', to: 'b', label: '== 比坐标', hot: true }],
        banner: 'is 仍是 False',
      },
    ],
  },
  {
    id: 'nx-add',
    title: '__add__',
    part: '特殊方法',
    steps: [
      step(
        `class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return Vector(self.x + other.x, self.y + other.y)

    def __str__(self):
        return f"({self.x}, {self.y})"

v = Vector(1, 2) + Vector(3, 4)
print(v)`,
        '加号调用 __add__，得到一个新向量。',
        '（1,2）加（3,4）得到（4,6）。原来的两个向量不要在方法里改掉。运算符是特殊方法的另一种入口。',
        { output: '(4, 6)' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: '(1, 2)', lines: ['保持不变'] },
          { id: 'b', title: '(3, 4)', lines: ['保持不变'] },
          { id: 'c', title: '新向量', lines: ['(4, 6)'], hot: true },
        ],
        edges: [
          { from: 'a', to: 'c', label: '+', hot: true },
          { from: 'b', to: 'c' },
        ],
      },
    ],
  },
  {
    id: 'nx-dunder',
    title: '这几处内置写法',
    part: '特殊方法',
    steps: [
      step(
        `# 创建对象    __init__
# print(obj)   __str__
# len(obj)     __len__
# obj == other __eq__
# a + b        __add__`,
        '内置写法会去找同名的特殊方法。',
        '只收这五个。索引、迭代、in 和把对象当函数调用，也有对应的特殊方法，这节不展开。',
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: '创建与显示', lines: ['__init__', '__str__'], hot: true },
          { id: 'b', title: '查询与运算', lines: ['__len__', '__eq__', '__add__'] },
        ],
      },
    ],
  },
  {
    id: 'nx-need',
    title: '职责怎么分',
    part: '综合实践与总结',
    steps: [
      step(
        `# Pet：共同的饥饿、能量、吃、睡
# Cat：玩耍
# Dog：散步，吃得更多
# Player：领养、查看、一键喂食`,
        '先分职责，再写代码。',
        '在图上确认继承和引用。猫、狗是宠物；玩家不是宠物，玩家拥有一列宠物。问：一键喂食写在 Player 还是写在 Pet？预期写在 Player，具体吃多少仍由每种宠物的 eat 决定。',
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'pet', title: 'Pet', lines: ['eat', 'sleep'], dashed: true },
          { id: 'cat', title: 'Cat', lines: ['play'] },
          { id: 'dog', title: 'Dog', lines: ['walk', 'eat'], hot: true },
          { id: 'pl', title: 'Player', lines: ['pets', 'feed_all'] },
        ],
        edges: [
          { from: 'cat', to: 'pet' },
          { from: 'dog', to: 'pet', hot: true },
          { from: 'pl', to: 'cat', label: '拥有' },
          { from: 'pl', to: 'dog', label: '拥有' },
        ],
      },
    ],
  },
  {
    id: 'nx-pets',
    title: '实现 Pet、Cat、Dog',
    part: '综合实践与总结',
    steps: [
      step(
        `class Pet:
    count = 0

    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60
        Pet.count += 1

    def eat(self):
        self.hunger = max(0, self.hunger - 20)

    def sleep(self):
        self.energy = min(100, self.energy + 30)

    def __str__(self):
        return f"{self.name} 饥饿{self.hunger} 能量{self.energy}"`,
        '先写共同类型：类属性计数、实例状态、eat、sleep、__str__。',
        '对照已经学过的四件事，不要一次讲新语法。',
      ),
      step(
        `class Pet:
    count = 0

    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60
        Pet.count += 1

    def eat(self):
        self.hunger = max(0, self.hunger - 20)

    def sleep(self):
        self.energy = min(100, self.energy + 30)

    def __str__(self):
        return f"{self.name} 饥饿{self.hunger} 能量{self.energy}"

class Cat(Pet):
    def play(self):
        self.energy = max(0, self.energy - 10)

class Dog(Pet):
    def eat(self):
        self.hunger = max(0, self.hunger - 30)

    def walk(self):
        self.energy = max(0, self.energy - 30)

cat = Cat("橘子")
dog = Dog("旺财")
print(cat)
print(dog)
print(Pet.count)`,
        '猫增加玩耍，狗重写吃并增加散步。',
        'Dog 没写 __init__，用 Pet 的。eat 被重写。计数在父类上累加，猫和狗都算宠物。',
        { output: '橘子 饥饿80 能量60\n旺财 饥饿80 能量60\n2' },
      ),
    ],
    frames: [
      {
        boxes: [{ id: 'p', title: 'Pet', lines: ['count', '__init__', 'eat', 'sleep', '__str__'], dashed: true, hot: true }],
      },
      {
        boxes: [
          { id: 'p', title: 'Pet', lines: ['共同'], dashed: true },
          { id: 'c', title: 'Cat', lines: ['play'] },
          { id: 'd', title: 'Dog', lines: ['eat', 'walk'], hot: true },
        ],
        edges: [
          { from: 'c', to: 'p' },
          { from: 'd', to: 'p', hot: true },
        ],
      },
    ],
  },
  {
    id: 'nx-playerimpl',
    title: '实现 Player',
    part: '综合实践与总结',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def eat(self):
        self.hunger = max(0, self.hunger - 20)

    def __str__(self):
        return f"{self.name} 饥饿{self.hunger}"

class Cat(Pet):
    pass

class Dog(Pet):
    def eat(self):
        self.hunger = max(0, self.hunger - 30)

class Player:
    def __init__(self, name):
        self.name = name
        self.pets = []

    def adopt(self, pet):
        self.pets.append(pet)

    def feed_all(self):
        for pet in self.pets:
            pet.eat()

    def show(self):
        for pet in self.pets:
            print(pet)

player = Player("小明")
player.adopt(Cat("橘子"))
player.adopt(Dog("旺财"))
player.feed_all()
player.show()`,
        '领养是往列表加引用；喂食不判断类型。',
        'feed_all 复习组合和多态。show 用到 __str__。这段要和上一页的 Pet、Cat、Dog 放在同一次运行里。右侧编辑器里的代码是 Player；演示时把上一页类接在前面即可运行。',
        { ask: 'feed_all 为什么不用 if 判断猫或狗？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: 'Player', lines: ['adopt', 'feed_all', 'show'], hot: true },
          { id: 'a', title: '猫', lines: ['eat -20'] },
          { id: 'b', title: '狗', lines: ['eat -30'] },
        ],
        edges: [
          { from: 'p', to: 'a' },
          { from: 'p', to: 'b', hot: true },
        ],
      },
    ],
  },
  {
    id: 'nx-lab',
    title: '可交互的虚拟宠物系统',
    part: '综合实践与总结',
    mode: 'lab',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.hunger = 80
        self.energy = 60

    def eat(self):
        self.hunger = max(0, self.hunger - 20)

    def sleep(self):
        self.energy = min(100, self.energy + 30)

    def __str__(self):
        return f"{self.name} 饥饿{self.hunger} 能量{self.energy}"

class Cat(Pet):
    def play(self):
        self.energy = max(0, self.energy - 10)

class Dog(Pet):
    def eat(self):
        self.hunger = max(0, self.hunger - 30)

    def walk(self):
        self.energy = max(0, self.energy - 30)

class Player:
    def __init__(self, name):
        self.name = name
        self.pets = []

    def adopt(self, pet):
        self.pets.append(pet)

    def feed_all(self):
        for pet in self.pets:
            pet.eat()

player = Player("小明")
player.adopt(Cat("橘子"))
player.adopt(Dog("旺财"))
player.feed_all()`,
        '领养之后，操作会改这只宠物自己的属性。',
        '先领养，再对指定宠物喂食、睡觉、玩耍或散步。一键喂食走 Player.feed_all。右侧要看到调用语句和属性变化。狗的 eat 减 30，猫的 eat 减 20。玩耍只对猫，散步只对狗。',
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p', title: '玩家 小明', lines: ['pets'] },
          { id: 'c', title: '还没有宠物', lines: ['先领养'] },
        ],
      },
    ],
  },
  {
    id: 'nx-map',
    title: '从变量到类',
    part: '综合实践与总结',
    steps: [
      step(
        `# 变量保存一个值
# 容器保存一批引用
# 函数收起一段计算
# 类把状态和行为放在一起
# 封装约定怎样改状态
# 组合让对象互相引用
# 继承复用共同类型
# 多态用同一调用面对不同对象`,
        '这些机制解决的层次不同，并不互相替换。',
        '用虚拟宠物回看：饥饿值是状态，eat 是行为，Player.pets 是组合，Dog.eat 是重写，feed_all 是多态。最后收束：合理抽象、职责划分、状态管理、行为组织、对象协作。模块只是把这些类放进文件，下一组页面点到即可。',
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: '组织数据', lines: ['变量', '容器'] },
          { id: 'b', title: '组织计算', lines: ['函数'] },
          { id: 'c', title: '组织对象', lines: ['类', '封装', '组合', '继承', '多态'], hot: true },
        ],
        banner: '各自解决一层问题',
      },
    ],
  },
  {
    id: 'nx-two',
    title: '两只独立的猫',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
print(cat1 is cat2)`,
        '两次调用 Cat()，得到两个实例。',
        '先数 Cat() 出现了几次。预期：两只猫，is 为 False。',
        { output: 'False' },
      ),
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
cat2.hunger -= 10
print(cat1.hunger, cat2.hunger)
print(cat1 is cat2)`,
        '改 cat2 的饥饿值，cat1 仍是 80。',
        '两个变量各指一只猫。改其中一只的属性，另一只不变。',
        { output: '80 70\nFalse' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: 'cat1', lines: ['橘子'] },
          { id: 'b', title: 'cat2', lines: ['奶茶'] },
        ],
        banner: '两个名字，两个实例',
      },
      {
        boxes: [
          { id: 'a', title: 'cat1', lines: ['hunger = 80'] },
          { id: 'b', title: 'cat2', lines: ['hunger = 70'], hot: true, lineHot: 0 },
        ],
        banner: '改的是 cat2 指向的那一只',
      },
    ],
  },
  {
    id: 'nx-box',
    title: '放进列表，再传给函数',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.hunger = 80

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
cats = [cat1, cat2]

def feed(pet):
    pet.hunger -= 20

feed(cats[0])
print(cat1.hunger, cat2.hunger)
print(cat1 is cats[0])`,
        '列表第 0 项和 cat1 是同一只猫。函数改的是它的属性。',
        'cats[0] 不是猫的副本。feed 的形参 pet 在调用时指向这只猫。奶茶仍是 80。',
        { output: '60 80\nTrue', ask: 'cat2 的饥饿值为什么没变？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'n', title: 'cat1', lines: ['名字'] },
          { id: 'lst', title: 'cats[0]', lines: ['同一引用'], hot: true },
          { id: 'p', title: '形参 pet', lines: ['调用时绑定'], hot: true },
          { id: 'o', title: '橘子', lines: ['hunger = 60'], hot: true, lineHot: 0 },
        ],
        edges: [
          { from: 'n', to: 'o' },
          { from: 'lst', to: 'o', hot: true },
          { from: 'p', to: 'o', hot: true },
        ],
        banner: '三个名字，一只猫',
      },
    ],
  },
  {
    id: 'nx-is',
    title: 'is 和 ==',
    part: '对象引用、传参与复制',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name

a = Cat("橘子")
b = Cat("橘子")
print(a == b)
print(a is b)`,
        '名字相同，仍是两只猫。== 和 is 都是 False。',
        '没有定义 __eq__ 时，== 不是在比较属性值，而是在问是不是同一个对象。不要把默认的 == 讲成“属性相等”。',
        { output: 'False\nFalse', ask: '属性一样，== 会不会因此是 True？' },
      ),
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name

a = Cat("橘子")
b = a
print(a == b)
print(a is b)`,
        'b = a 之后，两个结果都变成 True。',
        '一起变 True，是因为两个名字指向同一个对象，不是因为名字这个属性碰巧相同。',
        { output: 'True\nTrue' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: 'a', lines: ['一只橘子'] },
          { id: 'b', title: 'b', lines: ['另一只橘子'] },
        ],
        banner: '== 与 is 都在问是不是同一个对象',
      },
      {
        boxes: [
          { id: 'a', title: 'a', lines: ['引用'] },
          { id: 'b', title: 'b', lines: ['引用'] },
          { id: 'o', title: '同一只', lines: ['name = "橘子"'], hot: true },
        ],
        edges: [
          { from: 'a', to: 'o', hot: true },
          { from: 'b', to: 'o', hot: true },
        ],
      },
    ],
  },
  {
    id: 'nx-cap',
    title: '综合预测',
    part: '本讲收束',
    steps: [
      step(
        `class Cat:
    count = 0

    def __init__(self, name):
        self.name = name
        self.hunger = 80
        Cat.count += 1

    def eat(self, n=20):
        self.hunger -= n`,
        '先看类：count 在类上，hunger 在实例上，eat 的 n 默认 20。',
        '这一页不讲新语法。让学生先把类读完，再往下预测。',
      ),
      step(
        `class Cat:
    count = 0

    def __init__(self, name):
        self.name = name
        self.hunger = 80
        Cat.count += 1

    def eat(self, n=20):
        self.hunger -= n

cat1 = Cat("橘子")
cat2 = Cat("奶茶")`,
        '创建了两只猫。',
        '问：现在有几个实例？Cat.count 是多少？预期是 2。',
        { ask: 'Cat.count 现在是多少？' },
      ),
      step(
        `class Cat:
    count = 0

    def __init__(self, name):
        self.name = name
        self.hunger = 80
        Cat.count += 1

    def eat(self, n=20):
        self.hunger -= n

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
cat3 = cat1`,
        'cat3 = cat1 没有再创建猫。',
        '问：现在有几只猫？cat1 和 cat3 是不是同一个对象？count 会不会变成 3？',
        { ask: '赋值之后，Cat.count 变了吗？' },
      ),
      step(
        `class Cat:
    count = 0

    def __init__(self, name):
        self.name = name
        self.hunger = 80
        Cat.count += 1

    def eat(self, n=20):
        self.hunger -= n

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
cat3 = cat1

cat3.eat(10)
cat2.eat()`,
        '先预测三行输出，先不要往下看。',
        'cat3.eat(10) 的 self 是橘子，n 是 10。cat2.eat() 的 self 是奶茶，n 用默认值 20。',
        { ask: 'cat1.hunger、cat2.hunger、Cat.count 各是多少？' },
      ),
      step(
        `class Cat:
    count = 0

    def __init__(self, name):
        self.name = name
        self.hunger = 80
        Cat.count += 1

    def eat(self, n=20):
        self.hunger -= n

cat1 = Cat("橘子")
cat2 = Cat("奶茶")
cat3 = cat1

cat3.eat(10)
cat2.eat()

print(cat1.hunger)
print(cat2.hunger)
print(Cat.count)`,
        '70、60、2。橘子被 cat3 喂过，奶茶用了默认参数，类计数仍是 2。',
        '对照学生的预测，再逐项对：实例创建、self、默认参数、实例属性、类属性、对象引用。',
        { output: '70\n60\n2' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['count = 0', 'eat(self, n=20)'], dashed: true },
        ],
      },
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['count = 2'], dashed: true, hot: true },
          { id: 'a', title: '橘子', lines: ['hunger = 80'] },
          { id: 'b', title: '奶茶', lines: ['hunger = 80'] },
        ],
      },
      {
        boxes: [
          { id: 'cls', title: '类 Cat', lines: ['count = 2'], dashed: true },
          { id: 'n1', title: 'cat1', lines: ['引用'] },
          { id: 'n3', title: 'cat3', lines: ['引用'], hot: true },
          { id: 'o', title: '橘子', lines: ['同一只'], hot: true },
        ],
        edges: [
          { from: 'n1', to: 'o' },
          { from: 'n3', to: 'o', hot: true },
        ],
      },
      {
        boxes: [
          { id: 'o', title: '橘子', lines: ['hunger = 70'], hot: true, lineHot: 0 },
          { id: 'b', title: '奶茶', lines: ['hunger = 60'], hot: true, lineHot: 0 },
          { id: 'cls', title: '类 Cat', lines: ['count = 2'], dashed: true },
        ],
        banner: '先预测，再看下一拍的打印',
      },
      {
        boxes: [
          { id: 'o', title: 'cat1 / cat3', lines: ['hunger = 70'], hot: true },
          { id: 'b', title: 'cat2', lines: ['hunger = 60'] },
          { id: 'cls', title: 'Cat.count', lines: ['2'], dashed: true, hot: true },
        ],
        banner: '70、60、2',
      },
    ],
  },
];

for (let index = 0; index < NEXT_PAGES.length; index += 1) {
  const alt = FINALE_BY_ID[NEXT_PAGES[index]!.id];
  if (alt) NEXT_PAGES[index] = alt;
}
for (const extra of EXTRA_FINALE_PAGES) {
  if (!NEXT_PAGES.some((page) => page.id === extra.id)) NEXT_PAGES.push(extra);
}

const byId = Object.fromEntries(NEXT_PAGES.map((page) => [page.id, page]));

export function nextPage(id: string): NextPage {
  const page = byId[id];
  if (!page) throw new Error(id);
  return page;
}

export function nextStep(id: string, phase: number): OopStep {
  const page = nextPage(id);
  return page.steps[Math.min(Math.max(phase, 0), page.steps.length - 1)]!;
}

function frameHeight(lines: number): number {
  return 64 + lines * 28;
}

function placeRow(items: NextFrame['boxes'], y: number, width: number): GBox[] {
  const gap = 28;
  const total = items.length * width + Math.max(0, items.length - 1) * gap;
  let x = Math.max(16, (980 - total) / 2);
  return items.map((item) => {
    const made = box(
      item.id,
      x,
      y,
      width,
      frameHeight(item.lines.length),
      item.title,
      item.lines.map((text, index) => line(`${item.id}-${index}`, text, item.lineHot === index)),
      true,
      item.hot,
      item.dashed,
    );
    x += width + gap;
    return made;
  });
}

/** 有连线时按“谁指向谁”分成左右两列，箭头从格子右边进入下一格左边。 */
export function nextView(id: string, phase: number): OopView {
  const page = nextPage(id);
  const frame = page.frames[Math.min(Math.max(phase, 0), page.frames.length - 1)]!;
  const links = frame.edges ?? [];
  if (links.length === 0) {
    const longest = Math.max(...frame.boxes.flatMap((item) => [item.title, ...item.lines]).map((text) => text.length), 4);
    const width = Math.min(300, Math.max(180, longest * 16 + 36));
    return { boxes: placeRow(frame.boxes, 48, width), edges: [], banner: frame.banner };
  }

  const incoming = new Map<string, string[]>();
  for (const item of frame.boxes) incoming.set(item.id, []);
  for (const item of links) incoming.get(item.to)?.push(item.from);
  const rank = new Map<string, number>();
  const rankOf = (node: string, seen = new Set<string>()): number => {
    const known = rank.get(node);
    if (known != null) return known;
    if (seen.has(node)) return 0;
    seen.add(node);
    const preds = incoming.get(node) ?? [];
    const value = preds.length === 0 ? 0 : Math.max(...preds.map((pred) => rankOf(pred, seen))) + 1;
    rank.set(node, value);
    return value;
  };
  for (const item of frame.boxes) rankOf(item.id);

  const linked = new Set(links.flatMap((item) => [item.from, item.to]));
  const alone = frame.boxes.filter((item) => !linked.has(item.id));
  const columns: NextFrame['boxes'][] = [];
  for (const item of frame.boxes) {
    if (!linked.has(item.id)) continue;
    const index = rank.get(item.id) ?? 0;
    columns[index] ??= [];
    columns[index].push(item);
  }
  const used = columns.filter((column) => column.length > 0);
  const longest = Math.max(
    ...frame.boxes.flatMap((item) => [item.title, ...item.lines]).map((text) => text.length),
    4,
  );
  const gapX = used.length <= 2 ? 150 : 88;
  let width = Math.min(280, Math.max(176, longest * 15 + 32));
  const fitted = used.length * width + Math.max(0, used.length - 1) * gapX;
  if (fitted > 940) width = Math.max(160, Math.floor((940 - (used.length - 1) * gapX) / used.length));
  const graphWidth = used.length * width + Math.max(0, used.length - 1) * gapX;
  const originX = Math.max(16, (980 - graphWidth) / 2);
  const top = alone.length > 0 ? 150 : 28;
  const boxes: GBox[] = alone.length > 0 ? placeRow(alone, 20, Math.min(width, 260)) : [];
  const placed = new Map<string, GBox>();
  used.forEach((column, columnIndex) => {
    const heights = column.map((item) => frameHeight(item.lines.length));
    const stack = heights.reduce((sum, height) => sum + height, 0) + Math.max(0, column.length - 1) * 36;
    let y = top + Math.max(0, (300 - stack) / 2);
    const x = originX + columnIndex * (width + gapX);
    column.forEach((item, index) => {
      const made = box(
        item.id,
        x,
        y,
        width,
        heights[index]!,
        item.title,
        item.lines.map((text, lineIndex) => line(`${item.id}-${lineIndex}`, text, item.lineHot === lineIndex)),
        true,
        item.hot,
        item.dashed,
      );
      boxes.push(made);
      placed.set(item.id, made);
      y += heights[index]! + 36;
    });
  });
  const arrivals = new Map<string, number>();
  for (const item of links) arrivals.set(item.to, (arrivals.get(item.to) ?? 0) + 1);
  const seen = new Map<string, number>();
  const edges = links.map((item, index) => {
    const from = placed.get(item.from);
    const to = placed.get(item.to);
    if (!from || !to) return edge(`e${index}`, 0, 0, 0, 0, false);
    const count = arrivals.get(item.to) ?? 1;
    const slot = seen.get(item.to) ?? 0;
    seen.set(item.to, slot + 1);
    const spread = (slot - (count - 1) / 2) * 28;
    const drawn = edge(
      `e${index}`,
      from.x + from.w,
      from.y + from.h / 2,
      to.x,
      to.y + to.h / 2 + spread,
      true,
      item.dashed,
      item.hot,
      item.label,
    );
    drawn.elbow = true;
    return drawn;
  });
  return { boxes, edges, banner: frame.banner };
}
