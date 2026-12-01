import type { DraftScene } from "../../../types/scene";

/** 邻座交换一组新输入。 */
export const scenes: DraftScene[] = [
  {
    id: "llm-close-swap",
    title: "交换后重跑",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "用邻座没见过的输入再跑一次",
      bulletPoints: [
        "scores = [60]，输出 1",
        "通知里没有日期时，不出现 activity.json",
      ],
    },
  },
  {
    id: "llm-close-homework",
    title: "课后作业",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "课后作业",
      bulletPoints: [],
    },
  },
];
