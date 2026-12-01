import { useEffect, useState } from 'react';
import { PET_STEPS, petStep, setPetPick, type PetIntroKind } from '../../data/parts/shop-class/petIntro';
import { useStageAdvance } from '../../hooks/useStageAdvance';

interface Props {
  kind: PetIntroKind;
  sceneId: string;
}

export function PetIntroStage({ kind, sceneId }: Props) {
  const steps = PET_STEPS[kind];
  const { phase, advance, retreat, reset, done } = useStageAdvance(sceneId, steps.length - 1);
  const step = petStep(kind, phase);
  const [playing, setPlaying] = useState(false);
  const [extra, setExtra] = useState(0);

  useEffect(() => {
    setPlaying(false);
    setExtra(0);
  }, [sceneId]);

  useEffect(() => {
    if (!playing || done) return;
    const timer = window.setInterval(() => {
      if (!advance()) setPlaying(false);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [playing, done, advance]);

  const go = (direction: 'next' | 'prev' | 'reset') => {
    setPlaying(false);
    if (direction === 'next') advance();
    else if (direction === 'prev') retreat();
    else {
      reset();
      setExtra(0);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-white px-4 py-3">
      <div className="min-h-0 flex-1">
        <Board kind={kind} phase={phase} extra={extra} onExtra={() => setExtra((n) => Math.min(2, n + 1))} />
      </div>
      <p className="mt-2 text-xl font-semibold leading-snug text-text-primary">{step.caption}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Ctrl onClick={() => go('prev')}>上一步</Ctrl>
        <Ctrl onClick={() => go('next')}>下一步</Ctrl>
        <Ctrl onClick={() => setPlaying((value) => !value)}>{playing && !done ? '暂停' : '自动播放'}</Ctrl>
        <Ctrl onClick={() => go('reset')}>重置</Ctrl>
        <span className="ml-2 font-mono text-base text-text-secondary">
          {phase + 1} / {steps.length}
        </span>
      </div>
    </div>
  );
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

function Board({
  kind,
  phase,
  extra,
  onExtra,
}: {
  kind: PetIntroKind;
  phase: number;
  extra: number;
  onExtra: () => void;
}) {
  if (kind === 'one') return <OneCat phase={phase} />;
  if (kind === 'many') return <ManyCats phase={phase} extra={extra} onExtra={onExtra} />;
  if (kind === 'dict') return <DictCats phase={phase} />;
  if (kind === 'grow') return <Grow phase={phase} />;
  if (kind === 'bundle') return <Bundle phase={phase} />;
  return <Instances phase={phase} />;
}

function OneCat({ phase }: { phase: number }) {
  const hunger = useHunger(phase >= 6 ? 60 : 80);
  const eating = phase >= 6;
  return (
    <div className="flex h-full items-center justify-center gap-10 px-6">
      <img
        src="/lesson09/breed-orange.jpg"
        alt="虚拟宠物猫橘子"
        className="h-[min(68vh,440px)] w-auto rounded-3xl object-cover"
      />
      <div className="space-y-8 text-2xl text-text-primary">
        {phase >= 1 && (
          <div>
            <p className="mb-2 text-lg text-text-secondary">特征</p>
            <ul className="space-y-2">
              <li>名字　橘子</li>
              {phase >= 2 && <li>年龄　2</li>}
              {phase >= 3 && <li className={eating ? 'font-semibold text-accent' : ''}>饥饿　{hunger}</li>}
            </ul>
          </div>
        )}
        {phase >= 4 && (
          <div>
            <p className="mb-2 text-lg text-text-secondary">行为</p>
            <ul>
              <li className={eating ? 'font-semibold text-accent' : ''}>吃东西</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function useHunger(target: number) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    const from = value;
    if (from === target) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      setValue(Math.round(from + (target - from) * t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // 只在目标值变化时从当前显示值过渡。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return value;
}

function ManyCats({ phase, extra, onExtra }: { phase: number; extra: number; onExtra: () => void }) {
  const cats = [
    { name: '橘子', age: 2, hunger: 80, src: '/lesson09/breed-orange.jpg', show: true },
    { name: '奶茶', age: 3, hunger: 60, src: '/lesson09/breed-ragdoll.jpg', show: phase >= 1 },
    { name: '豆花', age: 1, hunger: 50, src: '/lesson09/breed-siamese.jpg', show: extra >= 1 },
    { name: '芝麻', age: 4, hunger: 40, src: '/lesson09/breed-tuxedo.jpg', show: extra >= 2 },
  ].filter((cat) => cat.show);
  return (
    <div className="flex h-full flex-col px-4">
      <div
        className={`grid min-h-0 flex-1 content-center justify-center gap-x-8 gap-y-4 ${
          cats.length > 2 ? 'grid-cols-2' : 'grid-flow-col'
        }`}
      >
        {cats.map((cat) => (
          <CatCard
            key={cat.name}
            {...cat}
            compact={cats.length > 2}
            markBehavior={phase >= 2 && (cat.name === '橘子' || cat.name === '奶茶')}
          />
        ))}
      </div>
      {phase >= 3 && (
        <div className="mb-2 flex flex-col items-center gap-3">
          <button
            type="button"
            className="rounded-full border border-border-light px-4 py-1 text-base text-text-primary"
            onClick={(event) => {
              event.stopPropagation();
              onExtra();
            }}
          >
            再加一只
          </button>
          <ul className="max-w-3xl space-y-1 text-center text-lg leading-snug text-text-primary">
            <li>每增加一只猫，就要定义一组新的变量。</li>
            <li>两只猫的吃饭逻辑完全相同，却定义了两个函数。</li>
            <li>变量和函数之间依靠命名来区分归属。</li>
          </ul>
        </div>
      )}
    </div>
  );
}

function CatCard({
  name,
  age,
  hunger,
  src,
  compact,
  stack,
  markBehavior,
  markFeature,
  featureLabel = '特征',
  behavior = '吃东西',
}: {
  name: string;
  age: number;
  hunger: number;
  src: string;
  compact: boolean;
  stack?: boolean;
  markBehavior?: boolean;
  markFeature?: boolean;
  featureLabel?: string;
  behavior?: string;
}) {
  return (
    <div className={`flex min-w-0 ${stack ? 'flex-col items-center gap-2' : 'items-center gap-3'}`}>
      <img
        src={src}
        alt={name}
        className={`shrink-0 rounded-2xl object-cover ${stack ? 'h-36 w-36' : compact ? 'h-28 w-auto' : 'h-[min(42vh,280px)] w-auto'}`}
      />
      <div className={`shrink-0 whitespace-nowrap text-text-primary ${stack ? 'text-center' : ''} ${compact ? 'space-y-2 text-lg' : 'space-y-4 text-xl'}`}>
        <div>
          <p className="mb-1 text-base text-text-secondary">{featureLabel}</p>
          <ul className="space-y-1">
            <li>名字　{name}</li>
            <li>年龄　{age}</li>
            <li className={markFeature ? 'font-semibold text-accent' : ''}>饥饿　{hunger}</li>
          </ul>
        </div>
        {behavior && (
          <div>
            <p className="mb-1 text-base text-text-secondary">行为</p>
            <p className={markBehavior ? 'font-semibold text-accent' : ''}>{behavior}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function DictCats({ phase }: { phase: number }) {
  return (
    <CatPair
      packed={phase >= 1}
      hunger1={phase >= 3 ? 60 : 80}
      hunger2={phase >= 4 ? 40 : 60}
      showEat={phase >= 2}
      link={phase >= 4 ? 'right' : phase >= 3 ? 'left' : 'none'}
    />
  );
}

const PET_BLUE = '#2f6fed';
const PET_ORANGE = '#e07a3d';

const BOX = { w: 210, h: 124 };
const FN = { w: 128, h: 36 };
const CAT_AT = { x: 16, y: 8 };
const DOG_AT = { x: 400, y: 8 };
const FN_AT: Record<string, { x: number; y: number }> = {
  eat: { x: 16, y: 188 },
  cat_eat: { x: 16, y: 188 },
  dog_eat: { x: 250, y: 188 },
  cat_sleep: { x: 484, y: 188 },
  dog_sleep: { x: 16, y: 292 },
  cat_play: { x: 250, y: 292 },
  dog_walk: { x: 484, y: 292 },
};
const FN_FIELD: Record<string, string> = {
  eat: 'hunger',
  cat_eat: 'hunger',
  dog_eat: 'hunger',
  cat_sleep: 'energy',
  cat_play: 'energy',
  dog_sleep: 'energy',
  dog_walk: 'energy',
};
const FN_LINES: Record<string, number[]> = {
  cat_eat: [13, 14],
  cat_sleep: [16, 17],
  cat_play: [19, 20],
  dog_eat: [22, 23],
  dog_sleep: [25, 26],
  dog_walk: [28, 29],
};

function Grow({ phase }: { phase: number }) {
  const [picked, setPicked] = useState<string | null>(null);
  useEffect(() => {
    setPicked(null);
    setPetPick(null);
  }, [phase]);

  const showEnergy = phase >= 3;
  const fieldName = phase >= 18 && phase <= 20 ? 'stamina' : 'energy';
  const catHunger = useHunger(phase === 14 ? 60 : 80);
  const dogHunger = useHunger(phase === 16 ? 50 : 70);
  const showDog = phase >= 7 && phase < 21;
  const showCat2 = phase >= 21 && phase <= 23;
  const fns = [
    phase < 2 ? 'eat' : '',
    phase >= 4 ? 'cat_eat' : '',
    phase >= 8 ? 'dog_eat' : '',
    phase >= 5 ? 'cat_sleep' : '',
    phase >= 9 ? 'dog_sleep' : '',
    phase >= 6 ? 'cat_play' : '',
    phase >= 10 ? 'dog_walk' : '',
  ].filter(Boolean);
  const visibleFns = fns.filter((id) => (id.startsWith('dog') ? showDog : true));
  const hotFn =
    picked ??
    (phase === 4 ? 'cat_eat' : phase === 5 ? 'cat_sleep' : phase === 6 ? 'cat_play' : phase === 8 ? 'dog_eat' : phase === 9 ? 'dog_sleep' : phase === 10 ? 'dog_walk' : phase === 14 || phase === 16 ? 'cat_eat' : phase === 18 || phase === 19 || phase === 20 ? 'cat_sleep' : '');
  const hotField =
    phase === 3 || phase === 17 ? 'cat.energy' : phase === 14 ? 'cat.hunger' : phase === 16 ? 'dog.hunger' : phase === 21 || phase === 22 ? 'cat2.energy' : hotFn ? `${hotFn.startsWith('dog') ? 'dog' : 'cat'}.${FN_FIELD[hotFn]}` : '';
  const dim = picked != null || phase === 14 || phase === 16 || phase === 18 || phase === 19;
  const error = phase === 19 || phase === 22 ? "KeyError: 'energy'" : '';
  const extras = phase === 24;
  const clickable = phase === 11;

  return (
    <svg viewBox="0 0 640 460" className="h-full w-full">
      <DataBox
        id="data-cat"
        at={CAT_AT}
        title={phase < 2 ? 'cat1  橘子' : 'cat  橘子'}
        color={PET_BLUE}
        rows={[
          ['name', '橘子'],
          ['hunger', String(catHunger)],
          ...(showEnergy ? [[fieldName, '60'] as [string, string]] : []),
        ]}
        hot={hotField.startsWith('cat.')}
        hotKey={hotField.startsWith('cat.') ? hotField.slice(4) : ''}
        dim={dim && !hotField.startsWith('cat.') && hotFn !== 'cat_eat' && hotFn !== 'cat_sleep' && hotFn !== 'cat_play' && hotFn !== 'eat'}
      />
      {showDog && (
        <DataBox
          id="data-dog"
          at={DOG_AT}
          title="dog  旺财"
          color={PET_ORANGE}
          rows={[
            ['name', '旺财'],
            ['hunger', String(dogHunger)],
            ['energy', '90'],
          ]}
          hot={hotField.startsWith('dog.')}
          hotKey={hotField.startsWith('dog.') ? hotField.slice(4) : ''}
          dim={dim && !hotField.startsWith('dog.')}
        />
      )}
      {showCat2 && (
        <DataBox
          id="data-cat2"
          at={DOG_AT}
          title="cat2  奶茶"
          color={PET_BLUE}
          rows={[
            ['name', '奶茶'],
            ['hunger', '60'],
            ['energy', '缺失'],
          ]}
          hot={phase >= 21}
          hotKey="energy"
          dim={false}
        />
      )}
      {visibleFns.map((id) => {
        const dog = id.startsWith('dog');
        const at = FN_AT[id];
        const color = dog ? PET_ORANGE : PET_BLUE;
        const owner = dog ? DOG_AT : CAT_AT;
        const field = FN_FIELD[id];
        const slot = field === 'hunger' ? 1 : 2;
        const on = hotFn === id || ((phase === 18 || phase === 20) && (id === 'cat_sleep' || id === 'cat_play'));
        const hide = dim && !on && !(phase === 18 && (id === 'cat_sleep' || id === 'cat_play'));
        return (
          <g key={id} id={`fn-${id}`} opacity={hide ? 0.28 : 1}>
            <line
              id={`link-${id}`}
              x1={at.x + FN.w / 2}
              y1={at.y}
              x2={owner.x + 36}
              y2={owner.y + 58 + slot * 24}
              stroke={color}
              strokeWidth={on ? 3 : 1.5}
              strokeDasharray={phase === 16 && id === 'cat_eat' ? '5 4' : undefined}
            />
            {phase === 16 && id === 'cat_eat' && (
              <line
                id="link-cat_eat-actual"
                x1={at.x + FN.w / 2}
                y1={at.y}
                x2={DOG_AT.x + 36}
                y2={DOG_AT.y + 82}
                stroke="#b42318"
                strokeWidth="3"
              />
            )}
            <g
              transform={`translate(${at.x} ${at.y})`}
              onClick={(event) => {
                event.stopPropagation();
                if (!clickable || !FN_LINES[id]) return;
                setPicked(id);
                setPetPick(FN_LINES[id]);
              }}
              style={{ cursor: clickable && FN_LINES[id] ? 'pointer' : 'default' }}
            >
              <rect id={`fn-box-${id}`} width={FN.w} height={FN.h} rx="8" fill={on ? color : '#fff'} stroke={color} strokeWidth="2" />
              <text x="10" y="24" fontSize="15" fontWeight="700" fill={on ? '#fff' : color}>
                {id === 'eat' ? 'eat' : id}
              </text>
            </g>
          </g>
        );
      })}
      {extras &&
        ['兔', '仓鼠', '鹦鹉'].map((name, index) => (
          <g key={name} id={`extra-${name}`} opacity="0.85">
            <rect x={16 + index * 210} y="360" width="150" height="44" rx="8" fill="#fff" stroke="#98a2b3" />
            <text x={28 + index * 210} y="388" fontSize="16" fill="#344054">
              {name}
            </text>
            <rect x={16 + index * 210} y="412" width="92" height="28" rx="6" fill="#fff" stroke="#98a2b3" />
            <text x={26 + index * 210} y="431" fontSize="13" fill="#667085">
              行为
            </text>
          </g>
        ))}
      {error && (
        <text id="grow-error" x="16" y="448" fontSize="20" fontWeight="700" fill="#b42318">
          {error}
        </text>
      )}
    </svg>
  );
}

function DataBox({
  id,
  at,
  title,
  color,
  rows,
  hot,
  hotKey,
  dim,
}: {
  id: string;
  at: { x: number; y: number };
  title: string;
  color: string;
  rows: [string, string][];
  hot: boolean;
  hotKey: string;
  dim: boolean;
}) {
  return (
    <g id={id} transform={`translate(${at.x} ${at.y})`} opacity={dim ? 0.28 : 1}>
      <rect width={BOX.w} height={BOX.h} rx="12" fill="#fff" stroke={color} strokeWidth={hot ? 3 : 2} />
      <text x="14" y="28" fontSize="18" fontWeight="700" fill={color}>
        {title}
      </text>
      {rows.map((row, index) => (
        <text
          key={`${id}-${row[0]}`}
          id={`${id}-${row[0]}`}
          x="14"
          y={58 + index * 24}
          fontSize="16"
          fontWeight={hotKey === row[0] || (hotKey === 'energy' && row[0] === 'stamina') ? 700 : 400}
          fill={row[1] === '缺失' ? '#b42318' : '#1c1917'}
        >
          {row[0]}　{row[1]}
        </text>
      ))}
    </g>
  );
}

function CatPair({
  packed,
  hunger1,
  hunger2,
  showEat,
  link,
  note1,
  note2,
  outside,
}: {
  packed: boolean;
  hunger1: number;
  hunger2: number;
  showEat: boolean;
  link: 'none' | 'left' | 'right';
  note1?: string;
  note2?: string;
  outside?: boolean;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-3">
      <div className="flex items-start justify-center gap-8">
        <CatPile
          name="橘子"
          age={2}
          hunger={hunger1}
          src="/lesson09/breed-orange.jpg"
          box={packed ? 'cat1' : undefined}
          loose={packed ? undefined : ['name1', 'age1', 'hunger1']}
          hot={link === 'left'}
          note={note1}
        />
        <CatPile
          name="奶茶"
          age={3}
          hunger={hunger2}
          src="/lesson09/breed-ragdoll.jpg"
          box={packed ? 'cat2' : undefined}
          loose={packed ? undefined : ['name2', 'age2', 'hunger2']}
          hot={link === 'right'}
          note={note2}
        />
      </div>
      {showEat && (
        <div className="text-center">
          {outside && <p className="text-base text-text-secondary">写在字典外面</p>}
          <p className={`text-2xl ${link === 'none' ? 'text-text-primary' : 'font-semibold text-accent'}`}>
            {link === 'left' ? 'eat(cat1)' : link === 'right' ? 'eat(cat2)' : 'eat(cat)'}
          </p>
        </div>
      )}
    </div>
  );
}

function CatPile({
  name,
  age,
  hunger,
  src,
  box,
  loose,
  hot,
  note,
}: {
  name: string;
  age: number;
  hunger: number;
  src: string;
  box?: string;
  loose?: string[];
  hot?: boolean;
  note?: string;
}) {
  return (
    <div className={`flex w-52 flex-col items-center gap-2 rounded-2xl p-2 ${hot ? 'ring-2 ring-accent' : ''}`}>
      <img src={src} alt={name} className="h-32 w-32 rounded-2xl object-cover" />
      {note && <p className="text-base font-semibold text-accent">{note}</p>}
      {box ? (
        <div className={`w-full rounded-xl border px-3 py-2 text-center text-lg ${hot ? 'border-accent' : 'border-border-light'}`}>
          <p className="whitespace-nowrap">{box}　{name}</p>
          <p>年龄　{age}</p>
          <p className={hot ? 'font-semibold text-accent' : ''}>饥饿　{hunger}</p>
        </div>
      ) : (
        <ul className="text-center text-lg">
          {loose?.map((key, index) => (
            <li key={key}>
              {key}　{index === 0 ? name : index === 1 ? age : hunger}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function usePoint(go: boolean, from: [number, number], to: [number, number]) {
  const [point, setPoint] = useState(from);
  useEffect(() => {
    const start = point;
    const end = go ? to : from;
    const began = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / 700);
      const eased = t * t * (3 - 2 * t);
      setPoint([start[0] + (end[0] - start[0]) * eased, start[1] + (end[1] - start[1]) * eased]);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // 只在是否移动切换时，从当前位置走到目标。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go]);
  return point;
}

function Bundle({ phase }: { phase: number }) {
  const structured = phase >= 5;
  const cat = usePoint(phase >= 2, [CAT_AT.x, CAT_AT.y], [28, 36]);
  const dog = usePoint(phase >= 4, [DOG_AT.x, DOG_AT.y], [336, 36]);
  const catFns = [
    usePoint(phase >= 2, [FN_AT.cat_eat.x, FN_AT.cat_eat.y], [40, 230]),
    usePoint(phase >= 2, [FN_AT.cat_sleep.x, FN_AT.cat_sleep.y], [40, 280]),
    usePoint(phase >= 2, [FN_AT.cat_play.x, FN_AT.cat_play.y], [40, 330]),
  ];
  const dogFns = [
    usePoint(phase >= 4, [FN_AT.dog_eat.x, FN_AT.dog_eat.y], [348, 230]),
    usePoint(phase >= 4, [FN_AT.dog_sleep.x, FN_AT.dog_sleep.y], [348, 280]),
    usePoint(phase >= 4, [FN_AT.dog_walk.x, FN_AT.dog_walk.y], [348, 330]),
  ];
  const markAttr = phase === 8 ? 'name' : phase === 9 || phase === 11 ? 'hunger' : phase === 10 || phase === 12 || phase === 13 ? 'energy' : '';
  const markFn = phase === 11 ? 'eat' : phase === 12 ? 'sleep' : phase === 13 ? 'play' : '';
  return (
    <svg viewBox="0 0 640 460" className="h-full w-full">
      {structured && (
        <rect x="16" y="12" width="292" height="430" rx="16" fill="none" stroke={PET_BLUE} strokeWidth={phase === 6 ? 4 : 2} />
      )}
      {structured && (
        <rect x="332" y="12" width="292" height="430" rx="16" fill="none" stroke={PET_ORANGE} strokeWidth="2" />
      )}
      <ClassSide
        idPrefix="cat"
        origin={cat}
        fns={catFns}
        title={structured ? 'Cat' : 'cat'}
        color={PET_BLUE}
        values={structured ? undefined : ['橘子', '80', '60']}
        methods={structured ? ['eat()', 'sleep()', 'play()'] : ['cat_eat', 'cat_sleep', 'cat_play']}
        fields={['name', 'hunger', 'energy']}
        links={['hunger', 'energy', 'energy']}
        opacity={phase === 3 ? 0.35 : 1}
        hot={phase === 1}
        showLinks={phase < 5}
        markAttr={markAttr}
        markFn={markFn}
      />
      <ClassSide
        idPrefix="dog"
        origin={dog}
        fns={dogFns}
        title={structured ? 'Dog' : 'dog'}
        color={PET_ORANGE}
        values={structured ? undefined : ['旺财', '70', '90']}
        methods={structured ? ['eat()', 'sleep()', 'walk()'] : ['dog_eat', 'dog_sleep', 'dog_walk']}
        fields={['name', 'hunger', 'energy']}
        links={['hunger', 'energy', 'energy']}
        opacity={phase === 1 ? 0.35 : 1}
        hot={phase === 3}
        showLinks={phase < 5}
        markAttr=""
        markFn=""
      />
    </svg>
  );
}

function ClassSide({
  idPrefix,
  origin,
  fns,
  title,
  color,
  values,
  methods,
  fields,
  links,
  opacity,
  hot,
  showLinks,
  markAttr,
  markFn,
}: {
  idPrefix: string;
  origin: [number, number];
  fns: [number, number][];
  title: string;
  color: string;
  values?: string[];
  methods: string[];
  fields: string[];
  links: string[];
  opacity: number;
  hot: boolean;
  showLinks: boolean;
  markAttr: string;
  markFn: string;
}) {
  return (
    <g opacity={opacity} id={`${idPrefix}-group`}>
      <g id={`${idPrefix}-data`} transform={`translate(${origin[0]} ${origin[1]})`}>
        <rect width="250" height="128" rx="12" fill="#fff" stroke={color} strokeWidth={hot ? 3 : 2} />
        <text x="16" y="28" fontSize="22" fontWeight="700" fill={color}>{title}</text>
        {!values && <text x="16" y="52" fontSize="15" fill="#667085">属性 attribute</text>}
        {fields.map((field, index) => (
          <text
            key={field}
            x="16"
            y={(values ? 58 : 78) + index * 24}
            fontSize="18"
            fontWeight={markAttr === field ? 700 : 400}
            fill={markAttr === field ? color : '#1c1917'}
          >
            {values ? `${field}　${values[index]}` : field}
          </text>
        ))}
      </g>
      {fns.map((fn, index) => {
        const fieldIndex = fields.indexOf(links[index]);
        const targetY = origin[1] + (values ? 58 : 78) + fieldIndex * 24;
        return (
          <g key={`${idPrefix}-${methods[index]}`} id={`${idPrefix}-fn-${index}`}>
            {showLinks && (
              <line
                id={`${idPrefix}-link-${index}`}
                x1={fn[0] + 65}
                y1={fn[1]}
                x2={origin[0] + 80}
                y2={targetY}
                stroke={color}
                strokeWidth={hot ? 2.5 : 1.5}
              />
            )}
            <g transform={`translate(${fn[0]} ${fn[1]})`}>
              {!values && index === 0 && (
                <text x="0" y="-14" fontSize="15" fill="#667085">方法 method</text>
              )}
              <rect
                width="150"
                height="40"
                rx="10"
                fill={markFn && methods[index].startsWith(markFn) ? color : '#fff'}
                stroke={color}
                strokeWidth="2"
              />
              <text
                x="12"
                y="26"
                fontSize="16"
                fontWeight="700"
                fill={markFn && methods[index].startsWith(markFn) ? '#fff' : color}
              >
                {methods[index]}
              </text>
            </g>
          </g>
        );
      })}
    </g>
  );
}

function Instances({ phase }: { phase: number }) {
  const hunger1 = useHunger(phase >= 3 ? 60 : 80);
  const energy2 = useHunger(phase >= 4 ? 120 : 90);
  const eat = phase === 3;
  const sleep = phase === 4;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
      <div className="flex items-center gap-2">
        <ClassBox eat={eat || phase === 0} sleep={sleep || phase === 0} />
        <div className="flex flex-col gap-5">
          {phase >= 1 && (
            <InstanceRow
              name="cat1 橘子"
              src="/lesson09/breed-orange.jpg"
              hunger={hunger1}
              energy={60}
              markHunger={eat}
            />
          )}
          {phase >= 2 && (
            <InstanceRow
              name="cat2 奶茶"
              src="/lesson09/breed-ragdoll.jpg"
              hunger={60}
              energy={energy2}
              markEnergy={sleep}
            />
          )}
        </div>
      </div>
      {phase >= 5 && (
        <div className="grid w-full max-w-3xl grid-cols-2 gap-3 text-center text-lg">
          <p className="rounded-2xl border border-border-light px-3 py-2">
            <span className="font-mono text-base">cat_eat(cat1)</span>
            <span className="mt-1 block text-text-secondary">函数从外面改数据</span>
          </p>
          <p className="rounded-2xl border-2 border-accent px-3 py-2">
            <span className="font-mono text-base">cat1.eat()</span>
            <span className="mt-1 block text-text-secondary">对象调用类里的方法</span>
          </p>
        </div>
      )}
    </div>
  );
}

function ClassBox({ eat, sleep }: { eat: boolean; sleep: boolean }) {
  return (
    <div className="w-52 shrink-0 rounded-3xl border-2 border-accent px-5 py-4 text-lg text-text-primary">
      <p className="text-2xl font-semibold text-accent">Cat</p>
      <p className="mt-3 text-base text-text-secondary">属性</p>
      <p>名字　饥饿　精力</p>
      <p className="mt-3 text-base text-text-secondary">方法</p>
      <p className={eat ? 'font-semibold text-accent' : ''}>eat()</p>
      <p className={sleep ? 'font-semibold text-accent' : ''}>sleep()</p>
    </div>
  );
}

function InstanceRow({
  name,
  src,
  hunger,
  energy,
  markHunger,
  markEnergy,
}: {
  name: string;
  src: string;
  hunger: number;
  energy: number;
  markHunger?: boolean;
  markEnergy?: boolean;
}) {
  return (
    <div className="flex items-center">
      <div className="h-0.5 w-14 bg-accent" />
      <div className="flex items-center gap-3 rounded-2xl border border-border-light bg-white px-3 py-2">
        <img src={src} alt={name} className="h-20 w-20 rounded-xl object-cover" />
        <div className="whitespace-nowrap text-lg text-text-primary">
          <p className="font-semibold">{name}</p>
          <p className={markHunger ? 'font-semibold text-accent' : ''}>hunger　{hunger}</p>
          <p className={markEnergy ? 'font-semibold text-accent' : ''}>energy　{energy}</p>
        </div>
      </div>
    </div>
  );
}

export function TwoCats({
  hunger1,
  hunger2,
  mark1,
  mark2,
  featureLabel,
  behavior,
  behaviorShared,
  hideBehavior,
  onlyFirst,
  stack,
}: {
  hunger1: number;
  hunger2: number;
  mark1?: boolean;
  mark2?: boolean;
  featureLabel: string;
  behavior: string;
  behaviorShared?: boolean;
  hideBehavior?: boolean;
  onlyFirst?: boolean;
  stack?: boolean;
}) {
  return (
    <div className={`flex h-full min-h-0 items-center justify-center overflow-hidden px-3 ${stack ? 'flex-col gap-4' : 'gap-8'}`}>
      <div className="flex items-start justify-center gap-6">
      <CatCard
        name="橘子"
        age={2}
        hunger={hunger1}
        src="/lesson09/breed-orange.jpg"
        compact={false}
        stack={stack}
        featureLabel={featureLabel}
        behavior={hideBehavior ? '' : behavior}
        markFeature={mark1}
        markBehavior={mark1}
      />
      {!onlyFirst && (
        <CatCard
          name="奶茶"
          age={3}
          hunger={hunger2}
          src="/lesson09/breed-ragdoll.jpg"
          compact={false}
          stack={stack}
          featureLabel={featureLabel}
          behavior={hideBehavior || behaviorShared ? '' : behavior}
          markFeature={mark2}
          markBehavior={mark2}
        />
      )}
      </div>
      {behaviorShared && !hideBehavior && (
        <p className={`text-2xl ${mark1 || mark2 ? 'font-semibold text-accent' : 'text-text-primary'}`}>{behavior}</p>
      )}
    </div>
  );
}

