import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** open 得到文件对象；读的是位置；w 一打开就截断。 */
export const scenes: DraftScene[] = [
  {
    id: "file-open-object",
    title: "f 里不是文件内容",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "hello.txt 在存储里，f 引用文件对象，s 才是读进内存的字符串",
      body: "先看 type(f)，再 read。",
    },
    code: code(`with open("hello.txt", "w", encoding="utf-8") as f:
    f.write("Hi中")

f = open("hello.txt", "r", encoding="utf-8")
print(type(f).__name__)
s = f.read()
print(s)
print(type(s).__name__)
f.close()`),
    expectedOutput: `TextIOWrapper
Hi中
str`,
  },
  {
    id: "file-open-twice",
    title: "第二次 read 是空的",
    type: "predict",
    layout: "split",
    editorSide: "left",
    content: {
      body: "连续两次 read()，第二次打印什么？",
    },
    code: code(`with open("demo.txt", "w", encoding="utf-8") as f:
    f.write("Python\\nHello\\nWorld\\n")

f = open("demo.txt", "r", encoding="utf-8")
print(repr(f.read()))
print(repr(f.read()))
f.close()`),
    prediction: {
      question: "第二次 read() 为什么没有刚才那些字？",
      options: [
        { id: "eof", label: "已经读到末尾。内容还在文件里", isCorrect: true },
        { id: "gone", label: "read() 会把文件内容删掉" },
        { id: "same", label: "两次都是完整的三行" },
      ],
    },
    reveal: {
      title: "读的是当前位置往后的内容",
      body: "文件没被删。下一次读取从上次停下的地方继续。",
    },
    expectedOutput: `'Python\\nHello\\nWorld\\n'
''`,
  },
  {
    id: "file-open-line",
    title: "换行也是内容",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "readline() 带回 \\n。seek(0) 回到开头再读",
      bulletPoints: [
        "read()：剩下的全部，得到 str",
        "read(n)：最多 n 个字符，得到 str",
        "readline()：下一行，得到 str",
        "readlines()：剩下的各行，得到 list",
        "for line in f：一次一行",
      ],
      body: "这里用字符帮助看位置。文本模式的 tell()、seek() 不能按任意字符下标随便跳。",
    },
    code: code(`with open("demo.txt", "w", encoding="utf-8") as f:
    f.write("Python\\nHello\\n")

f = open("demo.txt", "r", encoding="utf-8")
print(repr(f.readline()))
print(repr(f.read(3)))
f.seek(0)
print(repr(f.read()))
f.close()`),
    expectedOutput: `'Python\\n'
'Hel'
'Python\\nHello\\n'`,
  },
  {
    id: "file-open-truncate",
    title: "w 一打开就清空",
    type: "predict",
    layout: "split",
    editorSide: "left",
    content: {
      body: "还没 write，原来的 Hello 还在吗？",
    },
    code: code(`with open("data.txt", "w", encoding="utf-8") as f:
    f.write("Hello\\n")

f = open("data.txt", "w", encoding="utf-8")
f.close()

with open("data.txt", "r", encoding="utf-8") as f:
    print(repr(f.read()))`),
    prediction: {
      question: "成功用 w 打开已有文件时，内容什么时候没了？",
      options: [
        { id: "open", label: "open 成功时就已经截断，不必等到 write", isCorrect: true },
        { id: "write", label: "要等 write 执行，才会清掉旧内容" },
        { id: "close", label: "要等 close，才会清掉旧内容" },
      ],
    },
    reveal: {
      title: "先记住四种",
      body: "r：在就读，不在就报错。w：在就清空再写，不在就创建。a：在就接到末尾，不在就创建。x：在就报错，不在就创建。+、b、t 以后再加。",
    },
    expectedOutput: "''",
  },
  {
    id: "file-open-append",
    title: "新的一行接到末尾",
    type: "modify",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "第二次不要再用 w。用户和 AI 各占一行",
      body: "读回应看到四行。",
    },
    code: code(`with open("chat.txt", "w", encoding="utf-8") as f:
    f.write("用户 列表和元组有什么区别？\\n")
    f.write("AI 列表可变，元组不可变。\\n")

with open("chat.txt", "w", encoding="utf-8") as f:
    f.write("用户 能举个例子吗？")
    f.write("AI 列表可以 append。\\n")

with open("chat.txt", "r", encoding="utf-8") as f:
    print(f.read().strip())`),
    hints: [
      { level: 1, text: "第二次仍是 w，前两行会被清空。" },
      { level: 2, text: "第三行末尾没有 \\n，会和第四行粘在一起。" },
      {
        level: 3,
        text: `with open("chat.txt", "w", encoding="utf-8") as f:
    f.write("用户 列表和元组有什么区别？\\n")
    f.write("AI 列表可变，元组不可变。\\n")

with open("chat.txt", "a", encoding="utf-8") as f:
    f.write("用户 能举个例子吗？\\n")
    f.write("AI 列表可以 append。\\n")

with open("chat.txt", "r", encoding="utf-8") as f:
    print(f.read().strip())`,
      },
    ],
    reveal: {
      title: "纯文本可以追加",
      body: "一行一条消息时，a 能接在末尾。后面换成 JSON 列表，就不能只追加了。",
    },
    expectedOutput: `用户 列表和元组有什么区别？
AI 列表可变，元组不可变。
用户 能举个例子吗？
AI 列表可以 append。`,
  },
];
