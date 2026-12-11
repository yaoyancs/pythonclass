import { describe, expect, it } from 'vitest';
import { buildCalendarWeeks } from '../../src/data/calendar';
import { buildLesson } from '../../src/data/offerings/buildLesson';
import { offering2026S } from '../../src/data/offerings/2026S';
import { layoutMind } from '../../src/data/parts/review-map/layout';
import {
  BRANCHES,
  COMPARES,
  EDGES,
  SOLVE_STEPS,
  MAP_NAV,
  OVERVIEW,
  RELATIONS,
  TREES,
  allNodes,
  canonOf,
  knowledgeTargets,
  maxDepth,
} from '../../src/data/parts/review-map/map';

const SCENE_IDS = [
  'review-overview',
  'review-data',
  'review-flow',
  'review-struct',
  'review-fn',
  'review-oop',
  'review-mod',
  'review-links',
  'review-compare',
  'review-evolve',
  'review-close',
];

describe('lesson 10 knowledge map', () => {
  const spec = offering2026S.lectures.find((lecture) => lecture.id === 'lesson10')!;
  const lesson = buildLesson(spec);

  it('opens six threads instead of a lecture-by-lecture list', () => {
    expect(spec.title).toBe('知识脉络');
    expect(spec.parts).toEqual([]);
    expect(lesson.scenes.map((scene) => scene.id)).toEqual(SCENE_IDS);
    expect(lesson.scenes.map((scene) => scene.content.reviewMap?.mode)).toEqual([
      'tree', 'tree', 'tree', 'tree', 'tree', 'tree', 'tree', 'links', 'compare', 'evolve', 'close',
    ]);
    expect(OVERVIEW.children?.map((node) => node.title)).toEqual([
      '数据表示', '流程控制', '数据结构', '函数设计', '面向对象', '模块化设计',
    ]);
    expect(OVERVIEW.children?.every((node) => node.children?.every((child) => !child.children?.length))).toBe(true);
    expect(RELATIONS.map((item) => item.title)).toEqual([
      '对象与引用', '遍历与迭代', '名称与作用域', '调用与执行', '符号与语法', '抽象与复用',
    ]);
    expect(COMPARES).toHaveLength(4);
    expect(SOLVE_STEPS.map((step) => step.thread)).toEqual([
      '数据表示', '流程控制', '数据结构', '函数设计', '面向对象', '模块化设计',
    ]);
    const week = buildCalendarWeeks(offering2026S.lectures).find((item) =>
      item.lectures?.some((lecture) => lecture.id === 'lesson10'),
    );
    expect(week?.week).toBe(12);
    expect(MAP_NAV.filter((item) => item.group === 'thread').map((item) => item.label)).toEqual([
      '总图', '数据', '流程控制', '数据结构', '函数', '对象', '模块',
    ]);
    expect(MAP_NAV.filter((item) => item.group === 'review').map((item) => item.label)).toEqual([
      '关联', '对比', '案例',
    ]);
  });

  it('links only to scenes that exist, and leaves out untaught topics', () => {
    const byLesson = new Map(offering2026S.lectures.map((item) => [item.id, buildLesson(item)]));
    for (const target of knowledgeTargets()) {
      const host = byLesson.get(target.lessonId);
      expect(host, target.lessonId).toBeDefined();
      expect(
        host?.scenes.some((scene) => scene.id === target.sceneId),
        `${target.lessonId}/${target.sceneId}`,
      ).toBe(true);
    }
    for (const edge of EDGES) {
      expect(canonOf(edge.from), edge.from).toBeDefined();
      expect(canonOf(edge.to), edge.to).toBeDefined();
    }
    for (const relation of RELATIONS) {
      const walk = (node: { id: string; ref?: string; children?: { id: string; ref?: string; children?: never[] }[] }) => {
        if (node.ref) expect(canonOf(node.ref), node.ref).toBeDefined();
        node.children?.forEach(walk);
      };
      walk(relation.root);
    }
    const banned = /JSON|json|文件读写|classmethod|staticmethod|open\(|with open|数据持久化/;
    for (const node of allNodes()) {
      expect(`${node.title}\n${node.note}\n${node.code ?? ''}`, node.id).not.toMatch(banned);
    }
    expect(BRANCHES).toHaveLength(6);
  });

  it('lays each thread out as a left-to-right tree without overlapping nodes', () => {
    for (const tree of Object.values(TREES)) {
      const { boxes } = layoutMind(tree, () => true);
      const byId = new Map(boxes.map((box) => [box.id, box]));
      for (const box of boxes) {
        if (!box.parentId) continue;
        const parent = byId.get(box.parentId);
        expect(parent, box.id).toBeDefined();
        expect(box.x).toBeGreaterThan(parent!.x + parent!.w - 1);
      }
      for (let i = 0; i < boxes.length; i += 1) {
        for (let j = i + 1; j < boxes.length; j += 1) {
          const a = boxes[i]!;
          const b = boxes[j]!;
          const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
          expect(overlap, `${a.id} 与 ${b.id}`).toBe(false);
        }
      }
      expect(maxDepth(tree)).toBeGreaterThan(0);
    }
  });
});
