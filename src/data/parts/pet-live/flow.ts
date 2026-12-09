import type { OopStep } from '../shop-class/oopFlow';

export interface LivePet {
  name: string;
  energy: number;
}

export const ORANGE: LivePet = { name: '橘子', energy: 50 };
export const DANGO: LivePet = { name: '团子', energy: 80 };

export function applyLive(pet: LivePet, action: 'feed' | 'play' | 'show', callShow: boolean): { pet: LivePet; line: string } {
  const next = { ...pet };
  if (action === 'feed') next.energy += 10;
  if (action === 'play') next.energy -= 20;
  const line = `${next.name} ${next.energy}`;
  if (action === 'show' || (action === 'feed' && callShow)) return { pet: next, line };
  return { pet: next, line: '' };
}

const initOnly = `class Pet:
    def __init__(self, name, energy=50):
        self.name = name
        self.energy = energy`;

const withFeed = `${initOnly}

    def feed(self, amount=10):
        self.energy += amount`;

const withPlay = `${withFeed}

    def play(self):
        self.energy -= 20`;

const withShow = `${withPlay}

    def show(self):
        print(self.name, self.energy)`;

const calling = `${initOnly}

    def feed(self, amount=10):
        self.energy += amount
        self.show()

    def play(self):
        self.energy -= 20

    def show(self):
        print(self.name, self.energy)`;

export const liveReady = `${withShow}

p1 = Pet("橘子", 50)
p2 = Pet("团子", 80)`;

export const liveCalling = `${calling}

p1 = Pet("橘子", 50)
p2 = Pet("团子", 80)`;

export const LIVE_STEPS: OopStep[] = [
  {
    code: initOnly,
    caption: '先放好名字和 energy。方法下一拍再出现。',
    script: '不要一次放出完整的类。',
  },
  {
    code: withFeed,
    focusLines: [6, 7],
    caption: 'feed 让当前实例的 energy 增加 amount，默认 10。',
    script: '这里没有上下限。按钮也按这行代码做。',
  },
  {
    code: withPlay,
    focusLines: [9, 10],
    caption: 'play 让当前实例的 energy 减少 20。',
    script: '代码没有把能量限制在 0 到 100。',
  },
  {
    code: withShow,
    focusLines: [12, 13],
    caption: 'show 打印当前实例的名字和 energy。',
    script: '先单独看 show。',
  },
  {
    code: liveReady,
    caption: '两只宠物已经创建。操作只改变选中的那一只。',
    script: '选择、喂食、玩耍、查看、重置。未选中的保持不动。',
  },
  {
    code: liveCalling,
    focusLines: [7, 8],
    caption: 'feed 改完 energy，再调用 self.show()。两次调用的 self 是同一个实例。',
    script: '突出 self 没有换成别的对象。',
  },
];
