import type { DraftScene } from "../../../types/scene";

const code = (initial: string) => ({
  initial,
  editable: true,
  resetToInitial: true,
});

const ORDERS = `import json

class Order:
    def __init__(self, name, price, cups):
        self.name = name
        self.price = price
        self.cups = cups

    def to_dict(self):
        return {"name": self.name, "price": self.price, "cups": self.cups}

def save_orders(book):
    data = [order.to_dict() for order in book]
    with open("orders.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=4)

def load_orders():
    try:
        with open("orders.json", "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

if __name__ == "__main__":
    book = [Order("生椰拿铁", 16, 2)]
    save_orders(book)
    print(load_orders()[0]["name"])
`;

const MAIN = `import orders

book = [
    orders.Order("生椰拿铁", 16, 2),
    orders.Order("美式", 18, 1),
]
orders.save_orders(book)
loaded = orders.load_orders()
cups = 0
total = 0
for item in loaded:
    cups += item["cups"]
    total += item["price"] * item["cups"]
print(cups)
print(total)
`;

/** 模块里的类，经 JSON 落到文件，再由 main.py 汇总。 */
export const scenes: DraftScene[] = [
  {
    id: "mod-case-split",
    title: "两个文件各写什么",
    type: "explain",
    layout: "fullscreen",
    content: {
      headline: "orders.py 管订单和存盘，main.py 只负责记下今天的两笔",
      bulletPoints: [
        "Order 和 save_orders、load_orders 放在 orders.py",
        "对象先变成字典，再整份写入 orders.json",
        "main.py 用 import orders，不把类再写一遍",
      ],
    },
  },
  {
    id: "mod-case-run",
    title: "记下两笔并读回",
    type: "run",
    layout: "split",
    editorSide: "left",
    content: {
      headline: "先运行左侧 orders.py，再运行右侧 main.py",
      body: "左侧打印生椰拿铁。右侧打印杯数 3 和营业额 50。",
    },
    code: code(ORDERS),
    pairedCode: { peerLabel: "orders.py", label: "main.py", initial: MAIN },
    expectedOutput: "50",
  },
];
