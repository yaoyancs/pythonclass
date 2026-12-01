import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** 先问数据去哪了，再看文件里到底是什么。 */
export const scenes: DraftScene[] = [
  {
    id: "file-why-gone",
    title: "程序结束了，数据去哪了",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "messages 只在这一次运行里",
      bulletPoints: [
        "关掉再运行，列表是空的",
        "微信关掉再开，聊天还在",
        "游戏退出再进，进度还在",
      ],
      body: "变量给这次运行用。要跨过程序结束，得把数据放到文件里。",
    },
    code: code(`messages = []
# 课堂上先用 input 收几条，输入 exit 结束，再整段重新运行
while False:
    msg = input("记录内容：")
    if msg == "exit":
        break
    messages.append(msg)

messages = ["列表和元组有什么区别？", "能举个例子吗？"]
print(messages)`),
    expectedOutput: "['列表和元组有什么区别？', '能举个例子吗？']",
  },
  {
    id: "file-why-model",
    title: "数据从哪来，到哪去",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "前面学的是中间：怎么处理数据。文件补上两端",
      bulletPoints: [
        "input()：从键盘进来",
        "print()：送到屏幕",
        "read()：从文件进来",
        "write()：写回文件",
      ],
      body: "文件也是输入输出。处理仍用前面的类型、分支、循环、容器和函数。",
    },
  },
  {
    id: "file-why-bytes",
    title: "文件里存的是字节",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "Hi中：2 个英文字符 + 1 个汉字 = 5 个字节",
      body: "文件名用来标识，路径用来找到它。内容是一串字节。格式约定怎么解释这些字节，编码约定字符和字节怎么换。",
    },
    code: code(`text = "Hi中"
raw = text.encode("utf-8")
print(len(text))
print(len(raw))
print(raw.hex(" "))`),
    expectedOutput: `2
5
48 69 e4 b8 ad`,
  },
  {
    id: "file-why-ext",
    title: "改扩展名不会改内容",
    type: "predict",
    layout: "split",
    editorSide: "left",
    content: {
      body: "把 hello.txt 改名为 hello.jpg，字节变了吗？",
    },
    code: code(`name = "hello.txt"
raw = "Hi中".encode("utf-8")
name = "hello.jpg"
print(name)
print(raw.hex(" "))`),
    prediction: {
      question: "改名之后，文件内容变成图片了吗？",
      options: [
        { id: "same", label: "没有。扩展名变了，字节还是 48 69 e4 b8 ad", isCorrect: true },
        { id: "img", label: "变成了。扩展名决定文件里存什么" },
        { id: "err", label: "会报错。txt 不能改成 jpg" },
      ],
    },
    reveal: {
      title: "扩展名只是一种标识",
      body: "打开程序会按扩展名猜格式。猜错了，内容本身并没有变。",
    },
    expectedOutput: `hello.jpg
48 69 e4 b8 ad`,
  },
];
