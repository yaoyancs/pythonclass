import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

const ACCEPT = `import json

def accept(activity, notice):
    if activity["place"] is None:
        return False
    if activity["date"] is not None and activity["date"] not in notice:
        return False
    if (
        activity["deadline"] is not None
        and activity["date"] is not None
        and activity["deadline"] > activity["date"]
    ):
        return False
    return True
`;

/** 保存与否由 accept 决定。 */
export const scenes: DraftScene[] = [
  {
    id: "llm-check-reject",
    title: "不通过就不保存",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "日期不在通知里，不写入 activity.json",
      body: "函数必须用到参数 notice。",
    },
    code: code(`${ACCEPT}
notice = "周五晚上七点，在大学生活动中心举办Python交流会"
activity = {
    "place": "大学生活动中心",
    "date": "2026-11-07",
    "deadline": None,
}

if accept(activity, notice):
    with open("activity.json", "w", encoding="utf-8") as f:
        json.dump(activity, f, ensure_ascii=False)
    print("已保存")
else:
    print("不合格")`),
    expectedOutput: "不合格",
  },
  {
    id: "llm-check-save",
    title: "通过才写入",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "date 为 None，地点来自原文",
      body: "这一次会打印「已保存」。",
    },
    code: code(`${ACCEPT}
notice = "周五晚上七点，在大学生活动中心举办Python交流会"
activity = {
    "place": "大学生活动中心",
    "date": None,
    "deadline": None,
}

if accept(activity, notice):
    with open("activity.json", "w", encoding="utf-8") as f:
        json.dump(activity, f, ensure_ascii=False)
    print("已保存")
else:
    print("不合格")`),
    expectedOutput: "已保存",
  },
];
