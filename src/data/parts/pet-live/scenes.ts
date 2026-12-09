import type { DraftScene } from '../../../types/scene';
import { LIVE_STEPS } from './flow';

export const scenes: DraftScene[] = [
  {
    id: 'pet-live',
    title: '两只宠物：喂食、玩耍、查看',
    type: 'run',
    layout: 'split',
    editorSide: 'left',
    content: { petLive: 'lab' },
    code: {
      initial: LIVE_STEPS[0]!.code,
      editable: true,
      resetToInitial: true,
    },
  },
];
