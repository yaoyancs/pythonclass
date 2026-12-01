import type { DraftScene } from "../../../types/scene";

/** 第 10 讲：自定义模块的课上对照。 */
export const scenes: DraftScene[] = [
  {
    id: "class-close-check",
    title: "课上验收",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "shop.py 与 main.py",
      bulletPoints: [
        "Order 接收 name、price、cups，line_total 返回单价乘杯数",
        "单独运行 shop.py 会执行自测；main.py import shop 后再算一次，得到 32",
        "调用写 shop.Order，不用 import *",
      ],
    },
  },
  {
    id: "class-close-homework",
    title: "课后作业",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "课后作业",
      bulletPoints: [],
    },
  },
];
