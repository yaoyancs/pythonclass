import type { DraftScene } from '../../../types/scene';
import { SINGLE_MAIN } from './catalog';

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

export const scenes: DraftScene[] = [
  {
    id: 'vp-refactor',
    title: '把重复的 play 收成一个方法',
    type: 'explain',
    layout: 'fullscreen',
    content: {
      petGame: 'refactor',
      headline: '可选。时间不够就跳过，直接进入可以玩的那一版。',
    },
  },
  {
    id: 'vp-loop',
    title: '列表里的猫和狗',
    type: 'explain',
    layout: 'fullscreen',
    content: { petGame: 'loop' },
  },
  {
    id: 'vp-manage',
    title: '用 PetGame 记住多只宠物',
    type: 'explain',
    layout: 'fullscreen',
    content: { petGame: 'manage' },
  },
  {
    id: 'vp-play',
    title: '玩一局虚拟宠物',
    type: 'run',
    layout: 'split',
    editorSide: 'right',
    content: {
      petGame: 'play',
      headline: '左侧是交互模拟。右侧是同一份单文件程序，可以用解释器真正运行。',
    },
    code: code(SINGLE_MAIN),
  },
];
