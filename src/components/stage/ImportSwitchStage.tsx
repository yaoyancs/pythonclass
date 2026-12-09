import { useState } from 'react';

const MODES = [
  {
    id: 'import',
    title: 'import pet',
    code: 'import pet\n\np = pet.Cat("橘子")',
    bind: '当前文件得到名字 pet。Cat 还在模块里面，所以写成 pet.Cat。',
  },
  {
    id: 'from',
    title: 'from pet import Pet',
    code: 'from pet import Cat\n\np = Cat("橘子")',
    bind: '当前文件直接得到名字 Cat。没有 pet 这个模块名。',
  },
  {
    id: 'as',
    title: 'import pet as pt',
    code: 'import pet as pt\n\np = pt.Cat("橘子")',
    bind: '导入的仍是那个模块。当前文件里的名字是 pt，不是 pet。',
  },
];

export function ImportSwitchStage() {
  const [index, setIndex] = useState(0);
  const mode = MODES[index] ?? MODES[0]!;
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F7FAF8] px-8 py-6">
      <div className="flex flex-wrap gap-2">
        {MODES.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            className={`rounded-full border-2 px-4 py-1 text-lg font-semibold ${itemIndex === index ? 'border-accent bg-accent text-white' : 'border-classroom-border bg-white text-text-primary'}`}
            onClick={() => setIndex(itemIndex)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="mt-6 grid min-h-0 flex-1 grid-cols-2 gap-8">
        <pre className="rounded-3xl bg-white p-6 font-mono text-2xl leading-relaxed text-text-primary shadow-card">{mode.code}</pre>
        <div className="flex flex-col justify-center rounded-3xl bg-white p-6 shadow-card">
          <p className="text-2xl font-semibold text-accent">导入后的名字</p>
          <p className="mt-4 text-2xl leading-snug text-text-primary">{mode.bind}</p>
          <p className="mt-6 text-lg text-text-secondary">访问方式不同，是因为当前文件里建立的名字不同。下一页才实际运行两个文件。</p>
        </div>
      </div>
    </div>
  );
}
