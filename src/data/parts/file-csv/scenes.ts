import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** 关掉文件，以及字符串和字节。CSV 用来对照同一种数据的另一种写法。 */
export const scenes: DraftScene[] = [
  {
    id: "file-close-miss",
    title: "异常之后还关得上吗",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "10 / 0 挡在 close 前面，文件还开着",
      body: "打开占用资源。写入还可能留在缓冲区。close 负责释放，并刷出缓冲区。",
    },
    code: code(`f = open("data.txt", "w", encoding="utf-8")
try:
    f.write("还没关掉")
    n = 10 / 0
    f.close()
except ZeroDivisionError:
    print(f.closed)
    f.close()
    print(f.closed)`),
    expectedOutput: `False
True`,
  },
  {
    id: "file-close-with",
    title: "with 负责关掉",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "块里出错，退出时仍会关闭",
      body: "with 不是文件专有写法，是在管一种用完要还的资源。",
    },
    code: code(`try:
    with open("data.txt", "w", encoding="utf-8") as f:
        f.write("交给 with")
        n = 10 / 0
except ZeroDivisionError:
    print(f.closed)`),
    expectedOutput: "True",
  },
  {
    id: "file-text-bytes",
    title: "字符和字节",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "文本模式按 encoding 把字节换成 str",
      body: "中 占 3 个字节。b 模式读到的是 bytes，这一讲先分清两边。",
    },
    code: code(`text = "Hi中"
raw = text.encode("utf-8")
print(len(text))
print(len(raw))
print(raw.decode("utf-8"))`),
    expectedOutput: `2
5
Hi中`,
  },
  {
    id: "file-csv-row",
    title: "同一份数据写成表格",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "CSV 适合一行一条、列固定的记录",
      body: "读回来的格子是字符串。要计算先 int。",
    },
    code: code(`import csv

with open("usage.csv", "w", encoding="utf-8", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["app", "minutes"])
    writer.writerow(["微信", 86])

with open("usage.csv", "r", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

print(rows[0]["app"], int(rows[0]["minutes"]))`),
    expectedOutput: "微信 86",
  },
];
