import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

/** 多个会话：目录、路径、改名。文件名标识，路径定位。 */
export const scenes: DraftScene[] = [
  {
    id: "file-os-where",
    title: "程序在哪个目录找文件",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "相对路径从当前目录算起",
      body: "练习区的当前目录在网页里。本机上就是你打开的那个文件夹。",
    },
    code: code(`import os

path = "chats/001.json"
print(os.path.dirname(path))
print(os.path.basename(path))`),
    expectedOutput: `chats
001.json`,
  },
  {
    id: "file-os-sessions",
    title: "一次会话一个文件",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "makedirs 可建多层。exist_ok=True 时，目录已在也不报错",
      bulletPoints: [
        "exists：路径在不在",
        "isdir：是不是目录",
        "isfile：是不是文件",
      ],
    },
    code: code(`import json
import os

os.makedirs("chats", exist_ok=True)
path = os.path.join("chats", "001.json")
history = [{"role": "user", "text": "列表和元组有什么区别？"}]
with open(path, "w", encoding="utf-8") as f:
    json.dump(history, f, ensure_ascii=False)

print(os.path.isdir("chats"))
print(os.path.isfile(path))
print(os.path.basename(path))`),
    expectedOutput: `True
True
001.json`,
  },
  {
    id: "file-os-rename",
    title: "换一个会话文件名",
    type: "modify",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "dirname 取目录，basename 取文件名，join 再拼回去",
      body: "改完后目录里应能看到 today.json。",
    },
    code: code(`import os

os.makedirs("chats", exist_ok=True)
with open("chats/001.json", "w", encoding="utf-8") as f:
    f.write("[]\\n")

folder = os.path.dirname("chats/001.json")
name = os.path.basename("chats/001.json")
new_path = os.path.join(folder, "today.json")
# 在这里把 001.json 改名为 today.json
print(name)
print(sorted(os.listdir("chats")))`),
    hints: [
      { level: 1, text: "os.rename(旧路径, 新路径)。" },
      { level: 2, text: "旧路径是 os.path.join(folder, name)，新路径已经放在 new_path。" },
      {
        level: 3,
        text: `import os

os.makedirs("chats", exist_ok=True)
with open("chats/001.json", "w", encoding="utf-8") as f:
    f.write("[]\\n")

folder = os.path.dirname("chats/001.json")
name = os.path.basename("chats/001.json")
new_path = os.path.join(folder, "today.json")
os.rename(os.path.join(folder, name), new_path)
print(name)
print(sorted(os.listdir("chats")))`,
      },
    ],
    reveal: {
      title: "路径把一次会话从别的会话里分开",
      body: "改的是名字和位置。文件里的字节要等写入才会变。",
    },
    expectedOutput: `001.json
['today.json']`,
  },
];
