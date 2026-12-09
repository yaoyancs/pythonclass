import type { NextPage } from './flow';
import type { OopStep } from '../shop-class/oopFlow';

function step(code: string, caption: string, script: string, extra?: Partial<OopStep>): OopStep {
  return { code, caption, script, ...extra };
}

const petCount = `class Pet:
    count = 0

    def __init__(self, name):
        self.name = name
        self.energy = 50
        Pet.count += 1`;

const capCode = `${petCount}

    def feed(self, amount=10):
        self.energy += amount


p1 = Pet("橘子")
p2 = Pet("团子")
p3 = p1

p3.feed(20)
p2.feed()

print(p1.energy)
print(p2.energy)
print(Pet.count)
print(p1 is p3)`;

const inheritCode = `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

    def feed(self):
        self.energy += 10

    def speak(self):
        print("宠物发出声音")


class Cat(Pet):
    def speak(self):
        print("喵喵")


class Dog(Pet):
    def speak(self):
        print("汪汪")


c = Cat("橘子")
c.feed()
print(c.energy)
c.speak()`;

export const FINALE_PAGES: NextPage[] = [
  {
    id: 'nx-shared',
    title: '创建了几只',
    part: '类属性与实例属性',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p1 = Pet("橘子")
p2 = Pet("团子")
print(p1.name, p2.name)`,
        '名字和能量在各自的实例上。创建的数量现在无处可放。',
        '问：如果要记住一共创建了几只，这个数该放在每一只上，还是放在类上？',
        { output: '橘子 团子', ask: '这个计数应该属于谁？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: '实例 橘子', lines: ['name', 'energy = 50'] },
          { id: 'b', title: '实例 团子', lines: ['name', 'energy = 50'] },
        ],
        banner: '实例属性各存一份，计数不是某一只的状态',
      },
    ],
  },
  {
    id: 'nx-classattr',
    title: '类上的 count',
    part: '类属性与实例属性',
    steps: [
      step(
        `${petCount}

p1 = Pet("橘子")
p2 = Pet("团子")
print(Pet.count)
print(p1.energy, p2.energy)`,
        'count 只写在类上。每创建一个实例，Pet.count 加 1。',
        '已有实例的 name 和 energy 不变。类属性不要在每个实例里再画一份。',
        { output: '2\n50 50' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cls', title: 'Pet 类', lines: ['count = 2'], dashed: true, hot: true },
          { id: 'a', title: '实例 A', lines: ['name = 橘子', 'energy = 50'] },
          { id: 'b', title: '实例 B', lines: ['name = 团子', 'energy = 50'] },
        ],
        banner: 'count 只在类区域存一份',
      },
    ],
  },
  {
    id: 'nx-count',
    title: '再创建一只',
    part: '类属性与实例属性',
    mode: 'spawn',
    steps: [
      step(
        `${petCount}

p1 = Pet("橘子")
p2 = Pet("团子")
print(Pet.count)`,
        '点按钮再创建。count 增加，已有实例的属性不变。',
        '按钮和这段代码用的是同一条 Pet.count += 1。',
        { output: '2' },
      ),
    ],
    frames: [{ boxes: [{ id: 'cls', title: 'Pet.count', lines: ['见下方按钮'] }], banner: '类属性只有一份' }],
  },
  {
    id: 'nx-shadow',
    title: '同名遮蔽',
    part: '类属性与实例属性',
    steps: [
      step(
        `${petCount}

p1 = Pet("橘子")
p2 = Pet("团子")
p1.count = 100
print(p1.count)
print(p2.count)
print(Pet.count)`,
        '先预测三行。',
        '不要先运行。预期 100、2、2。赋值给 p1.count 不会改 Pet.count。',
        { ask: '三行分别是什么？' },
      ),
      step(
        `${petCount}

p1 = Pet("橘子")
p2 = Pet("团子")`,
        '赋值之前，p1 没有 count 这项实例属性。',
        '读取会继续到类上，得到 2。',
      ),
      step(
        `${petCount}

p1 = Pet("橘子")
p2 = Pet("团子")
p1.count = 100
print(p1.count)
print(p2.count)
print(Pet.count)`,
        'p1 上出现 count。再读 p1.count 命中实例。p2 和 Pet.count 仍是 2。',
        '高亮查找路径：p1 停在实例，p2 继续到类。',
        { output: '100\n2\n2' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'q', title: '预测', lines: ['100', '2', '2'] },
        ],
        banner: '先预测，再逐步看查找',
      },
      {
        boxes: [
          { id: 'p1', title: 'p1', lines: ['没有 count'] },
          { id: 'cls', title: 'Pet.count', lines: ['2'], dashed: true, hot: true },
        ],
        edges: [{ from: 'p1', to: 'cls', hot: true, label: '读到 2' }],
        banner: '实例没有这项，就找到类属性',
      },
      {
        boxes: [
          { id: 'p1', title: 'p1', lines: ['count = 100'], hot: true },
          { id: 'p2', title: 'p2', lines: ['没有 count'] },
          { id: 'cls', title: 'Pet.count', lines: ['2'], dashed: true },
        ],
        edges: [
          { from: 'p2', to: 'cls', hot: true, label: '仍是 2' },
        ],
        banner: 'p1.count = 100 没有改类上的 count',
      },
    ],
  },
  {
    id: 'nx-choose',
    title: '三种方法',
    part: '三种方法',
    mode: 'trio',
    steps: [
      step(
        `${petCount}

    def feed(self):
        self.energy += 10

    @classmethod
    def get_count(cls):
        return cls.count

    @staticmethod
    def valid_name(name):
        return 1 <= len(name) <= 10


p = Pet("橘子")
p.feed()
print(Pet.get_count())
print(Pet.valid_name("橘子"))`,
        '差别是自动传入实例、自动传入类，还是不自动传入。',
        '不展开装饰器的底层实现。用下面三个调用切换绑定图。',
        { output: '1\nTrue' },
      ),
    ],
    frames: [{ boxes: [{ id: 'm', title: '三种方法', lines: ['见下方切换'] }] }],
  },
  {
    id: 'nx-two',
    title: '两个对象，还是一个对象',
    part: '对象引用',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p1 = Pet("橘子")
p2 = Pet("橘子")
print(p1 is p2)`,
        '两次 Pet()，两个对象。energy 都还是 50。',
        '先看初始绑定。is 为 False。',
        { output: 'False' },
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p1 = Pet("橘子")
p2 = Pet("橘子")
p2.energy += 10
print(p1.energy, p2.energy)
print(p1 is p2)`,
        '改对象 B 的 energy，对象 A 仍是 50。',
        '对象身份和属性值分开看。',
        { output: '50 60\nFalse' },
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p1 = Pet("橘子")
p2 = p1
print(p1 is p2)`,
        'p2 = p1 没有再创建对象。两个名字，一个对象，energy 仍是 50。',
        '先看绑定，再看下一拍的修改。',
        { output: 'True' },
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p1 = Pet("橘子")
p2 = p1
p2.energy += 10
print(p1.energy, p2.energy)
print(p1 is p2)`,
        '通过 p2 修改，p1 看到的是同一个对象。',
        'is 仍是 True。变的是对象的属性，不是多出来一只。',
        { output: '60 60\nTrue' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'p1', title: 'p1', lines: ['名字'] },
          { id: 'a', title: '对象 A', lines: ['energy = 50'] },
          { id: 'p2', title: 'p2', lines: ['名字'] },
          { id: 'b', title: '对象 B', lines: ['energy = 50'] },
        ],
        edges: [
          { from: 'p1', to: 'a' },
          { from: 'p2', to: 'b' },
        ],
        banner: '两个对象',
      },
      {
        boxes: [
          { id: 'p1', title: 'p1', lines: ['名字'] },
          { id: 'a', title: '对象 A', lines: ['energy = 50'] },
          { id: 'p2', title: 'p2', lines: ['名字'] },
          { id: 'b', title: '对象 B', lines: ['energy = 60'], hot: true, lineHot: 0 },
        ],
        edges: [
          { from: 'p1', to: 'a' },
          { from: 'p2', to: 'b', hot: true },
        ],
        banner: 'is 为 False',
      },
      {
        boxes: [
          { id: 'p1', title: 'p1', lines: ['名字'] },
          { id: 'p2', title: 'p2', lines: ['名字'] },
          { id: 'a', title: '对象 A', lines: ['energy = 50'], hot: true },
        ],
        edges: [
          { from: 'p1', to: 'a' },
          { from: 'p2', to: 'a', hot: true },
        ],
        banner: '两个名字，一个对象',
      },
      {
        boxes: [
          { id: 'p1', title: 'p1', lines: ['看到 60'] },
          { id: 'p2', title: 'p2', lines: ['改的是这里'] },
          { id: 'a', title: '对象 A', lines: ['energy = 60'], hot: true, lineHot: 0 },
        ],
        edges: [
          { from: 'p1', to: 'a' },
          { from: 'p2', to: 'a', hot: true },
        ],
        banner: 'is 为 True',
      },
    ],
  },
  {
    id: 'nx-alias',
    title: '身份和属性值',
    part: '对象引用',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p1 = Pet("橘子")
p2 = p1
p2.energy += 10
print(p1.energy)
print(p1 is p2)`,
        '属性变成 60，身份关系仍然是同一个对象。',
        '不要把 energy 的变化说成又创建了一个对象。',
        { output: '60\nTrue' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'n', title: 'p1 与 p2', lines: ['两个名字'] },
          { id: 'o', title: '同一个对象', lines: ['energy = 60'], hot: true },
        ],
        edges: [{ from: 'n', to: 'o', hot: true, label: 'is True' }],
      },
    ],
  },
  {
    id: 'nx-arg',
    title: '函数参数也是绑定',
    part: '对象引用',
    steps: [
      step(
        `class Pet:
    def __init__(self):
        self.energy = 50

def feed(p):
    p.energy += 10

p1 = Pet()
feed(p1)
print(p1.energy)`,
        '形参 p 在这次调用里指向 p1 的那个对象。',
        '函数里改的是对象属性。调用结束后 p 消失，对象还在。',
        { output: '60' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'call', title: 'feed(p1)', lines: ['实参'] },
          { id: 'p', title: '形参 p', lines: ['本次绑定'], hot: true },
          { id: 'o', title: '实例', lines: ['energy = 60'] },
        ],
        edges: [
          { from: 'call', to: 'p', hot: true },
          { from: 'p', to: 'o', label: '指向' },
        ],
      },
    ],
  },
  {
    id: 'nx-box',
    title: '同一种对象引用',
    part: '对象引用',
    steps: [
      step(
        `a = [1, 2, 3]
b = a
b.append(4)
print(a)`,
        '赋值建立名字绑定。b.append 改的是那个列表。',
        '和 p2 = p1 是同一类事。',
        { output: '[1, 2, 3, 4]' },
      ),
      step(
        `class Pet:
    def __init__(self):
        self.energy = 50

def feed(p):
    p.energy += 10

p1 = Pet()
feed(p1)
print(p1.energy)`,
        '函数调用建立局部参数绑定。',
        'p 和外面的 p1 指向同一个实例。',
        { output: '60' },
      ),
      step(
        `class Pet:
    def __init__(self):
        self.energy = 50

    def feed(self):
        self.energy += 10

p1 = Pet()
p1.feed()
print(p1.energy)`,
        '实例方法里的 self 接收这个实例。',
        '变量、参数、self，都是名字指向对象。',
        { output: '60' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: 'a', lines: ['名字'] },
          { id: 'b', title: 'b', lines: ['名字'] },
          { id: 'o', title: '列表', lines: ['1, 2, 3, 4'], hot: true },
        ],
        edges: [
          { from: 'a', to: 'o' },
          { from: 'b', to: 'o', hot: true },
        ],
      },
      {
        boxes: [
          { id: 'p1', title: 'p1', lines: ['名字'] },
          { id: 'p', title: '形参 p', lines: ['本次'], hot: true },
          { id: 'o', title: '实例', lines: ['energy = 60'] },
        ],
        edges: [
          { from: 'p1', to: 'o' },
          { from: 'p', to: 'o', hot: true },
        ],
      },
      {
        boxes: [
          { id: 'p1', title: 'p1.feed()', lines: ['调用'] },
          { id: 's', title: 'self', lines: ['接收实例'], hot: true },
          { id: 'o', title: '实例', lines: ['energy = 60'] },
        ],
        edges: [
          { from: 'p1', to: 's', hot: true },
          { from: 's', to: 'o' },
        ],
      },
    ],
  },
  {
    id: 'nx-rebind',
    title: '改绑定，还是改对象',
    part: '对象引用',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p1 = Pet("橘子")
p1.energy = 80
print(p1.name, p1.energy)`,
        'p1.energy = 80 改的是原来那个对象。',
        '名字没换对象。',
        { output: '橘子 80' },
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p1 = Pet("橘子")
p1 = Pet("团子")
print(p1.name, p1.energy)`,
        'p1 = Pet("团子") 让名字改指向新对象。',
        '原来的橘子还在，只是这个名字不再指向它。',
        { output: '团子 50' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'n', title: 'p1', lines: ['仍指向原对象'] },
          { id: 'o', title: '橘子', lines: ['energy = 80'], hot: true },
        ],
        edges: [{ from: 'n', to: 'o', hot: true, label: '改属性' }],
      },
      {
        boxes: [
          { id: 'n', title: 'p1', lines: ['改指向'], hot: true },
          { id: 'o', title: '团子', lines: ['energy = 50'] },
        ],
        edges: [{ from: 'n', to: 'o', hot: true, label: '重新绑定' }],
      },
    ],
  },
  {
    id: 'nx-is',
    title: 'is 看的是身份',
    part: '对象引用',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p1 = Pet("橘子")
p2 = Pet("橘子")
p3 = p1
print(p1 is p2)
print(p1 is p3)
print(p1.energy == p2.energy)`,
        '名字相同、能量相同，也不等于是同一个对象。',
        'is 比较身份。== 在这里比较的是能量这个值。',
        { output: 'False\nTrue\nTrue' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: 'p1 is p2', lines: ['False'], hot: true },
          { id: 'b', title: 'p1 is p3', lines: ['True'] },
          { id: 'c', title: '能量相等', lines: ['True'] },
        ],
        banner: '身份和属性值不是一回事',
      },
    ],
  },
  {
    id: 'nx-badstate',
    title: '直接改属性',
    part: '封装',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

p = Pet("橘子")
p.energy = -100
print(p.energy)`,
        '语法允许写成 -100。这不表示这个状态合理。',
        '先看问题，再把合理的改法放进方法。',
        { output: '-100', ask: 'energy 为 -100 时，这个对象还好解释吗？' },
      ),
    ],
    frames: [{ boxes: [{ id: 'o', title: '实例', lines: ['energy = -100'], hot: true }], banner: '直接赋值绕过了方法' }],
  },
  {
    id: 'nx-eatmethod',
    title: '用方法管理能量',
    part: '封装',
    mode: 'guard',
    steps: [
      step(
        `class Pet:
    def __init__(self, name, energy=50):
        self.name = name
        self.energy = energy

    def feed(self, amount):
        if amount > 0:
            self.energy = min(100, self.energy + amount)

p = Pet("橘子")
p.feed(10)
print(p.energy)
p.feed(-5)
print(p.energy)
p.feed(80)
print(p.energy)`,
        '正数才加。结果不超过 100。负数这次不改 energy。',
        '也可以在下方输入别的 amount，条件和能量按这段代码变化。',
        { output: '60\n60\n100' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'm', title: 'feed', lines: ['amount > 0', 'min(100, ...)'], hot: true },
          { id: 'o', title: '实例', lines: ['energy 按规则变'] },
        ],
        edges: [{ from: 'm', to: 'o', hot: true, label: '经方法' }],
      },
    ],
  },
  {
    id: 'nx-encap',
    title: '方法不是围墙',
    part: '封装',
    steps: [
      step(
        `class Pet:
    def __init__(self):
        self.energy = 50

    def feed(self, amount):
        if amount > 0:
            self.energy = min(100, self.energy + amount)

p = Pet()
p.feed(10)
p.energy = -100
print(p.energy)`,
        '方法提供了合理的操作。外部仍然可以直接改公开属性。',
        '这不是绝对私有。若看到双下划线，那是名称改写，也不是绝对私有。',
        { output: '-100' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'm', title: 'feed', lines: ['推荐的入口'] },
          { id: 'o', title: '公开属性', lines: ['仍可直接赋值'], hot: true },
        ],
        edges: [{ from: 'm', to: 'o', dashed: true, label: '没有封死' }],
      },
    ],
  },
  {
    id: 'nx-dup',
    title: '两处重复的定义',
    part: '继承',
    steps: [
      step(
        `class Cat:
    def __init__(self, name):
        self.name = name
        self.energy = 50

    def feed(self):
        self.energy += 10

class Dog:
    def __init__(self, name):
        self.name = name
        self.energy = 50

    def feed(self):
        self.energy += 10

c = Cat("橘子")
d = Dog("团子")
c.feed()
d.feed()
print(c.energy, d.energy)`,
        '初始化和 feed 写了两遍。下一页收到 Pet 里。',
        '先看见重复，再谈继承。继承不是把父类代码复制进子类。',
        { output: '60 60' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'c', title: 'Cat', lines: ['__init__', 'feed'] },
          { id: 'd', title: 'Dog', lines: ['__init__', 'feed'], hot: true },
        ],
        banner: '同样的定义写了两份',
      },
    ],
  },
  {
    id: 'nx-inherit',
    title: '沿继承关系查找',
    part: '继承',
    steps: [
      step(
        inheritCode,
        'c.feed() 在 Cat 里找不到，再到 Pet 里找到。',
        '不要画成父类代码被复制进 Cat。',
        { output: '60\n喵喵' },
      ),
      step(
        inheritCode,
        'c.speak() 在 Cat 里找到，就执行 Cat.speak。',
        '高亮实际执行的那一份定义。',
        { output: '60\n喵喵' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'cat', title: 'Cat 查找 feed', lines: ['未找到'] },
          { id: 'pet', title: 'Pet.feed', lines: ['找到并执行'], hot: true },
        ],
        edges: [{ from: 'cat', to: 'pet', hot: true, label: '继续找' }],
        banner: 'energy 50 → 60',
      },
      {
        boxes: [
          { id: 'cat', title: 'Cat.speak', lines: ['找到'], hot: true },
          { id: 'pet', title: 'Pet.speak', lines: ['不再执行'] },
        ],
        edges: [{ from: 'cat', to: 'pet', dashed: true, label: '停在子类' }],
        banner: '输出 喵喵',
      },
    ],
  },
  {
    id: 'nx-override',
    title: '重写 speak',
    part: '继承',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print("宠物发出声音")

class Cat(Pet):
    def speak(self):
        print("喵喵")

class Dog(Pet):
    def speak(self):
        print("汪汪")

Cat("橘子").speak()
Dog("团子").speak()`,
        '子类提供自己的 speak。feed 如果没重写，仍用 Pet 的。',
        '关系图里子类只画出自己新写的方法。',
        { output: '喵喵\n汪汪' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'pet', title: 'Pet', lines: ['speak'] },
          { id: 'cat', title: 'Cat', lines: ['speak'], hot: true },
          { id: 'dog', title: 'Dog', lines: ['speak'] },
        ],
        edges: [
          { from: 'cat', to: 'pet', label: '继承' },
          { from: 'dog', to: 'pet', label: '继承' },
        ],
      },
    ],
  },
  {
    id: 'nx-super',
    title: 'super 继续初始化',
    part: '继承',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

class Cat(Pet):
    def __init__(self, name, color):
        super().__init__(name)
        self.color = color

c = Cat("橘子", "橘色")
print(c.name, c.energy, c.color)`,
        '先创建 Cat 实例，进入 Cat.__init__。',
        '这一拍还不要讲复杂的方法解析顺序。',
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

class Cat(Pet):
    def __init__(self, name, color):
        super().__init__(name)
        self.color = color

c = Cat("橘子", "橘色")
print(c.name, c.energy, c.color)`,
        'super().__init__(name) 执行 Pet.__init__，写入 name 和 energy。',
        'self 仍是这一个 Cat 实例。',
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name
        self.energy = 50

class Cat(Pet):
    def __init__(self, name, color):
        super().__init__(name)
        self.color = color

c = Cat("橘子", "橘色")
print(c.name, c.energy, c.color)`,
        '回到 Cat.__init__，再写入 color。',
        '一个实例，两段初始化先后执行。',
        { output: '橘子 50 橘色' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'o', title: 'Cat 实例', lines: ['刚创建'] },
          { id: 'c', title: 'Cat.__init__', lines: ['进入'], hot: true },
        ],
        edges: [{ from: 'c', to: 'o', hot: true }],
      },
      {
        boxes: [
          { id: 'c', title: 'Cat.__init__', lines: ['调用 super'] },
          { id: 'p', title: 'Pet.__init__', lines: ['name', 'energy'], hot: true },
          { id: 'o', title: '同一个实例', lines: ['name', 'energy = 50'] },
        ],
        edges: [
          { from: 'c', to: 'p', hot: true },
          { from: 'p', to: 'o' },
        ],
      },
      {
        boxes: [
          { id: 'p', title: 'Pet.__init__', lines: ['已返回'] },
          { id: 'c', title: 'Cat.__init__', lines: ['写 color'], hot: true },
          { id: 'o', title: '实例', lines: ['color = 橘色'], hot: true },
        ],
        edges: [
          { from: 'p', to: 'c', label: '返回' },
          { from: 'c', to: 'o', hot: true },
        ],
      },
    ],
  },
  {
    id: 'nx-iftype',
    title: '不必先问类型',
    part: '多态',
    steps: [
      step(
        `def chorus(pets):
    for p in pets:
        if type(p) is Cat:
            p.speak()
        elif type(p) is Dog:
            p.speak()`,
        '两个分支里都是 p.speak()。',
        '问：类型判断改变了调用吗？下一页去掉判断。',
        { ask: '分支里的语句有什么不同？' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: 'Cat 分支', lines: ['p.speak()'] },
          { id: 'b', title: 'Dog 分支', lines: ['p.speak()'] },
          { id: 'c', title: '实际调用', lines: ['同一句'], hot: true },
        ],
        edges: [
          { from: 'a', to: 'c', label: '相同' },
          { from: 'b', to: 'c', hot: true, label: '相同' },
        ],
      },
    ],
  },
  {
    id: 'nx-onecall',
    title: '同一次调用，不同行为',
    part: '多态',
    steps: [
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print("宠物发出声音")

class Cat(Pet):
    def speak(self):
        print("喵喵")

class Dog(Pet):
    def speak(self):
        print("汪汪")

pets = [Cat("橘子"), Dog("团子")]
for p in pets:
    p.speak()`,
        '先看循环和两只宠物。先不要运行。',
        '问：两次 p.speak() 会打印什么？',
        { ask: '输出的两行是什么？' },
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print("宠物发出声音")

class Cat(Pet):
    def speak(self):
        print("喵喵")

class Dog(Pet):
    def speak(self):
        print("汪汪")

p = Cat("橘子")
p.speak()`,
        '第一轮：p 绑定 Cat 实例，找到 Cat.speak。',
        '调用表达式没变。',
        { output: '喵喵' },
      ),
      step(
        `class Pet:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print("宠物发出声音")

class Cat(Pet):
    def speak(self):
        print("喵喵")

class Dog(Pet):
    def speak(self):
        print("汪汪")

pets = [Cat("橘子"), Dog("团子")]
for p in pets:
    p.speak()`,
        '第二轮：p 绑定 Dog 实例，找到 Dog.speak。',
        '回退时输出回到上一拍。',
        { output: '喵喵\n汪汪' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'pets', title: '两只宠物', lines: ['橘子', '团子'] },
          { id: 'loop', title: 'for p in pets', lines: ['p.speak()'], hot: true },
        ],
        edges: [{ from: 'pets', to: 'loop', label: '准备' }],
        banner: '先预测',
      },
      {
        boxes: [
          { id: 'p', title: 'p', lines: ['Cat 实例'], hot: true },
          { id: 'call', title: 'p.speak()', lines: ['同一句调用'] },
          { id: 'm', title: 'Cat.speak', lines: ['喵喵'], hot: true },
        ],
        edges: [
          { from: 'p', to: 'call' },
          { from: 'call', to: 'm', hot: true },
        ],
        banner: '输出：喵喵',
      },
      {
        boxes: [
          { id: 'p', title: 'p', lines: ['Dog 实例'], hot: true },
          { id: 'call', title: 'p.speak()', lines: ['同一句调用'] },
          { id: 'm', title: 'Dog.speak', lines: ['汪汪'], hot: true },
        ],
        edges: [
          { from: 'p', to: 'call' },
          { from: 'call', to: 'm', hot: true },
        ],
        banner: '输出：喵喵 / 汪汪',
      },
    ],
  },
  {
    id: 'nx-duck',
    title: '不一定要继承',
    part: '多态',
    steps: [
      step(
        `class Cat:
    def speak(self):
        print("喵喵")

class Bell:
    def speak(self):
        print("叮当")

for item in (Cat(), Bell()):
    item.speak()`,
        'Bell 不是 Cat 的子类。循环仍调用 speak。',
        'Python 的多态并不一定依赖继承。',
        { output: '喵喵\n叮当' },
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'c', title: 'Cat.speak', lines: ['喵喵'] },
          { id: 'b', title: 'Bell.speak', lines: ['叮当'], hot: true },
        ],
        banner: '同一句 item.speak()，没有共同父类',
      },
    ],
  },
  {
    id: 'nx-oopsum',
    title: '三种思想',
    part: '多态',
    steps: [
      step(
        `# 封装：feed 管理 energy
# 继承：Cat(Pet) 复用 __init__ 和 feed
# 多态：p.speak() 按实际对象找到方法`,
        '三件事分别对应前面的代码，不另起一套概念。',
        '点到即可。封装管状态，继承复用定义，多态用同一调用面对不同对象。',
      ),
    ],
    frames: [
      {
        boxes: [
          { id: 'a', title: '封装', lines: ['管理对象状态'] },
          { id: 'b', title: '继承', lines: ['复用已有定义'], hot: true },
          { id: 'c', title: '多态', lines: ['统一操作接口'] },
        ],
        banner: '面向对象程序设计',
      },
    ],
  },
  {
    id: 'nx-cap',
    title: '综合预测',
    part: '综合',
    steps: [
      step(
        capCode.split('\n').slice(0, 12).join('\n'),
        '先看类。count 在类上，energy 在实例上，feed 的 amount 默认 10。',
        '先不要往下预测输出。',
      ),
      step(
        `${capCode.split('\n').slice(0, 16).join('\n')}\nprint(Pet.count)`,
        '创建了两个实例。p3 还没有出现。',
        'Pet.count 现在是 2。',
        { output: '2' },
      ),
      step(
        capCode.split('\n').slice(0, 17).join('\n'),
        'p3 = p1。没有第三次初始化。',
        '两个名字指向橘子。count 仍是 2。',
      ),
      step(
        capCode.split('\n').slice(0, 20).join('\n'),
        'p3.feed(20) 的 self 是橘子，amount 是 20。p2.feed() 的 amount 用默认值 10。',
        '先预测四行输出。',
        { ask: 'energy、count、is 各是什么？' },
      ),
      step(
        capCode,
        '70、60、2、True。',
        '对照实例创建、self、默认参数、属性修改和对象引用。',
        { output: '70\n60\n2\nTrue' },
      ),
    ],
    frames: [
      {
        boxes: [{ id: 'cls', title: 'Pet', lines: ['count = 0', 'feed(self, amount=10)'], dashed: true }],
        banner: '先读类',
      },
      {
        boxes: [
          { id: 'cls', title: 'Pet.count', lines: ['2'], dashed: true, hot: true },
          { id: 'a', title: '橘子', lines: ['energy = 50'] },
          { id: 'b', title: '团子', lines: ['energy = 50'] },
        ],
        banner: '两次初始化',
      },
      {
        boxes: [
          { id: 'p1', title: 'p1', lines: ['名字'] },
          { id: 'p3', title: 'p3', lines: ['名字'], hot: true },
          { id: 'o', title: '橘子', lines: ['同一个对象'] },
          { id: 'p2', title: 'p2', lines: ['团子'] },
        ],
        edges: [
          { from: 'p1', to: 'o' },
          { from: 'p3', to: 'o', hot: true },
        ],
        banner: 'p2 是另一个对象',
      },
      {
        boxes: [
          { id: 'feed', title: '两次 feed', lines: ['amount = 20', 'amount = 10'], hot: true },
          { id: 'o', title: '橘子', lines: ['energy = 70'] },
          { id: 'b', title: '团子', lines: ['energy = 60'] },
        ],
        edges: [
          { from: 'feed', to: 'o', label: 'p3' },
          { from: 'feed', to: 'b', label: 'p2' },
        ],
        banner: '先预测',
      },
      {
        boxes: [
          { id: 'o', title: 'p1 / p3', lines: ['energy = 70'], hot: true },
          { id: 'b', title: 'p2', lines: ['energy = 60'] },
          { id: 'cls', title: 'Pet.count', lines: ['2'], dashed: true },
        ],
        banner: '70  60  2  True',
      },
    ],
  },
];

export const FINALE_BY_ID: Record<string, NextPage> = Object.fromEntries(FINALE_PAGES.map((page) => [page.id, page]));

export const EXTRA_FINALE_PAGES: NextPage[] = FINALE_PAGES.filter((page) => page.id === 'nx-oopsum');
