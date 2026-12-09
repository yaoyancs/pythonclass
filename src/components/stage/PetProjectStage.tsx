import { useMemo, useState } from 'react';
import { pyodideClient } from '../../python/pyodideClient';
import { usePythonEngine } from '../../python/usePythonEngine';
import {
  AFTER_PLAY,
  BEFORE_PLAY,
  MODULE_PET,
  PROJECTS,
  SINGLE_MAIN,
  markedLines,
  type ProjectStage,
} from '../../data/parts/pet-game/catalog';
import {
  adopt,
  feed,
  freshGame,
  play,
  replayScript,
  rest,
  show,
  showAll,
  snapshot,
  speak,
  speciesOf,
  switchTo,
  validName,
  type Command,
  type GameState,
  type Kind,
  type Trace,
} from '../../data/parts/pet-game/model';

function Btn({ children, on }: { children: string; on: () => void }) {
  return (
    <button
      type="button"
      className="rounded-full border border-border-light bg-white px-3 py-1 text-base font-semibold text-text-primary"
      onClick={(event) => {
        event.stopPropagation();
        on();
      }}
    >
      {children}
    </button>
  );
}

function applyCommand(game: GameState, command: Command): Trace {
  switch (command.type) {
    case 'feed':
      return feed(game);
    case 'rest':
      return rest(game);
    case 'play':
      return play(game);
    case 'speak':
      return speak(game);
    case 'show':
      return show(game);
    case 'all':
      return showAll(game);
    case 'adopt':
      return adopt(game, command.kind, command.name);
    case 'switch':
      return switchTo(game, command.index);
  }
}

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function PetPlayStage() {
  const { isReady } = usePythonEngine();
  const [game, setGame] = useState<GameState>(() => freshGame());
  const [trace, setTrace] = useState<Trace | null>(null);
  const [log, setLog] = useState<Command[]>([]);
  const [kind, setKind] = useState<Kind>('cat');
  const [name, setName] = useState('');
  const [sourceOn, setSourceOn] = useState(false);
  const [pyOut, setPyOut] = useState('');
  const [checking, setChecking] = useState(false);

  const current = game.current == null ? null : game.pets[game.current] ?? null;

  const apply = (next: GameState, step: Trace, command?: Command) => {
    setGame(next);
    setTrace(step);
    if (command) setLog((items) => [...items, command]);
    setPyOut('');
  };

  const run = (command: Command) => {
    const next = snapshot(game);
    const step = applyCommand(next, command);
    const kept = command.type === 'adopt' && step.output.startsWith('名字需要') ? undefined : command;
    apply(next, step, kept);
  };

  const verify = async () => {
    if (!isReady || checking) return;
    setChecking(true);
    setPyOut('正在用 Python 解释器重放刚才的操作…');
    const code = replayScript(SINGLE_MAIN, log);
    const result = await pyodideClient.runCode(code);
    const stdout = result.stdout.trim();
    const marker = stdout.split('---').at(-1)?.trim() ?? '';
    const parts = marker.split(/\s+/);
    const energy = Number(parts[1]);
    const mood = Number(parts[2]);
    const sim = current ? `${current.name} ${current.energy} ${current.mood}` : '无当前宠物';
    const same = current != null && parts[0] === current.name && energy === current.energy && mood === current.mood;
    const shown = result.error ? `${result.error.type}: ${result.error.message}` : stdout;
    setPyOut(same ? `解释器结果与模拟一致：${sim}\n\n${shown}` : `解释器结果：\n${shown}\n\n模拟中的当前宠物：${sim}`);
    setChecking(false);
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-white px-3 py-2">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold text-text-primary">Virtual Pet 虚拟宠物</h2>
        <p className="text-base font-semibold text-highlight">交互模拟，不是解释器。规则与单文件项目相同。</p>
      </div>
      <div className="mt-2 grid min-h-0 flex-1 grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] gap-3">
        <div className="flex min-h-0 flex-col overflow-auto">
          <div className="grid shrink-0 grid-cols-2 gap-2">
            {game.pets.map((pet, index) => {
              const on = game.current === index;
              return (
                <button
                  key={pet.id}
                  type="button"
                  onClick={() => run({ type: 'switch', index: index + 1 })}
                  className={`rounded-2xl border-2 px-3 py-2 text-left ${on ? 'border-accent bg-[#E7F3EE]' : 'border-border-light bg-white'}`}
                >
                  <p className="text-xl font-semibold text-text-primary">
                    {pet.name} · {speciesOf(pet.kind)}
                  </p>
                  <Meter label="能量" value={pet.energy} />
                  <Meter label="心情" value={pet.mood} />
                  <p className="mt-1 text-base text-text-secondary">{on ? '当前选中' : '点击选择'}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Btn on={() => run({ type: 'feed' })}>喂食</Btn>
            <Btn on={() => run({ type: 'play' })}>玩耍</Btn>
            <Btn on={() => run({ type: 'rest' })}>休息</Btn>
            <Btn on={() => run({ type: 'speak' })}>打招呼</Btn>
            <Btn on={() => run({ type: 'show' })}>查看当前</Btn>
            <Btn on={() => run({ type: 'all' })}>查看全部</Btn>
          </div>
          <form
            className="mt-2 flex flex-wrap items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              run({ type: 'adopt', kind, name });
              if (validName(name)) setName('');
            }}
          >
            <select className="rounded-full border border-border-light px-3 py-1 text-base" value={kind} onChange={(event) => setKind(event.target.value as Kind)}>
              <option value="cat">猫咪</option>
              <option value="dog">狗狗</option>
            </select>
            <input
              className="w-36 rounded-full border border-border-light px-3 py-1 text-base"
              placeholder="名字，1～10 字"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <Btn on={() => {
              run({ type: 'adopt', kind, name });
              if (validName(name)) setName('');
            }}>领养新宠物</Btn>
          </form>
          <div className="mt-2 rounded-2xl bg-[#F7FAF8] px-3 py-2 font-mono text-sm leading-snug text-text-primary">
            <p className="font-sans text-base font-semibold">对象引用</p>
            <p>PetGame</p>
            <p>├ pets → 列表（{game.pets.length} 个引用）</p>
            {game.pets.map((pet, index) => (
              <p key={pet.id}>│&nbsp;&nbsp;[{index}] → {pet.kind === 'cat' ? 'Cat' : 'Dog'}实例 · {pet.name}</p>
            ))}
            <p>└ current → {current ? `${current.kind === 'cat' ? 'Cat' : 'Dog'}实例 · ${current.name}` : 'None'}</p>
            <p className="mt-1 font-sans text-base">已创建 Pet.count = {game.count}。切换只改 current。</p>
          </div>
        </div>
        <div className="flex min-h-0 flex-col overflow-auto rounded-2xl bg-[#F7FAF8] px-3 py-2">
          <p className="text-base font-semibold text-accent">这一步在做什么</p>
          <TraceLine label="当前执行代码" text={trace?.code ?? '还没有操作'} />
          <TraceLine label="当前对象" text={trace?.selfText ?? (current ? `${current.kind === 'cat' ? 'Cat' : 'Dog'}实例 · ${current.name}` : '')} />
          <TraceLine label="方法查找" text={trace?.lookup ?? ''} />
          {trace?.beforeEnergy != null && (
            <p className="mt-1 font-mono text-base text-text-primary">
              状态变化：energy {trace.beforeEnergy} → {trace.afterEnergy}
              <br />
              {'          '}mood {trace.beforeMood} → {trace.afterMood}
            </p>
          )}
          <p className="mt-2 whitespace-pre-wrap font-mono text-base text-text-primary">输出：{trace?.output ?? '（模拟）'}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Btn on={() => void verify()}>{isReady ? '用 Python 核对当前状态' : '解释器加载后可核对'}</Btn>
            <Btn on={() => setSourceOn((value) => !value)}>{sourceOn ? '收起源代码' : '查看单文件源代码'}</Btn>
            <Btn on={() => downloadText('main.py', SINGLE_MAIN)}>下载 main.py</Btn>
            <Btn
              on={() => {
                setGame(freshGame());
                setTrace(null);
                setLog([]);
                setPyOut('');
              }}
            >
              重置
            </Btn>
          </div>
          {pyOut && <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-white p-2 font-mono text-sm text-text-primary">{pyOut}</pre>}
          <p className="mt-2 text-sm text-text-secondary">三个阶段的压缩包在「从单文件到模块与包」那一页下载。课堂运行器不能一次挂上整个包。</p>
        </div>
      </div>
      {sourceOn && (
        <pre className="mt-2 max-h-40 overflow-auto rounded-xl bg-[#12211c] p-3 font-mono text-sm text-white">{SINGLE_MAIN}</pre>
      )}
    </div>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="mt-1">
      <p className="font-mono text-base text-text-primary">
        {label}：{value}/100
      </p>
      <div className="h-2 overflow-hidden rounded-full bg-[#E6EBE8]">
        <div className="h-full bg-accent" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  );
}

function TraceLine({ label, text }: { label: string; text: string }) {
  return (
    <p className="mt-1 text-base text-text-primary">
      <span className="font-semibold">{label}：</span>
      <span className="font-mono">{text}</span>
    </p>
  );
}

const LOOP = [
  {
    code: 'pets = []',
    note: '列表还是空的。',
    pets: [] as ('cat' | 'dog')[],
    bound: -1,
    lookup: '',
    output: '',
  },
  {
    code: 'pets.append(Cat("橘子"))',
    note: '列表新增一个槽，槽里是引用，指向刚创建的猫。',
    pets: ['cat'] as ('cat' | 'dog')[],
    bound: -1,
    lookup: '',
    output: '',
  },
  {
    code: 'pets.append(Dog("团子"))',
    note: '第二项指向狗。猫那个对象还在，没有被复制。',
    pets: ['cat', 'dog'] as ('cat' | 'dog')[],
    bound: -1,
    lookup: '',
    output: '',
  },
  {
    code: 'pet = pets[0]\npet.speak()',
    note: '循环变量先绑到橘子。语句仍是 pet.speak()。',
    pets: ['cat', 'dog'] as ('cat' | 'dog')[],
    bound: 0,
    lookup: 'Cat.speak',
    output: '橘子：喵喵！',
  },
  {
    code: 'pet = pets[1]\npet.speak()',
    note: '同一个名字 pet 改绑到团子。查找从 Dog 开始，命中 Dog.speak。',
    pets: ['cat', 'dog'] as ('cat' | 'dog')[],
    bound: 1,
    lookup: 'Dog.speak',
    output: '团子：汪汪！',
  },
];

export function PetLoopStage() {
  const [step, setStep] = useState(0);
  const frame = LOOP[step] ?? LOOP[0]!;
  return (
    <div className="flex h-full min-h-0 flex-col bg-white px-6 py-4">
      <h2 className="text-2xl font-semibold text-text-primary">同一句调用，两只宠物</h2>
      <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-6">
        <pre className="whitespace-pre-wrap rounded-3xl bg-[#F7FAF8] p-5 font-mono text-xl leading-relaxed text-text-primary">{`pets = []
pets.append(Cat("橘子"))
pets.append(Dog("团子"))

for pet in pets:
    pet.speak()`}</pre>
        <div>
          <p className="font-mono text-xl text-text-primary">当前这步：{frame.code}</p>
          <div className="mt-4 rounded-2xl border border-border-light p-4 font-mono text-lg text-text-primary">
            <p>pets → 列表</p>
            {frame.pets.map((kind, index) => (
              <p key={index} className={frame.bound === index ? 'font-semibold text-accent' : ''}>
                &nbsp;&nbsp;[{index}] → {kind === 'cat' ? 'Cat实例 · 橘子' : 'Dog实例 · 团子'}
                {frame.bound === index ? '    ← pet' : ''}
              </p>
            ))}
            {frame.pets.length === 0 && <p>&nbsp;&nbsp;（空）</p>}
          </div>
          {frame.lookup && <p className="mt-3 text-xl text-text-primary">方法查找：{frame.lookup}</p>}
          {frame.output && <p className="mt-1 font-mono text-xl text-text-primary">输出：{frame.output}</p>}
          <p className="mt-3 text-xl text-text-primary">{frame.note}</p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <Btn on={() => setStep((value) => Math.max(0, value - 1))}>上一步</Btn>
        <Btn on={() => setStep((value) => Math.min(LOOP.length - 1, value + 1))}>下一步</Btn>
        <span className="self-center font-mono text-base text-text-secondary">
          {step + 1} / {LOOP.length}
        </span>
      </div>
    </div>
  );
}

const MANAGE = [
  { title: '还没有宠物', current: -1, note: 'PetGame 自己不是宠物。它有一个列表，和一根 current 引用。' },
  { title: '领养橘子', current: 0, note: 'adopt 把猫放进列表，并让 current 指向这只刚领养的猫。' },
  { title: '再领养团子', current: 1, note: '列表里现在有两个引用。current 改指向团子。橘子那个对象还在原处。' },
  { title: '切换到第 1 只', current: 0, note: 'switch(1) 只把 current 绑回橘子。没有 Pet()，也没有复制属性。' },
];

export function PetManageStage() {
  const [step, setStep] = useState(0);
  const frame = MANAGE[step] ?? MANAGE[0]!;
  const pets = step >= 1 ? ['Cat实例 · 橘子'] : [];
  if (step >= 2) pets.push('Dog实例 · 团子');
  return (
    <div className="flex h-full min-h-0 flex-col bg-white px-6 py-4">
      <h2 className="text-2xl font-semibold text-text-primary">PetGame 管理宠物，不继承 Pet</h2>
      <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-6">
        <pre className="whitespace-pre-wrap rounded-3xl bg-[#F7FAF8] p-5 font-mono text-lg leading-relaxed text-text-primary">{`class PetGame:
    def __init__(self):
        self.pets = []
        self.current = None

    def adopt(self, pet):
        self.pets.append(pet)
        self.current = pet

    def switch(self, index):
        if 1 <= index <= len(self.pets):
            self.current = self.pets[index - 1]
            return True
        return False`}</pre>
        <div className="font-mono text-xl leading-relaxed text-text-primary">
          <p>PetGame 实例</p>
          <p>├ pets → 列表</p>
          {pets.map((label, index) => (
            <p key={label}>{`│    [${index}] → ${label}`}</p>
          ))}
          {pets.length === 0 && <p>│    （空列表）</p>}
          <p className="text-accent">└ current → {frame.current < 0 ? 'None' : pets[frame.current]}</p>
          <p className="mt-4 font-sans text-xl">{frame.note}</p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <Btn on={() => setStep((value) => Math.max(0, value - 1))}>上一步</Btn>
        <Btn on={() => setStep((value) => Math.min(MANAGE.length - 1, value + 1))}>下一步</Btn>
        <span className="self-center text-base text-text-secondary">{frame.title}</span>
      </div>
    </div>
  );
}

export function PetRefactorStage() {
  const [after, setAfter] = useState(false);
  return (
    <div className="flex h-full min-h-0 flex-col bg-white px-6 py-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold text-text-primary">三个 play 里有同一段判断</h2>
        <p className="text-base font-semibold text-highlight">时间不够可以跳过。后面的游戏已经是提取之后的写法。</p>
      </div>
      <div className="mt-3 flex gap-2">
        <Btn on={() => setAfter(false)}>重构前</Btn>
        <Btn on={() => setAfter(true)}>提取 play_activity 之后</Btn>
      </div>
      <pre className="mt-3 min-h-0 flex-1 overflow-auto whitespace-pre-wrap rounded-3xl bg-[#F7FAF8] p-5 font-mono text-lg leading-relaxed text-text-primary">
        {after ? AFTER_PLAY : BEFORE_PLAY}
      </pre>
      <p className="mt-2 text-xl text-text-primary">
        {after
          ? '变化的是消耗、心情和那句话。判断、扣能量、加上限，留在父类的方法里。Cat.play 再调用它，self 仍是这只猫。'
          : '猫、狗和宠物基类都在问能量够不够，然后改 energy 和 mood。重复的是步骤，不同的是三个数和一句话。'}
      </p>
    </div>
  );
}

function folderOf(path: string): string {
  const parts = path.split('/');
  parts.pop();
  return parts.join('/') || 'virtual_pet';
}

export function PetFilesStage() {
  const [stageId, setStageId] = useState<ProjectStage['id']>('single');
  const stage = PROJECTS.find((item) => item.id === stageId) ?? PROJECTS[0]!;
  const [open, setOpen] = useState<Record<string, boolean>>({ virtual_pet: true, 'virtual_pet/pets': true });
  const [path, setPath] = useState(stage.files[0]!.path);
  const file = stage.files.find((item) => item.path === path) ?? stage.files[0]!;
  const lines = useMemo(() => markedLines(file.code, stage.marks[file.path]), [file, stage]);
  const hot = new Set(lines);

  const tree = useMemo(() => {
    const dirs = new Set<string>(['virtual_pet']);
    for (const item of stage.files) {
      const parts = item.path.split('/');
      for (let i = 1; i < parts.length; i += 1) dirs.add(parts.slice(0, i).join('/'));
    }
    return [...dirs].filter((dir) => {
      let parent = dir.includes('/') ? dir.slice(0, dir.lastIndexOf('/')) : '';
      while (parent) {
        if (open[parent] === false) return false;
        parent = parent.includes('/') ? parent.slice(0, parent.lastIndexOf('/')) : '';
      }
      return true;
    });
  }, [stage, open]);

  return (
    <div className="flex h-full min-h-0 flex-col overflow-auto bg-[#F7FAF8] px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        {PROJECTS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`rounded-full px-3 py-1 text-base font-semibold ${item.id === stage.id ? 'bg-accent text-white' : 'bg-white text-text-primary'}`}
            onClick={() => {
              setStageId(item.id);
              setPath(item.files[0]!.path);
            }}
          >
            {item.title}
          </button>
        ))}
        <a className="rounded-full border border-accent px-3 py-1 text-base font-semibold text-accent" href={stage.zip} download>
          下载这一阶段
        </a>
      </div>
      <p className="mt-2 text-lg text-text-primary">{stage.question}</p>
      <div className="mt-2 grid shrink-0 grid-cols-[16rem_minmax(0,1fr)] gap-3">
        <div className="max-h-80 overflow-auto rounded-2xl bg-white p-3">
          {tree.map((dir) => {
            const depth = dir.split('/').length - 1;
            const expanded = open[dir] !== false;
            const files = stage.files.filter((item) => folderOf(item.path) === dir);
            return (
              <div key={dir} style={{ marginLeft: depth * 12 }}>
                <button type="button" className="text-left text-base font-semibold text-text-primary" onClick={() => setOpen((value) => ({ ...value, [dir]: !expanded }))}>
                  {expanded ? '▼' : '▶'} {dir.split('/').at(-1)}/
                </button>
                {expanded &&
                  files.map((item) => (
                    <button
                      key={item.path}
                      type="button"
                      className={`mt-1 block w-full rounded-lg px-2 py-1 text-left font-mono text-base ${item.path === file.path ? 'bg-[#E7F3EE] text-accent' : 'text-text-primary'}`}
                      onClick={() => setPath(item.path)}
                    >
                      {item.path.split('/').at(-1)}
                    </button>
                  ))}
              </div>
            );
          })}
        </div>
        <div className="flex min-h-0 flex-col">
          <p className="font-mono text-base text-text-secondary">{file.path}</p>
          <pre className="mt-1 max-h-80 overflow-auto rounded-2xl bg-white p-3 font-mono text-sm leading-relaxed text-text-primary">
            {file.code.split('\n').map((line, index) => (
              <div key={index} className={hot.has(index + 1) ? 'bg-[#F6D7A8]' : ''}>
                {line || ' '}
              </div>
            ))}
          </pre>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {stage.edges.map((edge) => (
          <button key={edge.label} type="button" className="rounded-full bg-white px-3 py-1 text-left text-base text-text-primary" onClick={() => setPath(edge.from)}>
            {edge.label}
          </button>
        ))}
        {stage.edges.length === 0 && <p className="text-base text-text-secondary">所有名字都在这一个文件里。</p>}
      </div>
      <p className="mt-1 text-base text-text-secondary">
        本地运行：{stage.run}。课堂运行器一次只能再挂一个 .py，不能执行整个包。这里不编造运行结果。高亮的是 import，以及被导入的类。
      </p>
    </div>
  );
}

export const modulePetSource = MODULE_PET;
