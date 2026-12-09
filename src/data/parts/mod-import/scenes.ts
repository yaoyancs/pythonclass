import type { DraftScene } from "../../../types/scene";
import { MODULE_PET } from "../pet-game/catalog";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

const PET = MODULE_PET;

const MAIN = `from pet import Cat

p = Cat("团子")
p.speak()
`;

const PET_NAME = MODULE_PET.replace(
  'if __name__ == "__main__":',
  'print("pet 模块里的 __name__ 是:", __name__)\n\nif __name__ == "__main__":',
);

const MAIN_NAME = `import pet

print("main.py 里的 __name__ 是:", __name__)
p = pet.Cat("团子")
p.speak()
`;

/** 同一文件夹里的 pet.py 与 main.py，沿用本讲的 Cat。包目录只作结构演示。 */
const scenes: DraftScene[] = [
  {
    id: "mod-scale",
    title: "程序变大之后",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "游戏已经能玩。代码再变长，怎样拆开？",
      body: "函数、类、模块、包是不同的组织方式，不是一层必须套住下一层。",
      flowDiagram: [
        "语句    完成具体操作",
        "函数    组织可复用的操作",
        "类      组织相关数据与行为",
        "模块    组织相关代码与名称",
        "包      组织模块与子包",
      ],
    },
  },
  {
    id: "mod-import-ways",
    title: "三种 import",
    type: "explain",
    layout: "fullscreen",
    content: { importSwitch: true },
  },
  {
    id: "mod-own",
    title: "pet.py 与 main.py",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "先运行左侧 pet.py，再运行右侧 main.py",
      body: "右侧 from pet import Cat 使用的就是左侧这个文件。左侧自测打印橘子，右侧打印团子。完整菜单在下一页的压缩包里，这一页不调用 input。",
    },
    code: code(PET),
    pairedCode: { peerLabel: "pet.py", label: "main.py", initial: MAIN },
    expectedOutput: "正在单独运行 pet.py\n橘子：喵喵！",
  },
  {
    id: "mod-main",
    title: "__name__",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "单独运行 pet.py 会做自测，被 import 时不会",
      body: "先运行左侧，再运行右侧。右侧能看到模块名是 pet，看不到「正在单独运行 pet.py」，会打印团子：喵喵！",
    },
    code: code(PET_NAME),
    pairedCode: { peerLabel: "pet.py", label: "main.py", initial: MAIN_NAME },
  },
  {
    id: "mod-package",
    title: "从单文件到包",
    type: "explain",
    layout: "fullscreen",
    content: {
      petGame: "files",
      headline: "三个阶段都能在本地运行。课堂运行器不执行整棵目录。",
    },
  },
  {
    id: "mod-star",
    title: "星号导入",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "调用时写 pet.Cat",
      body: "from pet import * 会把模块里的名字全部倒进当前文件。之后若出现同名的 Cat，先定义的会被盖住，运行时看不出是哪一个。",
    },
  },
  {
    id: "mod-homework",
    title: "模块作业",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "把类放进自己的模块",
      bulletPoints: [
        "在 pet.py 中定义类 Cat，__init__ 接收 name，属性 hunger 初始为 80。main.py 中 import pet，创建 pet.Cat(\"橘子\") 并打印 hunger。运行 pet.py 时若写了 if __name__ == \"__main__\" 下的自测，运行 main.py 不应把那段自测再执行一遍。",
      ],
    },
  },
];

/** 先提出代码变长的问题，再从单文件看到包，然后运行两个文件并看 __name__。 */
const classIds = ["mod-scale", "mod-package", "mod-import-ways", "mod-own", "mod-main"];
export const classScenes = classIds.map((id) => {
  const scene = scenes.find((item) => item.id === id);
  if (!scene) throw new Error(`Missing module scene: ${id}`);
  return scene;
});
export { scenes };
