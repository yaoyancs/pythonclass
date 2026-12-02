import type { DraftScene } from '../../../types/scene';
import { NEXT_PAGES } from './flow';

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

export const scenes: DraftScene[] = NEXT_PAGES.map((page) => ({
  id: page.id,
  title: page.title,
  type: 'run' as const,
  layout: 'split' as const,
  editorSide: 'left' as const,
  content: { oopNext: page.id },
  code: code(page.steps[0]?.code ?? ''),
}));

const ids = (part: string) => scenes.filter((scene) => NEXT_PAGES.find((page) => page.id === scene.id)?.part === part);

export const nextAttr = ids('类属性与实例属性');
export const nextRef = ids('对象引用、传参与复制');
export const nextEnc = ids('封装与接口');
export const nextCm = ids('类方法与静态方法');
export const nextComp = ids('对象组合');
export const nextInh = ids('继承与方法重写');
export const nextPoly = ids('多态与鸭子类型');
export const nextSp = ids('特殊方法');
export const nextLab = ids('综合实践与总结');
