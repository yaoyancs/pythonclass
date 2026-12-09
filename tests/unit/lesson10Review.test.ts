import { describe, expect, it } from 'vitest';
import { buildCalendarWeeks } from '../../src/data/calendar';
import { buildLesson } from '../../src/data/offerings/buildLesson';
import { offering2026S } from '../../src/data/offerings/2026S';
import { knowledgeTargets, LINKS, findNode } from '../../src/data/parts/review-map/map';

describe('lesson 10 knowledge panorama', () => {
  const spec = offering2026S.lectures.find((lecture) => lecture.id === 'lesson10')!;
  const lesson = buildLesson(spec);

  it('opens on the relationship map, not a lecture-by-lecture list', () => {
    expect(spec.title).toBe('知识脉络');
    expect(spec.parts).toEqual([]);
    expect(lesson.scenes.map((scene) => scene.id)).toEqual([
      'review-panorama',
      'review-types',
      'review-control',
      'review-objects',
      'review-organize',
      'review-solve',
      'review-close',
    ]);
    expect(lesson.scenes[0]?.content.reviewMap?.mode).toBe('panorama');
    expect(lesson.scenes.at(-1)?.content.headline).toBe('从学习 Python 到学会编程');
    const week = buildCalendarWeeks(offering2026S.lectures).find((item) =>
      item.lectures?.some((lecture) => lecture.id === 'lesson10'),
    );
    expect(week?.week).toBe(12);
  });

  it('links only to scenes that exist in the taught lectures', () => {
    const byLesson = new Map(offering2026S.lectures.map((item) => [item.id, buildLesson(item)]));
    for (const target of knowledgeTargets()) {
      const lesson = byLesson.get(target.lessonId);
      expect(lesson, target.lessonId).toBeDefined();
      expect(
        lesson?.scenes.some((scene) => scene.id === target.sceneId),
        `${target.lessonId}/${target.sceneId}`,
      ).toBe(true);
    }
    for (const link of LINKS) {
      expect(findNode(link.from), link.from).toBeDefined();
      expect(findNode(link.to), link.to).toBeDefined();
    }
  });
});
