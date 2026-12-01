import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** 模型可以起草，验收仍是 4、108、3。忘了 int 时数字会拼成字符串。 */
export const scenes: DraftScene[] = [
  {
    id: "llm-request-brief",
    title: "对话里只贴规格",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "让 Trae 或 Cursor 起草，自己在终端运行",
      bulletPoints: [
        "杯数 <= 0 的记录丢弃",
        "统计有效单数、总营业额、各饮品杯数",
        "写入 summary.json",
        "读回打印 4、108、3",
      ],
      body: "对话框里的代码不算做完。打开 summary.json 再核对。",
    },
  },
  {
    id: "llm-request-int",
    title: "忘了 int 就不是 108",
    type: "modify",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "单价和杯数是字符串，直接相加会得到 162",
      body: "改到打印 32。",
    },
    code: code(`price = "16"
cups = "2"
print(price + cups)`),
    hints: [
      { level: 1, text: "字符串相加是拼接，不是算钱。" },
      { level: 2, text: "先 int，再相乘。" },
      { level: 3, text: 'price = "16"\ncups = "2"\nprint(int(price) * int(cups))' },
    ],
    reveal: {
      title: "对照",
      body: "模型若漏掉 int，总营业额不会是 108。",
    },
    expectedOutput: "32",
  },
];
