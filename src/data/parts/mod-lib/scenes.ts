import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** 第 9 讲后段：模块、包、库的区别，以及会反复遇到的标准库模块和第三方库。 */
const scenes: DraftScene[] = [
  {
    id: "lib-three",
    title: "三个词",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "模块、包、库",
      body: "math 写在模块这一列，同时属于标准库。库说的是来源，模块和包说的是被 import 的那一份。",
      gridTable: {
        headers: ["", "模块", "包", "库"],
        rows: [
          ["是什么", "可导入的代码", "放模块的文件夹", "一批模块和包"],
          ["例子", "pet.py、math", "pets", "标准库、NumPy"],
          ["代码里", "import pet", "import pets", "仍是 import"],
        ],
      },
    },
  },
  {
    id: "lib-import",
    title: "同一种 import",
    type: "explain",
    layout: "fullscreen",
    content: {
      body: "拿到名字之后，都用点号。左边的 pet 来自你写的 pet.py，右边的 math 来自标准库。",
      codeComparison: {
        left: {
          label: "自己写的模块",
          code: `import pet

p = pet.Cat("团子")
p.speak()`,
        },
        right: {
          label: "标准库中的模块",
          code: `import math

print(math.sqrt(16))
print(round(math.pi, 2))`,
        },
      },
    },
  },
  {
    id: "lib-ready",
    title: "math 从哪来",
    type: "predict",
    layout: "fullscreen",
    content: {
      codeSnippet: `import math
print(math.sqrt(16))`,
    },
    prediction: {
      question: "当前文件夹里，需要有一个 math.py 吗？",
      options: [
        { id: "file", label: "需要。和 pet.py 一样，要先有这个文件" },
        { id: "stdlib", label: "不需要。math 随 Python 一起提供", isCorrect: true },
      ],
    },
    reveal: {
      title: "math 已经在标准库里",
      body: "安装 Python 时，math 已经带上。import math 找到的是标准库中的模块。下一页在项目里没有 math.py 的情况下直接运行。",
    },
  },
  {
    id: "lib-math",
    title: "运行 math",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "math 随 Python 一起提供",
      body: "它是标准库中的模块。sqrt 开方，pi 是圆周率，ceil 向上取整。",
    },
    code: code(`import math

print(math.sqrt(16))
print(round(math.pi, 2))
print(math.ceil(2.1))
`),
    expectedOutput: `4.0
3.14
3`,
  },
  {
    id: "lib-daily",
    title: "日期、随机和 JSON",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "三个日常模块",
      body: "random.seed(9) 把这次抽取固定下来。from datetime import date 拿到的是名字 date。json.dumps 把字典写成一段文本。",
    },
    code: code(`import json
import random
from datetime import date

random.seed(9)
print(random.choice(["橘子", "团子", "奶茶"]))
print(date(2026, 12, 9).isoformat())
print(json.dumps({"name": "橘子", "hunger": 60}, ensure_ascii=False))
`),
    expectedOutput: `团子
2026-12-09
{"name": "橘子", "hunger": 60}`,
  },
  {
    id: "lib-stdlib",
    title: "标准库模块",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "标准库里先认识这些",
      body: "len 和 print 是内置函数，写出名字就能调用。下面这些是模块，先 import，再用点号取出里面的名字。",
      gridTable: {
        headers: ["模块", "用来做什么", "模块", "用来做什么"],
        rows: [
          ["math", "开方、取整", "collections", "计数"],
          ["random", "随机抽取", "statistics", "平均数"],
          ["datetime", "日期时间", "pathlib", "文件路径"],
          ["json", "字典转文本", "re", "查找文本"],
        ],
      },
    },
  },
  {
    id: "lib-third",
    title: "第三方库",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "这些库要单独安装",
      body: "做网站常见 Flask、Django、FastAPI，机器学习常见 scikit-learn、PyTorch。安装命令在下一页，这一页不运行。",
      gridTable: {
        headers: ["库", "用来做什么", "库", "用来做什么"],
        rows: [
          ["NumPy", "数组计算", "Pillow", "处理图片"],
          ["pandas", "表格数据", "pygame", "游戏画面"],
          ["Matplotlib", "画图", "jieba", "中文分词"],
          ["Requests", "网络请求", "openpyxl", "读写 Excel"],
        ],
      },
    },
  },
  {
    id: "lib-pip",
    title: "安装名和导入名",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "安装名有时和导入名不同",
      body: "标准库里的 math、random、json 打开 Python 就能 import。下面三行是第三方库：左边安装，右边才是代码里的名字。",
      gridTable: {
        headers: ["安装", "代码里"],
        rows: [
          ["pip install requests", "import requests"],
          ["pip install pillow", "from PIL import Image"],
          ["pip install scikit-learn", "import sklearn"],
        ],
      },
    },
  },
  {
    id: "lib-place",
    title: "对号入座",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "四个名字，各归其位",
      body: "math 是标准库中的模块。numpy 是第三方库 NumPy 里的包，使用前要安装。",
      gridTable: {
        headers: ["名字", "称呼", "从哪来"],
        rows: [
          ["pet", "模块", "自己写的 pet.py"],
          ["pets", "包", "自己建的文件夹"],
          ["math", "模块", "标准库，随 Python 提供"],
          ["numpy", "包，也叫库", "第三方库 NumPy"],
        ],
      },
    },
  },
];

export { scenes };
