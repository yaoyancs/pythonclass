import type { DraftScene } from '../../../types/scene';
import { SELF_STEPS, type SelfKind } from './flow';

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

const pages: { id: string; title: string; kind: SelfKind }[] = [
  { id: 'sb-conflict', title: '把函数放进类', kind: 'conflict' },
  { id: 'sb-add', title: '自动传入的实例', kind: 'add' },
  { id: 'sb-call', title: '定义和调用怎么配', kind: 'call' },
  { id: 'sb-why', title: '同一份方法，两只宠物', kind: 'why' },
  { id: 'sb-unify', title: '函数参数与 self', kind: 'unify' },
  { id: 'sb-name', title: '三道预测', kind: 'name' },
];

export const scenes: DraftScene[] = pages.map((page) => ({
  id: page.id,
  title: page.title,
  type: 'run',
  layout: 'split',
  editorSide: 'left',
  content: { selfBind: page.kind },
  code: code(SELF_STEPS[page.kind][0]!.code),
}));
