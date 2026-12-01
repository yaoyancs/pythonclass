import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** 文件里的文本和程序里的字典不是一回事。对话历史用 JSON 整份读写。 */
export const scenes: DraftScene[] = [
  {
    id: "file-json-write-dict",
    title: "write 要的是字符串",
    type: "predict",
    layout: "split",
    editorSide: "left",
    content: {
      body: "data 是字典。直接 write 会怎样？",
    },
    code: code(`data = {"app": "微信", "minutes": 86}

try:
    with open("data.txt", "w", encoding="utf-8") as f:
        f.write(data)
    print("写进去了")
except TypeError as e:
    print(type(e).__name__)`),
    prediction: {
      question: "为什么不能把字典直接 write 进文本文件？",
      options: [
        { id: "type", label: "write 需要 str。字典得先变成文本", isCorrect: true },
        { id: "ok", label: "可以。文件会按字典保存" },
        { id: "mode", label: "换成 a 模式就可以" },
      ],
    },
    reveal: {
      title: "程序里的结构和文件里的字节是两套表示",
      body: "变成文本叫序列化，读回结构叫反序列化。TXT 要自己约定规则，CSV 适合表格，JSON 能保存嵌套结构。",
    },
    expectedOutput: "TypeError",
  },
  {
    id: "file-json-dump",
    title: "保存并恢复对话",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "ensure_ascii=False 才把中文写成汉字",
      body: "没有 history.json 时，加载得到空列表。",
    },
    code: code(`import json

def save_history(history):
    with open("history.json", "w", encoding="utf-8") as f:
        json.dump(history, f, ensure_ascii=False, indent=4)

def load_history():
    try:
        with open("history.json", "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

history = [
    {"role": "user", "text": "列表和元组有什么区别？"},
    {"role": "ai", "text": "列表可变，元组不可变。"},
]
save_history(history)
loaded = load_history()
print(loaded[0]["role"])
print(loaded[1]["text"])
print(len(loaded))`),
    expectedOutput: `user
列表可变，元组不可变。
2`,
  },
  {
    id: "file-json-rewrite",
    title: "JSON 为什么要整份重写",
    type: "modify",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "先读出列表，追加一条，再 save_history",
      body: "打印应有 3 条。不要把新的字典直接追加到文件末尾。",
    },
    code: code(`import json

def save_history(history):
    with open("history.json", "w", encoding="utf-8") as f:
        json.dump(history, f, ensure_ascii=False, indent=4)

def load_history():
    try:
        with open("history.json", "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

history = [
    {"role": "user", "text": "列表和元组有什么区别？"},
    {"role": "ai", "text": "列表可变，元组不可变。"},
]
save_history(history)

# 再记一条：用户问「能举个例子吗？」
print(len(load_history()))`),
    hints: [
      { level: 1, text: "用 load_history() 拿到列表，append 一条字典，再 save_history。" },
      { level: 2, text: "新的一条是 {\"role\": \"user\", \"text\": \"能举个例子吗？\"}。" },
      {
        level: 3,
        text: `import json

def save_history(history):
    with open("history.json", "w", encoding="utf-8") as f:
        json.dump(history, f, ensure_ascii=False, indent=4)

def load_history():
    try:
        with open("history.json", "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

history = [
    {"role": "user", "text": "列表和元组有什么区别？"},
    {"role": "ai", "text": "列表可变，元组不可变。"},
]
save_history(history)

history = load_history()
history.append({"role": "user", "text": "能举个例子吗？"})
save_history(history)
print(len(load_history()))`,
      },
    ],
    reveal: {
      title: "格式决定怎么改文件",
      body: "一行一条的 TXT 可以直接 a。JSON 是一整份列表，中间插一条会把文件弄坏，所以要读出来、改内存里的列表、再整份写回。",
    },
    expectedOutput: "3",
  },
];
