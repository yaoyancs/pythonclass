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

function pick(ids: string[]): DraftScene[] {
  return ids.map((id) => {
    const scene = scenes.find((item) => item.id === id);
    if (!scene) throw new Error(`Missing oop-next scene: ${id}`);
    return scene;
  });
}

/** 最后一次课的课堂路径。其余页仍在 NEXT_PAGES，不进入本讲目录。 */
export const nextAttr = pick(['nx-shared', 'nx-classattr', 'nx-count', 'nx-shadow']);
export const nextRef = pick(['nx-two', 'nx-alias', 'nx-arg', 'nx-box', 'nx-rebind', 'nx-is']);
export const nextEnc = pick(['nx-badstate', 'nx-eatmethod', 'nx-encap']);
export const nextCm = pick(['nx-choose']);
export const nextComp = pick(['nx-dot', 'nx-adopt', 'nx-feedall']);
export const nextInh = pick(['nx-dup', 'nx-inherit', 'nx-override', 'nx-super']);
export const nextPoly = pick(['nx-iftype', 'nx-onecall', 'nx-duck', 'nx-oopsum']);
export const nextSp = pick(['nx-print', 'nx-str', 'nx-dunder']);
export const nextLab = pick(['nx-need', 'nx-pets', 'nx-playerimpl', 'nx-lab', 'nx-map']);
export const nextCap = pick(['nx-cap']);
export const nextOptMethod = pick(['nx-classmethod', 'nx-static', 'nx-toys', 'nx-single', 'nx-double']);
export const nextOptMore = pick(['nx-isorhas', 'nx-copy', ...nextComp.map((scene) => scene.id), ...nextSp.map((scene) => scene.id)]);
