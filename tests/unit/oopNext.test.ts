import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { NEXT_PAGES, nextView } from '../../src/data/parts/oop-next/flow';
import { OOP_STEPS, type OopStep } from '../../src/data/parts/shop-class/oopFlow';

function expectRunnable(step: OopStep, label: string) {
  const lines = step.code.split('\n');
  if (step.focus != null) {
    expect(step.focus, label).toBeGreaterThanOrEqual(1);
    expect(step.focus, label).toBeLessThanOrEqual(lines.length);
  }
  for (const line of step.focusLines ?? []) {
    expect(line, label).toBeGreaterThanOrEqual(1);
    expect(line, label).toBeLessThanOrEqual(lines.length);
  }
  if (!step.output || !step.code.includes('print(')) return;
  try {
    const out = execFileSync('python3', ['-c', step.code], { encoding: 'utf8' }).trim();
    expect(out, label).toBe(step.output.trim());
  } catch (error) {
    const stderr = String((error as { stderr?: Buffer | string }).stderr ?? '');
    expect(stderr, label).toContain(step.output.trim());
  }
}

describe('oop next demos', () => {
  it('matches Python when a step shows output', () => {
    for (const page of NEXT_PAGES) {
      page.steps.forEach((step, index) => expectRunnable(step, `${page.id}#${index}`));
    }
  });

  it('points arrows into the next box instead of across a row', () => {
    const ids = ['nx-iftype', 'nx-onecall', 'nx-duck', 'nx-cap', 'nx-classmethod', 'nx-static', 'nx-toys', 'nx-double', 'nx-copy', 'nx-dot', 'nx-adopt', 'nx-feedall', 'nx-str'];
    for (const id of ids) {
      const page = NEXT_PAGES.find((item) => item.id === id)!;
      page.frames.forEach((_, phase) => {
        const view = nextView(id, phase);
        const boxes = view.boxes.filter((item) => item.show);
        for (let i = 0; i < boxes.length; i += 1) {
          for (let j = i + 1; j < boxes.length; j += 1) {
            const a = boxes[i]!;
            const b = boxes[j]!;
            const overlap = a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
            expect(overlap, `${id}#${phase} ${a.id}/${b.id}`).toBe(false);
          }
        }
        for (const item of view.edges.filter((edgeItem) => edgeItem.show)) {
          expect(item.x2, `${id}#${phase}`).toBeGreaterThan(item.x1);
          expect(item.elbow, `${id}#${phase}`).toBe(true);
        }
      });
    }
  });

  it('keeps class demos aligned with the code on screen', () => {
    for (const [kind, steps] of Object.entries(OOP_STEPS)) {
      steps.forEach((step, index) => expectRunnable(step, `${kind}#${index}`));
    }
  });
});
