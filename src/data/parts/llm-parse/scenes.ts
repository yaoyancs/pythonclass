import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** in 只判断子串是否出现。原文没有的日期用 None。 */
export const scenes: DraftScene[] = [
  {
    id: "llm-parse-in",
    title: "日期不在原文里",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "in 只回答这段字在不在",
      body: "通知里没有 2026-11-07。",
    },
    code: code(`notice = "周五晚上七点，在大学生活动中心举办Python交流会"
date = "2026-11-07"

if date is not None and date not in notice:
    print("不合格")
elif date is None:
    print("合格")`),
    expectedOutput: "不合格",
  },
  {
    id: "llm-parse-none",
    title: "没有日期就用 None",
    type: "modify",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "把 date 改成 None",
      body: "不要编一个日期。地点用原文里的「大学生活动中心」。",
    },
    code: code(`notice = "周五晚上七点，在大学生活动中心举办Python交流会"
date = "2026-11-07"

if date is not None and date not in notice:
    print("不合格")
elif date is None:
    print("合格")`),
    hints: [
      { level: 1, text: "原文没有这个日期字符串。" },
      { level: 2, text: "没有抽到的字段写成 None。" },
      { level: 3, text: "把 date = \"2026-11-07\" 改成 date = None。" },
    ],
    reveal: {
      title: "对照",
      body: "None 表示原文里没有。写成一个像日期的字符串，就是没有依据。",
    },
    expectedOutput: "合格",
  },
];
