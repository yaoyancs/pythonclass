import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** 导入：一只猫 → 多只 → 字典 → 猫和狗 → 收成类 → 实例。后面沿虚拟宠物讲对象、类、属性和方法。 */
const scenes: DraftScene[] = [
  {
    id: "pet-one",
    title: "如何描述一只猫？",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { petIntro: "one" },
    code: code(`# 一只虚拟宠物猫`),
  },
  {
    id: "pet-many",
    title: "如果有多只猫？",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { petIntro: "many" },
    code: code(`name1 = "橘子"
age1 = 2
hunger1 = 80

def eat1():
    global hunger1
    hunger1 -= 20`),
  },
  {
    id: "pet-dict",
    title: "利用字典和函数优化",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { petIntro: "dict" },
    code: code(`name1 = "橘子"
age1 = 2
hunger1 = 80
name2 = "奶茶"
age2 = 3
hunger2 = 60`),
  },
  {
    id: "pet-grow",
    title: "需求继续增加",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { petIntro: "grow" },
    code: code(`cat1 = {"name": "橘子", "age": 2, "hunger": 80}
cat2 = {"name": "奶茶", "age": 3, "hunger": 60}

def eat(cat):
    cat["hunger"] -= 20

eat(cat1)
eat(cat2)`),
  },
  {
    id: "pet-bundle",
    title: "类（class）",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { petIntro: "bundle" },
    code: code(`cat = {
    "name": "橘子",
    "hunger": 80,
    "energy": 60
}

dog = {
    "name": "旺财",
    "hunger": 70,
    "energy": 90
}

def cat_eat(cat):
    cat["hunger"] -= 20

def cat_sleep(cat):
    cat["energy"] += 30

def cat_play(cat):
    cat["energy"] -= 10

def dog_eat(dog):
    dog["hunger"] -= 30

def dog_sleep(dog):
    dog["energy"] += 20

def dog_walk(dog):
    dog["energy"] -= 30`),
  },
  {
    id: "pet-instance",
    title: "从类到对象",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { petIntro: "instance" },
    code: code(`class Cat:
    def __init__(self, name, hunger, energy):
        self.name = name
        self.hunger = hunger
        self.energy = energy

    def eat(self):
        self.hunger -= 20

    def sleep(self):
        self.energy += 30`),
  },
  {
    id: "oop-builtin",
    title: "从使用类型到定义类型",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopFlow: "builtin" },
    code: code(`s = "hello"`),
  },
  {
    id: "oop-define",
    title: "类与实例",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopFlow: "define" },
    code: code(`class Cat:
    pass`),
  },
  {
    id: "oop-attr",
    title: "从重复赋值到初始化",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopFlow: "attr" },
    code: code(`class Cat:
    pass

cat1 = Cat()
cat2 = Cat()`),
  },
  {
    id: "oop-ex1",
    title: "练习：创建了几个对象？",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopDrill: "ex1" },
    code: code(`class Phone:
    pass

p1 = Phone()
p2 = Phone()
p3 = p1

p1.color = "black"
p2.color = "white"
p3.color = "blue"

print(p1.color)
print(p2.color)
print(p1 is p3)`),
  },
  {
    id: "oop-init",
    title: "初始化过程",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopFlow: "init" },
    code: code(`cat1 = Cat()
cat1.name = "橘子"
cat1.hunger = 80

cat2 = Cat()
cat2.name = "奶茶"
cat2.hunger = 60`),
  },
  {
    id: "oop-ex2",
    title: "练习：self.name 和 name",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopDrill: "ex2" },
    code: code(`class User:
    def __init__(self, name):
        self.name = name
        name = "游客"

u = User("小明")
print(u.name)`),
  },
  {
    id: "oop-ex4",
    title: "纠错：为什么没有创建属性？",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopDrill: "ex4" },
    code: code(`class Video:
    def __init__(self, title):
        title = title

v = Video("Python入门")
print(v.title)`),
  },
  {
    id: "oop-method",
    title: "逐步写出宠物类",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopFlow: "method" },
    code: code(`class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger`),
  },
  {
    id: "oop-self",
    title: "self 怎么绑定",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopFlow: "self" },
    code: code(`def eat(cat):
    cat["hunger"] -= 20

eat(cat1)`),
  },
  {
    id: "oop-ex3",
    title: "练习：方法修改了哪个对象？",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopDrill: "ex3" },
    code: code(`class Player:
    def __init__(self, hp):
        self.hp = hp

    def heal(self, n):
        self.hp += n

p1 = Player(50)
p2 = Player(80)

p1.heal(10)
Player.heal(p2, 20)
p1.heal(5)

print(p1.hp, p2.hp)`),
  },
  {
    id: "oop-ex5",
    title: "纠错：为什么方法调用失败？",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopDrill: "ex5" },
    code: code(`class Light:
    def __init__(self):
        self.state = False

    def turn_on():
        self.state = True

lamp = Light()
lamp.turn_on()`),
  },
  {
    id: "oop-wrap",
    title: "类、实例和方法",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopFlow: "wrap" },
    code: code(`class Cat:
    def __init__(self, name, hunger):
        self.name = name
        self.hunger = hunger

    def eat(self):
        self.hunger -= 20`),
  },
  {
    id: "oop-ex6",
    title: "编程：视频播放器",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: { oopDrill: "ex6" },
    code: code(`class VideoPlayer:
    def __init__(self, duration):
        pass

    def forward(self, n):
        pass

    def backward(self, n):
        pass


v = VideoPlayer(120)
v.forward(30)
print(v.position)
v.forward(100)
print(v.position)
v.backward(50)
print(v.position)`),
  },
  {
    id: "oop-homework",
    title: "课后作业",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "本阶段作业",
      bulletPoints: [
        "定义类 Pet，__init__ 接收 name 和 hunger。方法 eat 把 hunger 减少 20，最低为 0。创建 Pet(\"橘子\", 80)，调用一次 eat，打印 name 和 hunger。自验：橘子 60。",
      ],
    },
  },
];

/** 目录与页眉按这几段切。顺序与 scenes 一致。编程练习只留收束和视频播放器。 */
export const classWhy = scenes.slice(0, 6);
export const classBuiltin = scenes.slice(6, 7);
export const classDefine = scenes.slice(7, 10);
export const classInit = scenes.slice(10, 13);
export const classMethod = scenes.slice(13, 17);
export const classPractice = scenes.filter(
  (scene) => scene.id === "oop-wrap" || scene.id === "oop-ex6",
);
export { scenes };
