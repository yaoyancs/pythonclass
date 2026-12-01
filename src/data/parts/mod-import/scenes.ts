import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

const SHOP = `class Order:
    def __init__(self, name, price, cups):
        self.name = name
        self.price = price
        self.cups = cups

    def line_total(self):
        return self.price * self.cups

if __name__ == "__main__":
    order = Order("生椰拿铁", 16, 2)
    print(order.line_total())
`;

const MAIN = `import shop

order = shop.Order("生椰拿铁", 16, 2)
print(order.line_total())
`;

const SHOP_NAME = `class Order:
    def __init__(self, name, price, cups):
        self.name = name
        self.price = price
        self.cups = cups

    def line_total(self):
        return self.price * self.cups

print("shop 模块里的 __name__ 是:", __name__)

if __name__ == "__main__":
    print("正在单独运行 shop.py")
    order = Order("生椰拿铁", 16, 2)
    print(order.line_total())
`;

const MAIN_NAME = `import shop

print("main.py 里的 __name__ 是:", __name__)
order = shop.Order("美式", 18, 1)
print(order.line_total())
`;

/** 同一文件夹里的 shop.py 与 main.py，沿用上一节的 Order。 */
export const scenes: DraftScene[] = [
  {
    id: "mod-import-ways",
    title: "import",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "shop.py 里定义 Order，main.py 再创建订单",
      body: "两个文件放在同一个文件夹。",
      compareTable: {
        leftHeader: "写法",
        rightHeader: "调用",
        rows: [
          { left: "import shop", right: 'shop.Order("生椰拿铁", 16, 2)' },
          { left: "import shop as s", right: 's.Order("生椰拿铁", 16, 2)' },
          { left: "from shop import Order", right: 'Order("生椰拿铁", 16, 2)' },
        ],
      },
    },
  },
  {
    id: "mod-own",
    title: "shop.py 与 main.py",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "先运行左侧 shop.py，再运行右侧 main.py",
      body: "两边都创建同一笔订单，都打印 32。",
    },
    code: code(SHOP),
    pairedCode: { peerLabel: "shop.py", label: "main.py", initial: MAIN },
    expectedOutput: "32",
  },
  {
    id: "mod-main",
    title: "__name__",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "单独运行 shop.py 会做自测，被 import 时不会",
      body: "先运行左侧，再运行右侧。右侧看不到「正在单独运行 shop.py」。",
    },
    code: code(SHOP_NAME),
    pairedCode: { peerLabel: "shop.py", label: "main.py", initial: MAIN_NAME },
  },
  {
    id: "mod-star",
    title: "不要 import *",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "调用时写 shop.Order",
      body: "from shop import * 会把模块里的名字全部倒进当前文件。之后若出现同名的 Order，先定义的会被盖住，运行时看不出是哪一个。",
    },
  },
];
