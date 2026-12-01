import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** 人写规格，模型起草，Python 决定是否保存。 */
export const scenes: DraftScene[] = [
  {
    id: "llm-tool-roles",
    title: "分工",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "模型起草，Python 验收",
      bulletPoints: [
        "人写规格和期望输出",
        "模型起草函数",
        "Python 做 int、比较、in、是否保存",
        "终端运行",
        "打开文件验收",
      ],
    },
  },
  {
    id: "llm-tool-date",
    title: "截止日期晚于活动",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "字段齐全，日期关系仍可能不对",
      body: "YYYY-MM-DD 可以按字符串比较先后。这个判断由程序做。",
    },
    code: code(`activity = {
    "date": "2026-11-20",
    "deadline": "2026-11-21",
}
if activity["deadline"] > activity["date"]:
    print("不合格")
else:
    print("已保存")`),
    expectedOutput: "不合格",
  },
];
