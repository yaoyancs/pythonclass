import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** 规格先写在幻灯片上。能运行只说明没有报错。 */
export const scenes: DraftScene[] = [
  {
    id: "llm-why-spec",
    title: "规格",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "及格：score >= 60。先写期望，再运行",
      bulletPoints: [
        "[59, 60, 61] → 2",
        "[60] → 1",
        "[] → 0",
      ],
    },
  },
  {
    id: "llm-why-court",
    title: "这段代码现在的输出",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "条件是 x > 60，60 没有被计入",
      body: "输出是 1。按规格应是 2。",
    },
    code: code(`scores = [59, 60, 61]
count = 0
for x in scores:
    if x > 60:
        count += 1
print(count)`),
    expectedOutput: "1",
  },
  {
    id: "llm-why-boundary",
    title: "改到和期望一致",
    type: "modify",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "把条件改成大于或等于 60",
      body: "这一题的期望是 1。",
    },
    code: code(`scores = [60]
count = 0
for x in scores:
    if x > 60:
        count += 1
print(count)`),
    hints: [
      { level: 1, text: "60 应当计入。" },
      { level: 2, text: "运算符 > 不包含相等。" },
      { level: 3, text: "把 x > 60 改成 x >= 60。" },
    ],
    reveal: {
      title: "对照",
      body: "只跑 [80, 90] 看不出这个错误。等于 60 的输入可以。",
    },
    expectedOutput: "1",
  },
];
