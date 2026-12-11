import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { buildLesson } from '../../src/data/offerings/buildLesson';
import { offering2026S } from '../../src/data/offerings/2026S';
import { SELF_STEPS, type SelfStep } from '../../src/data/parts/self-bind/flow';
import { applyLive, DANGO, LIVE_STEPS, ORANGE } from '../../src/data/parts/pet-live/flow';
import { TEACHER_CUES } from '../../src/data/teacher/finaleScripts';

function expectRunnable(step: SelfStep, label: string) {
  const lines = step.code.split('\n');
  if (step.focus != null) {
    expect(step.focus, label).toBeGreaterThanOrEqual(1);
    expect(step.focus, label).toBeLessThanOrEqual(lines.length);
  }
  for (const line of step.focusLines ?? []) {
    expect(line, label).toBeGreaterThanOrEqual(1);
    expect(line, label).toBeLessThanOrEqual(lines.length);
  }
  if (!step.output) return;
  try {
    const out = execFileSync('python3', ['-c', step.code], { encoding: 'utf8' }).trim();
    expect(out, label).toBe(step.output.trim());
  } catch (error) {
    const stderr = String((error as { stderr?: Buffer | string }).stderr ?? '');
    expect(stderr, label).toContain(step.output.trim());
  }
}

describe('lesson 9 finale', () => {
  const lesson = buildLesson(offering2026S.lectures.find((item) => item.id === 'lesson09')!);

  it('runs every self-binding example as real Python', () => {
    for (const [kind, steps] of Object.entries(SELF_STEPS)) {
      steps.forEach((step, index) => expectRunnable(step, `${kind}#${index}`));
    }
  });

  it('keeps the two-pet buttons on the same rules as the class on screen', () => {
    let orange = { ...ORANGE };
    orange = applyLive(orange, 'feed', false).pet;
    orange = applyLive(orange, 'feed', false).pet;
    orange = applyLive(orange, 'play', false).pet;
    expect(orange.energy).toBe(50);
    expect(DANGO.energy).toBe(80);
    const fed = applyLive({ ...DANGO }, 'feed', false);
    expect(orange.energy).toBe(50);
    expect(fed.pet.energy).toBe(90);
    const shown = LIVE_STEPS[4]!.code;
    expect(shown).toContain('def feed(self, amount=10):');
    expect(shown).toContain('self.energy += amount');
    expect(shown).toContain('self.energy -= 20');
    expect(shown).not.toContain('max(');
    expect(shown).not.toContain('min(');
    const calling = LIVE_STEPS.at(-1)!.code;
    expect(calling).toContain('self.show()');
    const out = execFileSync('python3', ['-c', `${calling}\np1.feed()\np2.feed()`], { encoding: 'utf8' }).trim();
    expect(out).toBe('橘子 60\n团子 90');
  });

  it('gives the core scenes a teacher script that stays off the slide', () => {
    const core = lesson.scenes.filter((scene) => {
      const part = Number(scene.partId);
      return part >= 1 && part <= 10;
    });
    expect(core.length).toBeGreaterThan(20);
    for (const scene of core) {
      const cue = TEACHER_CUES[scene.id];
      expect(cue, scene.id).toBeDefined();
      expect(cue?.say.length, scene.id).toBeGreaterThan(0);
      expect(scene.content.body ?? '', scene.id).not.toContain(cue!.say[0]!);
    }
    for (const id of [
      'review-overview', 'review-data', 'review-flow', 'review-struct', 'review-fn',
      'review-oop', 'review-mod', 'review-links', 'review-compare', 'review-evolve', 'review-close',
    ]) {
      expect(TEACHER_CUES[id]?.summary.length, id).toBeGreaterThan(0);
    }
    expect(lesson.scenes.some((scene) => scene.id === 'review-overview')).toBe(false);
    const lesson10 = buildLesson(offering2026S.lectures.find((item) => item.id === 'lesson10')!);
    expect(lesson10.scenes.some((scene) => scene.id === 'review-overview')).toBe(true);
    expect(lesson.scenes.some((scene) => /@classmethod|@staticmethod/.test(scene.code?.initial ?? ''))).toBe(false);
  });

  it('runs the standard-library examples', () => {
    for (const id of ['lib-math', 'lib-daily']) {
      const scene = lesson.scenes.find((item) => item.id === id)!;
      const out = execFileSync('python3', ['-c', scene.code!.initial], { encoding: 'utf8' }).trim();
      expect(out, id).toBe(scene.expectedOutput!.trim());
    }
  });
});
