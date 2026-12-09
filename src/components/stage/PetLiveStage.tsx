import { useEffect, useState } from 'react';
import { DANGO, LIVE_STEPS, ORANGE, applyLive, type LivePet } from '../../data/parts/pet-live/flow';
import { useStageAdvance } from '../../hooks/useStageAdvance';

type Action = 'feed' | 'play' | 'show';

export function PetLiveStage({ sceneId }: { sceneId: string }) {
  const { phase, advance, retreat, reset } = useStageAdvance(sceneId, LIVE_STEPS.length - 1);
  const step = LIVE_STEPS[phase]!;
  const lab = phase >= 4;
  const callShow = phase >= 5;
  const [pets, setPets] = useState<[LivePet, LivePet]>([{ ...ORANGE }, { ...DANGO }]);
  const [pick, setPick] = useState<0 | 1>(0);
  const [action, setAction] = useState<Action | null>(null);
  const [before, setBefore] = useState<number | null>(null);
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    setPets([{ ...ORANGE }, { ...DANGO }]);
    setPick(0);
    setAction(null);
    setBefore(null);
    setLog([]);
  }, [sceneId]);

  const names = ['p1', 'p2'] as const;
  const run = (next: Action) => {
    const current = pets[pick]!;
    const result = applyLive(current, next, callShow);
    setBefore(current.energy);
    setAction(next);
    setPets((pair) => {
      const copy: [LivePet, LivePet] = [{ ...pair[0] }, { ...pair[1] }];
      copy[pick] = result.pet;
      return copy;
    });
    if (result.line) setLog((lines) => [...lines, result.line]);
  };

  const call =
    action === 'feed' ? `${names[pick]}.feed(10)` : action === 'play' ? `${names[pick]}.play()` : action === 'show' ? `${names[pick]}.show()` : '尚未调用';
  const amount = action === 'feed' ? 'amount → 10' : action === 'play' ? '没有其他参数' : '';

  return (
    <div className="flex h-full min-h-0 flex-col bg-white px-3 py-2">
      {lab ? (
        <>
          <div className="grid grid-cols-2 gap-3">
            {pets.map((pet, index) => (
              <button
                key={pet.name}
                type="button"
                onClick={() => setPick(index as 0 | 1)}
                className={`rounded-2xl border-2 px-4 py-3 text-left ${pick === index ? 'border-accent bg-[#E7F3EE]' : 'border-border-light bg-white'}`}
              >
                <p className="text-2xl font-semibold text-text-primary">
                  {pet.name} · {names[index]}
                </p>
                <p className="mt-1 font-mono text-xl text-text-primary">energy = {pet.energy}</p>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#E6EBE8]">
                  <div className="h-full bg-accent" style={{ width: `${Math.max(0, Math.min(100, pet.energy))}%` }} />
                </div>
                <p className="mt-2 text-base text-text-secondary">{pick === index ? '当前选中' : '点击选择'}</p>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Ctrl on={() => run('feed')}>喂食 +10</Ctrl>
            <Ctrl on={() => run('play')}>玩耍 -20</Ctrl>
            <Ctrl on={() => run('show')}>查看状态</Ctrl>
            <Ctrl
              on={() => {
                setPets([{ ...ORANGE }, { ...DANGO }]);
                setAction(null);
                setBefore(null);
                setLog([]);
              }}
            >
              重置
            </Ctrl>
          </div>
          <div className="mt-3 rounded-2xl bg-[#F7FAF8] px-4 py-3 font-mono text-lg leading-relaxed text-text-primary">
            <p>当前执行：{call}</p>
            <p>self → {names[pick]} 所绑定的实例{amount ? `　${amount}` : ''}</p>
            {action && before != null && action !== 'show' && (
              <p>
                energy: {before} → {pets[pick]!.energy}
              </p>
            )}
            {callShow && action === 'feed' && <p>self.show() 的 self 仍是这一个实例</p>}
          </div>
          {log.length > 0 && <pre className="mt-2 whitespace-pre-wrap font-mono text-lg text-text-primary">{log.join('\n')}</pre>}
        </>
      ) : (
        <div className="rounded-2xl bg-[#F7FAF8] px-4 py-6">
          <p className="text-2xl font-semibold text-text-primary">方法写在类里，一份定义给所有实例用。</p>
          <p className="mt-2 text-xl text-text-primary">当前出现到：{['__init__', 'feed', 'play', 'show'][phase]}</p>
        </div>
      )}
      <p className="mt-2 text-xl font-semibold leading-snug text-text-primary">{step.caption}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Ctrl on={() => retreat()}>上一步</Ctrl>
        <Ctrl on={() => advance()}>下一步</Ctrl>
        <Ctrl
          on={() => {
            reset();
            setPets([{ ...ORANGE }, { ...DANGO }]);
            setPick(0);
            setAction(null);
            setBefore(null);
            setLog([]);
          }}
        >
          重置步骤
        </Ctrl>
        <span className="ml-2 font-mono text-base text-text-secondary">
          {phase + 1} / {LIVE_STEPS.length}
        </span>
      </div>
    </div>
  );
}

function Ctrl({ children, on }: { children: string; on: () => void }) {
  return (
    <button
      type="button"
      className="rounded-full border border-border-light px-3 py-1 text-base text-text-primary"
      onClick={(event) => {
        event.stopPropagation();
        on();
      }}
    >
      {children}
    </button>
  );
}
