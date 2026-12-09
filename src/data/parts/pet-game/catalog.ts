import singleMain from './projects/single/virtual_pet/main.py?raw';
import modulePet from './projects/modules/virtual_pet/pet.py?raw';
import moduleGame from './projects/modules/virtual_pet/game.py?raw';
import moduleMain from './projects/modules/virtual_pet/main.py?raw';
import packagePet from './projects/package/virtual_pet/pets/pet.py?raw';
import packageCat from './projects/package/virtual_pet/pets/cat.py?raw';
import packageDog from './projects/package/virtual_pet/pets/dog.py?raw';
import packageInit from './projects/package/virtual_pet/pets/__init__.py?raw';
import packageGame from './projects/package/virtual_pet/game.py?raw';
import packageMain from './projects/package/virtual_pet/main.py?raw';

export interface SourceFile {
  path: string;
  code: string;
}

export interface ProjectStage {
  id: 'single' | 'modules' | 'package';
  title: string;
  question: string;
  zip: string;
  run: string;
  files: SourceFile[];
  /** 点开文件时高亮这些子串所在的行。 */
  marks: Record<string, string[]>;
  /** 依赖：从哪个文件指向哪个文件。 */
  edges: { from: string; to: string; label: string }[];
}

export const SINGLE_MAIN = singleMain;
export const MODULE_PET = modulePet;

export const PROJECTS: ProjectStage[] = [
  {
    id: 'single',
    title: '阶段一 · 单文件',
    question: '游戏已经能玩。种类和菜单再增加，一个文件会越来越长。',
    zip: '/lesson09/virtual-pet/single.zip',
    run: 'cd virtual_pet && python3 main.py',
    files: [{ path: 'virtual_pet/main.py', code: singleMain }],
    marks: { 'virtual_pet/main.py': ['class Pet', 'class Cat', 'class PetGame', 'def valid_name', 'def main'] },
    edges: [],
  },
  {
    id: 'modules',
    title: '阶段二 · 多模块',
    question: '类定义挪进别的文件。import 是在当前文件里建立名字，不是把代码复制过来。',
    zip: '/lesson09/virtual-pet/modules.zip',
    run: 'cd virtual_pet && python3 main.py',
    files: [
      { path: 'virtual_pet/main.py', code: moduleMain },
      { path: 'virtual_pet/pet.py', code: modulePet },
      { path: 'virtual_pet/game.py', code: moduleGame },
    ],
    marks: {
      'virtual_pet/main.py': ['from pet import', 'from game import'],
      'virtual_pet/pet.py': ['class Pet', 'class Cat', 'class Dog'],
      'virtual_pet/game.py': ['class PetGame'],
    },
    edges: [
      { from: 'virtual_pet/main.py', to: 'virtual_pet/pet.py', label: 'from pet import Pet, Cat, Dog' },
      { from: 'virtual_pet/main.py', to: 'virtual_pet/game.py', label: 'from game import PetGame' },
    ],
  },
  {
    id: 'package',
    title: '阶段三 · 包',
    question: '宠物相关的模块放进 pets 文件夹。游戏菜单还是那些功能。',
    zip: '/lesson09/virtual-pet/package.zip',
    run: 'cd virtual_pet && python3 main.py',
    files: [
      { path: 'virtual_pet/main.py', code: packageMain },
      { path: 'virtual_pet/game.py', code: packageGame },
      { path: 'virtual_pet/pets/__init__.py', code: packageInit },
      { path: 'virtual_pet/pets/pet.py', code: packagePet },
      { path: 'virtual_pet/pets/cat.py', code: packageCat },
      { path: 'virtual_pet/pets/dog.py', code: packageDog },
    ],
    marks: {
      'virtual_pet/main.py': ['from pets import'],
      'virtual_pet/pets/__init__.py': ['from .pet import', 'from .cat import', 'from .dog import'],
      'virtual_pet/pets/cat.py': ['from .pet import'],
      'virtual_pet/pets/dog.py': ['from .pet import'],
    },
    edges: [
      { from: 'virtual_pet/main.py', to: 'virtual_pet/pets/__init__.py', label: 'from pets import Pet, Cat, Dog' },
      { from: 'virtual_pet/pets/__init__.py', to: 'virtual_pet/pets/pet.py', label: 'from .pet import Pet' },
      { from: 'virtual_pet/pets/__init__.py', to: 'virtual_pet/pets/cat.py', label: 'from .cat import Cat' },
      { from: 'virtual_pet/pets/__init__.py', to: 'virtual_pet/pets/dog.py', label: 'from .dog import Dog' },
      { from: 'virtual_pet/pets/cat.py', to: 'virtual_pet/pets/pet.py', label: 'from .pet import Pet' },
      { from: 'virtual_pet/pets/dog.py', to: 'virtual_pet/pets/pet.py', label: 'from .pet import Pet' },
    ],
  },
];

export function markedLines(code: string, needles: string[] | undefined): number[] {
  if (!needles?.length) return [];
  const lines = code.split('\n');
  const found: number[] = [];
  lines.forEach((line, index) => {
    if (needles.some((needle) => line.includes(needle))) found.push(index + 1);
  });
  return found;
}

export const BEFORE_PLAY = `class Pet:
    def play(self):
        if self.energy >= 10:
            self.energy -= 10
            self.mood = min(100, self.mood + 10)
            print(f"{self.name}开心地玩耍！")
        else:
            print("能量不足，需要休息。")

class Cat(Pet):
    def play(self):
        if self.energy >= 15:
            self.energy -= 15
            self.mood = min(100, self.mood + 20)
            print(f"{self.name}开心地追着毛线球！")
        else:
            print("能量不足，需要休息。")

class Dog(Pet):
    def play(self):
        if self.energy >= 20:
            self.energy -= 20
            self.mood = min(100, self.mood + 25)
            print(f"{self.name}兴奋地追着飞盘！")
        else:
            print("能量不足，需要休息。")`;

export const AFTER_PLAY = `def play_activity(self, cost, joy, message):
    if self.energy < cost:
        print("能量不足，需要休息。")
        return
    self.energy -= cost
    self.mood = min(100, self.mood + joy)
    print(f"{self.name}{message}")

class Cat(Pet):
    def play(self):
        self.play_activity(15, 20, "开心地追着毛线球！")`;
