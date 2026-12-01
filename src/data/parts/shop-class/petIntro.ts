import type { SceneContent } from "../../../types/scene";

export type PetIntroKind = NonNullable<SceneContent["petIntro"]>;

export interface PetStep {
  code: string;
  /** 1-based，当前要看的那一行 */
  focus?: number;
  /** 需要同时高亮的多行 */
  focusLines?: number[];
  caption: string;
  script: string;
}

const oneEat = `name = "橘子"
age = 2
hunger = 80

def eat():
    global hunger
    hunger -= 20

eat()`;

const many = `name1 = "橘子"
age1 = 2
hunger1 = 80

name2 = "奶茶"
age2 = 3
hunger2 = 60

def eat1():
    global hunger1
    hunger1 -= 20

def eat2():
    global hunger2
    hunger2 -= 20`;

const dictPacked = `cat1 = {"name": "橘子", "age": 2, "hunger": 80}
cat2 = {"name": "奶茶", "age": 3, "hunger": 60}`;

const dictCode = `${dictPacked}

def eat(cat):
    cat["hunger"] -= 20

eat(cat1)
eat(cat2)`;

const growCode = `cat = {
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
    dog["energy"] -= 30`;

const bundleClass = `class Cat:
    def __init__(self, name, hunger, energy):
        self.name = name
        self.hunger = hunger
        self.energy = energy

    def eat(self):
        self.hunger -= 20

    def sleep(self):
        self.energy += 30

    def play(self):
        self.energy -= 10`;

const classCode = `class Cat:
    def __init__(self, name, hunger, energy):
        self.name = name
        self.hunger = hunger
        self.energy = energy

    def eat(self):
        self.hunger -= 20

    def sleep(self):
        self.energy += 30`;

const instanceOne = `${classCode}

cat1 = Cat("橘子", 80, 60)`;

const instanceTwo = `${instanceOne}
cat2 = Cat("奶茶", 60, 90)`;

const instanceEat = `${instanceTwo}

cat1.eat()`;

const instanceSleep = `${instanceEat}
cat2.sleep()`;

const instanceCompare = `${instanceSleep}

def cat_eat(cat):
    cat.hunger -= 20

cat_eat(cat1)
cat1.eat()`;

export const PET_STEPS: Record<PetIntroKind, PetStep[]> = {
  one: [
    {
      code: "# 一只虚拟宠物猫",
      caption: "这是橘子。",
      script: "先只看这只猫，不讲类。",
    },
    {
      code: `name = "橘子"`,
      focus: 1,
      caption: "名字是数据。",
      script: "特征对应程序里的数据。",
    },
    {
      code: `name = "橘子"
age = 2`,
      focus: 2,
      caption: "年龄是数据。",
      script: "继续加特征。",
    },
    {
      code: `name = "橘子"
age = 2
hunger = 80`,
      focus: 3,
      caption: "饥饿值是数据。",
      script: "饥饿值会在吃东西时被修改。",
    },
    {
      code: `name = "橘子"
age = 2
hunger = 80`,
      focus: 3,
      caption: "吃东西是行为，下一步写成函数。",
      script: "行为单独放在特征下面。这一页只写吃东西。",
    },
    {
      code: `name = "橘子"
age = 2
hunger = 80

def eat():
    global hunger
    hunger -= 20`,
      focus: 7,
      caption: "eat 通过 global 修改外面的 hunger。",
      script: "函数还在猫的外面。",
    },
    {
      code: oneEat,
      focusLines: [6, 7, 9],
      caption: "执行 eat()，hunger 从 80 变成 60。",
      script: "高亮调用和函数体。图上只改饥饿值。",
    },
  ],
  many: [
    {
      code: `name1 = "橘子"
age1 = 2
hunger1 = 80

def eat1():
    global hunger1
    hunger1 -= 20`,
      focus: 7,
      caption: "橘子还是一组特征，吃东西还是一个函数。",
      script: "先保留上一页的橘子，变量名加上 1。",
    },
    {
      code: many,
      focus: 6,
      caption: "奶茶再写一组特征：名字、年龄、饥饿。",
      script: "让学生看到 name2、age2、hunger2 是为了和第一只分开。",
    },
    {
      code: many,
      focusLines: [11, 15],
      caption: "两只猫各有一个吃东西的函数，里面都是饥饿值减 20。",
      script: "高亮两段重复的 hunger -= 20。",
    },
    {
      code: many,
      caption:
        "每增加一只猫，就要定义一组新的变量。两只猫的吃饭逻辑完全相同，却定义了两个函数。变量和函数之间依靠命名来区分归属。",
      script:
        "先按「再加一只」看第三只出现，再读这三句：变量要成组新增，吃饭逻辑重复却各写一个函数，归属只靠名字。",
    },
  ],
  dict: [
    {
      code: `name1 = "橘子"
age1 = 2
hunger1 = 80
name2 = "奶茶"
age2 = 3
hunger2 = 60`,
      caption: "特征还散在各自的变量里，吃东西也是各写一个函数。",
      script: "先别提类。用已经学过的字典和参数。",
    },
    {
      code: dictPacked,
      focus: 1,
      caption: "同一只猫的名字、年龄、饥饿写成一个字典。",
      script: "字典把特征放在一起。吃东西还在外面。",
    },
    {
      code: `${dictPacked}

def eat(cat):
    cat["hunger"] -= 20`,
      focus: 5,
      caption: "两个吃东西的函数合成一个 eat(cat)。",
      script: "参数让这一段只写一次。函数仍在字典外面。",
    },
    {
      code: dictCode,
      focus: 7,
      caption: "eat(cat1) 只改橘子，饥饿从 80 到 60。",
      script: "形参 cat 这次指向 cat1。",
    },
    {
      code: dictCode,
      focus: 8,
      caption: "eat(cat2) 只改奶茶，饥饿从 60 到 40。",
      script: "同一个函数，换一份字典。",
    },
    {
      code: dictCode,
      caption: "字典解决了数据组织问题，函数参数解决了逻辑复用问题。",
      script: "这一页收到这里。吃东西仍写在字典外面，下一页再看。",
    },
  ],
  grow: [
    {
      code: dictCode,
      focusLines: [4, 5],
      caption: "字典已经把每只猫的数据放在一起，同一个 eat 可以喂任意一只猫。",
      script: "先肯定上一页。不要说字典和函数不好。",
    },
    {
      code: dictCode,
      caption: "如果宠物还能睡觉、玩耍，而且还能养狗，程序会怎样变化？",
      script: "先提问，下一步再加 energy。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80
}`,
      focusLines: [1, 2, 3, 4],
      caption: "先看一只猫。名字和饥饿仍放在同一个字典里。",
      script: "保留字典节点。函数下一步再出现。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "energy": 60
}`,
      focus: 4,
      caption: "增加精力 energy。",
      script: "字典里多一项，函数还没写。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "energy": 60
}

def cat_eat(cat):
    cat["hunger"] -= 20`,
      focusLines: [7, 8],
      caption: "eat 改名为 cat_eat，它准备改 hunger。",
      script: "改名是为了后面和狗的吃饭分开。连线是设计上的对应，不是内存引用。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "energy": 60
}

def cat_eat(cat):
    cat["hunger"] -= 20

def cat_sleep(cat):
    cat["energy"] += 30`,
      focusLines: [10, 11],
      caption: "cat_sleep 准备改 energy。",
      script: "节点和连线跟着函数出现。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "energy": 60
}

def cat_eat(cat):
    cat["hunger"] -= 20

def cat_sleep(cat):
    cat["energy"] += 30

def cat_play(cat):
    cat["energy"] -= 10`,
      focusLines: [13, 14],
      caption: "cat_play 也准备改 energy。",
      script: "两个函数都依赖这一项。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "energy": 60
}

def cat_eat(cat):
    cat["hunger"] -= 20

def cat_sleep(cat):
    cat["energy"] += 30

def cat_play(cat):
    cat["energy"] -= 10

dog = {
    "name": "旺财",
    "hunger": 70,
    "energy": 90
}`,
      focusLines: [16, 17, 18, 19, 20],
      caption: "狗用同样的三项数据，规则后面再写。",
      script: "猫的节点留着。狗用橙色。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "energy": 60
}

def cat_eat(cat):
    cat["hunger"] -= 20

def cat_sleep(cat):
    cat["energy"] += 30

def cat_play(cat):
    cat["energy"] -= 10

dog = {
    "name": "旺财",
    "hunger": 70,
    "energy": 90
}

def dog_eat(dog):
    dog["hunger"] -= 30`,
      focusLines: [22, 23],
      caption: "dog_eat 准备改狗的 hunger，减的是 30。",
      script: "规则和猫不同。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "energy": 60
}

def cat_eat(cat):
    cat["hunger"] -= 20

def cat_sleep(cat):
    cat["energy"] += 30

def cat_play(cat):
    cat["energy"] -= 10

dog = {
    "name": "旺财",
    "hunger": 70,
    "energy": 90
}

def dog_eat(dog):
    dog["hunger"] -= 30

def dog_sleep(dog):
    dog["energy"] += 20`,
      focusLines: [25, 26],
      caption: "dog_sleep 准备改狗的 energy。",
      script: "连线指向狗，不指向猫。",
    },
    {
      code: growCode,
      focusLines: [28, 29],
      caption: "dog_walk 也准备改狗的 energy。",
      script: "六个函数到齐。布局按出现关系排，不打乱。",
    },
    {
      code: growCode,
      caption: "数据和函数是分开写的，但已经有明确对应。种类和功能再增加，除了写它们，还要维护什么？",
      script: "先让学生点击函数。下一步再给答案：还要维护数据和函数之间的对应关系。",
    },
    {
      code: growCode,
      caption: "还要维护数据结构、函数行为，以及两者的对应关系。下面看三个具体问题。",
      script: "不要只停在抽象结论。三个问题各自从初始状态开始。",
    },
    {
      code: `${growCode}

cat_eat(cat)`,
      focus: 31,
      caption: "先看符合设计的调用：cat_eat(cat)。",
      script: "下一步再改 hunger。",
    },
    {
      code: `${growCode}

cat_eat(cat)`,
      focusLines: [14, 31],
      caption: "实参 cat 交给形参 cat。猫的 hunger 从 80 变成 60，狗不变。",
      script: "高亮调用和函数体。",
    },
    {
      code: `${growCode}

cat_eat(dog)`,
      focus: 31,
      caption: "这条语句会报错吗？哪只宠物的数据会变？",
      script: "先停住，不要先给结果。",
    },
    {
      code: `${growCode}

cat_eat(dog)`,
      focusLines: [14, 31],
      caption: "没有报错。形参名叫 cat，实际改的是狗：hunger 从 70 变成 50。猫不变。",
      script: "实线是这次实际改到的数据，虚线仍是设计上预期的猫。字典没有规定该用哪些函数。",
    },
    {
      code: growCode,
      focus: 4,
      caption: "如果把猫的 energy 改名为 stamina，会碰到谁？",
      script: "从初始代码重新开始。不要沿用上一问改过的饥饿值。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "stamina": 60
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
    dog["energy"] -= 30`,
      focusLines: [4, 17, 20],
      caption: "字段已经改名，cat_sleep 和 cat_play 仍在访问 energy。",
      script: "沿连线看这两个函数。下一步再执行。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "stamina": 60
}

def cat_sleep(cat):
    cat["energy"] += 30

cat_sleep(cat)`,
      focusLines: [8, 10],
      caption: "执行 cat_sleep(cat)，得到 KeyError: 'energy'。",
      script: "字段名和函数里的键不一致。",
    },
    {
      code: `cat = {
    "name": "橘子",
    "hunger": 80,
    "stamina": 60
}

def cat_sleep(cat):
    cat["stamina"] += 30

def cat_play(cat):
    cat["stamina"] -= 10`,
      focusLines: [8, 11],
      caption: "一次改名，依赖它的函数都要检查。类也不会自动改掉字段名。",
      script: "类的作用是把相关数据和行为放进同一个边界，不是自动消除依赖。下一问恢复 energy。",
    },
    {
      code: `${growCode}

cat2 = {
    "name": "奶茶",
    "hunger": 60
}`,
      focusLines: [31, 32, 33, 34],
      caption: "第二只猫建字典时漏了 energy。和第一只对比。",
      script: "饥饿值恢复成初始。狗先让开，方便对比两只猫。",
    },
    {
      code: `${growCode}

cat2 = {
    "name": "奶茶",
    "hunger": 60
}

cat_sleep(cat2)`,
      focusLines: [17, 36],
      caption: "cat_sleep(cat2) 访问 energy，得到 KeyError: 'energy'。",
      script: "函数收到的是这份缺字段的字典。",
    },
    {
      code: `${growCode}

cat2 = {
    "name": "奶茶",
    "hunger": 60
}`,
      caption: "能不能为每种宠物定一套初始数据，创建时就带上需要的属性？先不解决。",
      script: "为后面的 __init__ 留问题。这里不给写法。",
    },
    {
      code: growCode,
      caption: "再增加兔子、仓鼠、鹦鹉，数据、行为和对应关系都会继续变多。",
      script: "只加概念节点，不写重复代码。",
    },
    {
      code: growCode,
      caption: "既然猫的数据和行为本来相关，狗也是，能不能分别组织在一起，而不是分开定义、分开管理？",
      script: "扩展节点淡出。节点位置留给下一页。这里不出现 class。",
    },
  ],
  bundle: [
    {
      code: growCode,
      caption: "既然猫的数据和行为本来相关，能不能组织在一起？",
      script: "节点和上一页相同，先不要动。",
    },
    {
      code: growCode,
      caption: "这些数据和函数都在描述猫。",
      script: "高亮猫，狗变淡但不消失。",
    },
    {
      code: growCode,
      caption: "猫的数据和函数移到同一块区域。",
      script: "连线跟着节点走。",
    },
    {
      code: growCode,
      caption: "这些数据和函数都在描述狗。",
      script: "高亮狗，猫变淡但不消失。",
    },
    {
      code: growCode,
      caption: "狗的数据和函数移到另一块区域。",
      script: "连线跟着走。左边仍是猫。",
    },
    {
      code: growCode,
      caption: "边界里，数据是属性，函数是方法。归属靠类，不再靠函数名。",
      script: "具体的饥饿值、精力值不属于类本身。self 先不讲。",
    },
    {
      code: "class Cat:",
      focus: 1,
      caption: "class Cat 对应右边这个边界。",
      script: "只高亮类名和 Cat 的边框。",
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger, energy):`,
      focus: 2,
      caption: "初始化里列出猫会有的三项属性。",
      script: "先不解释 self 和 __init__。",
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger, energy):
        self.name = name`,
      focus: 3,
      caption: "name 是一项属性。",
      script: "右侧高亮 name。",
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger, energy):
        self.name = name
        self.hunger = hunger`,
      focus: 4,
      caption: "hunger 是一项属性。",
      script: "右侧高亮 hunger。",
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger, energy):
        self.name = name
        self.hunger = hunger
        self.energy = energy`,
      focus: 5,
      caption: "energy 是一项属性。",
      script: "右侧高亮 energy。",
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger, energy):
        self.name = name
        self.hunger = hunger
        self.energy = energy

    def eat(self):
        self.hunger -= 20`,
      focusLines: [7, 8],
      caption: "eat() 是方法，它操作 hunger。",
      script: "高亮 eat 和 hunger。",
    },
    {
      code: `class Cat:
    def __init__(self, name, hunger, energy):
        self.name = name
        self.hunger = hunger
        self.energy = energy

    def eat(self):
        self.hunger -= 20

    def sleep(self):
        self.energy += 30`,
      focusLines: [10, 11],
      caption: "sleep() 是方法，它操作 energy。",
      script: "高亮 sleep 和 energy。",
    },
    {
      code: bundleClass,
      focusLines: [13, 14],
      caption: "play() 也是方法，它操作 energy。",
      script: "三个方法都出现了。仍不展开 self。",
    },
    {
      code: bundleClass,
      caption: "class 把相关的数据与行为定义成一种对象类型。属性是数据，方法是行为。接下来：如何定义一个类，如何创建具体对象？",
      script: "结束语。下一页再讲定义和创建。",
    },
  ],
  instance: [
    {
      code: classCode,
      focusLines: [7, 8, 10, 11],
      caption: "Cat 是类，位置固定。eat 和 sleep 只定义在类里。",
      script: "类还不是某一只猫。方法先不要画到实例上。",
    },
    {
      code: instanceOne,
      focus: 13,
      caption: "创建 cat1，出现橘子和它自己的 hunger、energy。连线指向 Cat，方法没有复制过来。",
      script: "属性是这一只的。吃和睡仍留在类中。",
    },
    {
      code: instanceTwo,
      focus: 14,
      caption: "创建 cat2，出现奶茶和另一份属性。两只猫都连到同一个 Cat。",
      script: "两条连线，一份方法。",
    },
    {
      code: instanceEat,
      focusLines: [7, 8, 16],
      caption: "cat1.eat() 只把橘子的 hunger 从 80 改成 60。奶茶不动。",
      script: "高亮类里的 eat，改的是 cat1 的属性。",
    },
    {
      code: instanceSleep,
      focusLines: [10, 11, 17],
      caption: "cat2.sleep() 只把奶茶的 energy 从 90 改成 120。橘子不动。",
      script: "高亮类里的 sleep，改的是 cat2 的属性。",
    },
    {
      code: instanceCompare,
      focusLines: [22, 23],
      caption: "cat_eat(cat1) 是函数去改数据；cat1.eat() 是对象调用类里的方法。数据在对象上，行为定义在类里。",
      script: "对比两种写法，收在思维变化上：从函数操作数据，到对象组织数据和行为。",
    },
  ],
};

let petPick: number[] | null = null;
const petPickListeners = new Set<() => void>();

export function setPetPick(lines: number[] | null) {
  petPick = lines;
  petPickListeners.forEach((listener) => listener());
}

export function getPetPick() {
  return petPick;
}

export function subscribePetPick(listener: () => void) {
  petPickListeners.add(listener);
  return () => {
    petPickListeners.delete(listener);
  };
}

export function petStep(kind: PetIntroKind, phase: number): PetStep {
  const steps = PET_STEPS[kind];
  return steps[Math.min(Math.max(phase, 0), steps.length - 1)];
}
