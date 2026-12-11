import type { DraftScene } from '../../../types/scene';

/** 总图、六条主线、横向关联、对比、案例，最后结课。不按讲次目录回放。 */
export const reviewAtlas: DraftScene[] = [
  {
    id: 'review-overview',
    title: '全课程知识体系',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'tree', tree: 'overview' } },
  },
  {
    id: 'review-data',
    title: '数据表示',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'tree', tree: 'data' } },
  },
  {
    id: 'review-flow',
    title: '流程控制',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'tree', tree: 'flow' } },
  },
  {
    id: 'review-struct',
    title: '数据结构',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'tree', tree: 'struct' } },
  },
  {
    id: 'review-fn',
    title: '函数设计',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'tree', tree: 'fn' } },
  },
  {
    id: 'review-oop',
    title: '面向对象',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'tree', tree: 'oop' } },
  },
  {
    id: 'review-mod',
    title: '模块化设计',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'tree', tree: 'mod' } },
  },
  {
    id: 'review-links',
    title: '跨章节知识关联',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'links' } },
  },
  {
    id: 'review-compare',
    title: '核心知识对比',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'compare' } },
  },
  {
    id: 'review-evolve',
    title: '案例',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'evolve' } },
  },
  {
    id: 'review-close',
    title: '结课',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'close' } },
  },
];
