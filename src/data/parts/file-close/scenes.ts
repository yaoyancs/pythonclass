import type { DraftScene } from "../../../types/scene";

/** 课上对照：数据怎样跨过这次运行。 */
export const scenes: DraftScene[] = [
  {
    id: "file-close-check",
    title: "课上验收",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "能指出数据在哪一步",
      bulletPoints: [
        "open 得到的是文件对象，read 得到的才是字符串",
        "第二次 read 为空，是因为读到了末尾，不是文件被删了",
        "w 在 write 之前就已经截断；一行一条的记录用 a 追加",
        "with 在块里出错时仍会关闭文件",
        "history.json：load 不到文件时得到 []；新增一条要先读、再改、再整份写回",
        "chats/001.json 能用 isfile 判断在不在，basename 取出文件名",
        "当日订单：Order 在 orders.py，main.py 只 import；对象先变成字典再写入 orders.json",
      ],
    },
  },
  {
    id: "file-close-homework",
    title: "课后作业",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "课后作业",
      bulletPoints: [],
    },
  },
];
