import type { DraftScene } from '../../../types/scene';

/** 最后 20 分钟：按知识关系回顾，不按第 1 讲到第 9 讲目录。 */
export const reviewAtlas: DraftScene[] = [
  {
    id: 'review-panorama',
    title: '数据、计算、组织',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'panorama' } },
  },
  {
    id: 'review-types',
    title: '数据类型与数据组织',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'types' } },
  },
  {
    id: 'review-control',
    title: '控制结构与问题求解',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'control' } },
  },
  {
    id: 'review-objects',
    title: '对象机制',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'objects' } },
  },
  {
    id: 'review-organize',
    title: '函数知识体系',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'functions' } },
  },
  {
    id: 'review-solve',
    title: '从语法到编程',
    type: 'explain',
    layout: 'fullscreen',
    content: { reviewMap: { mode: 'solve' } },
  },
  {
    id: 'review-close',
    title: '课程结束',
    type: 'summary',
    layout: 'fullscreen',
    content: {
      headline: '从学习 Python 到学会编程',
      clickLines: [
        '语法，是表达思想的工具。',
        '数据结构，是组织信息的方式。',
        '算法，是解决问题的过程。',
        '程序设计，是将想法转化为现实的能力。',
        'AI 可以帮助我们编写代码，但理解、判断与创造仍然需要我们自己。',
        '课程结束，编程才刚刚开始。',
      ],
    },
  },
];
