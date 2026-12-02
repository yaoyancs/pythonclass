import { useEffect, useState } from 'react';
import { nextPage, nextStep, nextView } from '../../data/parts/oop-next/flow';
import { useStageAdvance } from '../../hooks/useStageAdvance';
import { OopGraph } from './OopStage';

interface PetState {
  name: string;
  kind: 'cat' | 'dog';
  hunger: number;
  energy: number;
}

export function OopNextStage({ id, sceneId }: { id: string; sceneId: string }) {
  const page = nextPage(id);
  const { phase, advance, retreat, reset, done } = useStageAdvance(sceneId, page.steps.length - 1);
  const step = nextStep(id, phase);
  const [playing, setPlaying] = useState(false);
  const [notes, setNotes] = useState(false);
  const [hunger, setHunger] = useState(80);
  const [draft, setDraft] = useState('40');
  const [check, setCheck] = useState('尚未赋值');
  const [pets, setPets] = useState<PetState[]>([]);
  const [pick, setPick] = useState(0);
  const [call, setCall] = useState('player = Player("小明")');

  useEffect(() => {
    setPlaying(false);
    setNotes(false);
    setHunger(80);
    setDraft('40');
    setCheck('尚未赋值');
    setPets([]);
    setPick(0);
    setCall('player = Player("小明")');
  }, [sceneId]);

  useEffect(() => {
    if (!playing || done) return;
    const timer = window.setInterval(() => {
      if (!advance()) setPlaying(false);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [playing, done, advance]);

  const applyHunger = () => {
    const value = Number(draft);
    if (!Number.isInteger(value) || value < 0 || value > 100) {
      setCheck(`cat.hunger = ${draft} → ValueError，_hunger 仍是 ${hunger}`);
      return;
    }
    setHunger(value);
    setCheck(`进入 setter，检查通过，_hunger = ${value}`);
  };

  const selected = pets[pick];
  const act = (label: string, run: (pet: PetState) => PetState) => {
    if (!selected) return;
    setCall(label);
    setPets((list) => list.map((pet, index) => (index === pick ? run(pet) : pet)));
  };

  const view =
    page.mode === 'lab'
      ? labView(pets, pick, call)
      : page.mode === 'property'
        ? propertyView(hunger, check)
        : nextView(id, phase);

  return (
    <div className="flex h-full min-h-0 flex-col bg-white px-3 py-2">
      <OopGraph view={view} />
      {page.mode === 'property' && (
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="font-mono text-lg">cat.hunger =</span>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="w-24 rounded border border-border-light px-2 py-1 font-mono text-lg"
          />
          <Ctrl onClick={applyHunger}>赋值</Ctrl>
          <span className="text-lg text-text-primary">{check}</span>
        </div>
      )}
      {page.mode === 'lab' && (
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Ctrl
            onClick={() => {
              setPets((list) => [...list, { name: '橘子', kind: 'cat', hunger: 80, energy: 60 }]);
              setCall('player.adopt(Cat("橘子"))');
            }}
          >
            领养猫
          </Ctrl>
          <Ctrl
            onClick={() => {
              setPets((list) => [...list, { name: '旺财', kind: 'dog', hunger: 80, energy: 60 }]);
              setCall('player.adopt(Dog("旺财"))');
            }}
          >
            领养狗
          </Ctrl>
          {pets.map((pet, index) => (
            <Ctrl key={`${pet.name}-${index}`} onClick={() => setPick(index)}>
              {index === pick ? `当前 ${pet.name}` : pet.name}
            </Ctrl>
          ))}
          <Ctrl onClick={() => act(`${selected?.name}.eat()`, (pet) => ({ ...pet, hunger: Math.max(0, pet.hunger - (pet.kind === 'dog' ? 30 : 20)) }))}>
            喂食
          </Ctrl>
          <Ctrl onClick={() => act(`${selected?.name}.sleep()`, (pet) => ({ ...pet, energy: Math.min(100, pet.energy + 30) }))}>
            睡觉
          </Ctrl>
          <Ctrl
            onClick={() => {
              if (selected?.kind !== 'cat') {
                setCall('猫才有 play()');
                return;
              }
              act('cat.play()', (pet) => ({ ...pet, energy: Math.max(0, pet.energy - 10) }));
            }}
          >
            玩耍
          </Ctrl>
          <Ctrl
            onClick={() => {
              if (selected?.kind !== 'dog') {
                setCall('狗才有 walk()');
                return;
              }
              act('dog.walk()', (pet) => ({ ...pet, energy: Math.max(0, pet.energy - 30) }));
            }}
          >
            散步
          </Ctrl>
          <Ctrl
            onClick={() => {
              setCall('player.feed_all()');
              setPets((list) => list.map((pet) => ({ ...pet, hunger: Math.max(0, pet.hunger - (pet.kind === 'dog' ? 30 : 20)) })));
            }}
          >
            一键喂食
          </Ctrl>
        </div>
      )}
      <p className="text-xl font-semibold leading-snug text-text-primary">{step.caption}</p>
      {step.ask && <p className="mt-1 text-lg text-text-primary">{step.ask}</p>}
      {step.output && <pre className="mt-1 whitespace-pre-wrap font-mono text-lg text-text-primary">{step.output}</pre>}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Ctrl onClick={() => { setPlaying(false); retreat(); }}>上一步</Ctrl>
        <Ctrl onClick={() => { setPlaying(false); advance(); }}>下一步</Ctrl>
        <Ctrl onClick={() => setPlaying((value) => !value)}>{playing && !done ? '暂停' : '自动播放'}</Ctrl>
        <Ctrl
          onClick={() => {
            setPlaying(false);
            reset();
          }}
        >
          重置
        </Ctrl>
        <Ctrl onClick={() => setNotes((value) => !value)}>{notes ? '收起讲稿' : '讲稿'}</Ctrl>
        <span className="ml-2 font-mono text-base text-text-secondary">
          {phase + 1} / {page.steps.length}
        </span>
      </div>
      {notes && <p className="mt-2 max-w-4xl text-base leading-relaxed text-text-secondary">{step.script}</p>}
    </div>
  );
}

function propertyView(hunger: number, check: string) {
  return nextViewPatched(hunger, check);
}

function nextViewPatched(hunger: number, check: string) {
  return {
    boxes: [
      {
        id: 'set',
        x: 40,
        y: 36,
        w: 420,
        h: 160,
        title: 'setter',
        lines: [
          { id: 's1', text: '0 <= value <= 100', hot: true },
          { id: 's2', text: check },
        ],
        show: true,
        hot: true,
        dashed: true,
      },
      {
        id: 'obj',
        x: 520,
        y: 36,
        w: 400,
        h: 140,
        title: '实例',
        lines: [{ id: 'h', text: `_hunger = ${hunger}`, hot: true }],
        show: true,
        hot: true,
      },
    ],
    edges: [{ id: 'e', x1: 250, y1: 196, x2: 720, y2: 36, show: true, hot: true, label: 'cat.hunger = ...' }],
    banner: '属性赋值进入方法，通过才改内部状态',
  };
}

function labView(pets: PetState[], pick: number, call: string) {
  const boxes = [
    {
      id: 'call',
      x: 24,
      y: 24,
      w: 280,
      h: 120,
      title: '当前调用',
      lines: [{ id: 'c', text: call, hot: true }],
      show: true,
      hot: true,
    },
    ...pets.slice(0, 3).map((pet, index) => ({
      id: `p${index}`,
      x: 320 + (index % 2) * 320,
      y: index < 2 ? 24 : 200,
      w: 300,
      h: 150,
      title: `${pet.kind === 'cat' ? 'Cat' : 'Dog'} ${pet.name}`,
      lines: [
        { id: `h${index}`, text: `hunger = ${pet.hunger}`, hot: index === pick },
        { id: `e${index}`, text: `energy = ${pet.energy}`, hot: index === pick },
      ],
      show: true,
      hot: index === pick,
    })),
  ];
  return {
    boxes,
    edges: [],
    banner: pets.length === 0 ? '先领养，列表里才会有对象引用' : '按钮改的是实例属性，调用语句写在左侧',
  };
}

function Ctrl({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button
      type="button"
      className="rounded-full border border-border-light px-3 py-1 text-base text-text-primary"
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
    >
      {children}
    </button>
  );
}
