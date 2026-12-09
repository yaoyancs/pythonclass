import { useEffect, useState } from 'react';
import {
  comboCode,
  comboResult,
  modeCode,
  modeOutput,
  PREDICTS,
  publishSelfCode,
  SELF_STEPS,
  selfStep,
  selfView,
  whyCode,
  type CallDef,
  type CallHow,
  type SelfKind,
  type SpeakMode,
} from '../../data/parts/self-bind/flow';
import { useStageAdvance } from '../../hooks/useStageAdvance';
import { OopGraph } from './OopStage';

export function SelfBindStage({ kind, sceneId }: { kind: SelfKind; sceneId: string }) {
  const steps = SELF_STEPS[kind].length;
  const { phase, advance, retreat, reset } = useStageAdvance(sceneId, steps - 1);
  const step = selfStep(kind, phase);
  const [who, setWho] = useState<'p1' | 'p2' | null>(null);
  const [shown, setShown] = useState(false);
  const [mode, setMode] = useState<SpeakMode>('none');
  const [defKind, setDefKind] = useState<CallDef>('bare');
  const [how, setHow] = useState<CallHow>('inst');
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    setWho(null);
    setShown(false);
    setOpened(false);
    publishSelfCode(null);
  }, [sceneId, phase]);

  useEffect(() => {
    if (kind === 'add') publishSelfCode(modeCode(mode));
    if (kind === 'call') publishSelfCode(comboCode(defKind, how));
  }, [kind, mode, defKind, how]);

  const pick = (id: 'p1' | 'p2') => {
    setWho(id);
    publishSelfCode(whyCode(id));
  };

  const reveal = () => {
    setShown(true);
    (window as unknown as { __pyclassRun?: () => void }).__pyclassRun?.();
  };

  const resultText =
    kind === 'add' ? modeOutput(mode) : kind === 'call' ? comboResult(defKind, how).text : step.output;
  const showResult = kind === 'add' || kind === 'call' || (resultText && (!step.hold || shown || opened));

  return (
    <div className="flex h-full min-h-0 flex-col bg-white px-3 py-2">
      <OopGraph view={selfView(kind, phase, who, mode, { def: defKind, how }, opened)} />
      {kind === 'add' && (
        <div className="mb-2 flex flex-wrap gap-2">
          <Ctrl hot={mode === 'none'} on={() => setMode('none')}>
            没有 self
          </Ctrl>
          <Ctrl hot={mode === 'self'} on={() => setMode('self')}>
            有 self
          </Ctrl>
          <Ctrl hot={mode === 'obj'} on={() => setMode('obj')}>
            其他参数名
          </Ctrl>
        </div>
      )}
      {kind === 'call' && (
        <div className="mb-2 flex flex-wrap gap-2">
          <Ctrl hot={defKind === 'bare'} on={() => { setDefKind('bare'); if (how === 'cls-arg') setHow('cls'); }}>
            def speak()
          </Ctrl>
          <Ctrl hot={defKind === 'self'} on={() => setDefKind('self')}>
            def speak(self)
          </Ctrl>
          <Ctrl hot={how === 'inst'} on={() => setHow('inst')}>
            p.speak()
          </Ctrl>
          <Ctrl hot={how === 'cls'} on={() => setHow('cls')}>
            Pet.speak()
          </Ctrl>
          {defKind === 'self' && (
            <Ctrl hot={how === 'cls-arg'} on={() => setHow('cls-arg')}>
              Pet.speak(p)
            </Ctrl>
          )}
        </div>
      )}
      {kind === 'why' && phase === 3 && (
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Ctrl on={() => pick('p1')} hot={who === 'p1'}>
            p1.speak()
          </Ctrl>
          <Ctrl on={() => pick('p2')} hot={who === 'p2'}>
            p2.speak()
          </Ctrl>
          <span className="text-lg text-text-primary">
            {who === 'p1' ? '输出：橘子 打招呼' : who === 'p2' ? '输出：团子 打招呼' : '先选一只宠物'}
          </span>
        </div>
      )}
      {kind === 'name' && (
        <div className="mb-2 flex flex-wrap gap-2">
          {PREDICTS.map((item, index) => (
            <Ctrl key={item.id} hot={phase === index} on={() => advanceTo(index)}>
              {`第 ${index + 1} 题`}
            </Ctrl>
          ))}
          <Ctrl on={() => setOpened(true)}>揭晓</Ctrl>
          <Ctrl
            on={() => {
              setOpened(true);
              publishSelfCode(PREDICTS[phase]?.code ?? null);
              window.setTimeout(() => (window as unknown as { __pyclassRun?: () => void }).__pyclassRun?.(), 0);
            }}
          >
            运行
          </Ctrl>
        </div>
      )}
      <p className="text-xl font-semibold leading-snug text-text-primary">{step.caption}</p>
      {step.ask && kind !== 'name' && <p className="mt-1 text-lg text-text-primary">{step.ask}</p>}
      {kind === 'name' && !opened && <p className="mt-1 text-lg text-text-primary">先预测，再揭晓，再运行。</p>}
      {step.hold && !shown && kind === 'conflict' && phase === 1 && (
        <div className="mt-2">
          <Ctrl on={reveal}>运行</Ctrl>
        </div>
      )}
      {showResult && resultText && kind !== 'why' && (kind !== 'name' || opened) && (
        <pre className="mt-1 whitespace-pre-wrap font-mono text-lg text-text-primary">
          <MarkError text={resultText} />
        </pre>
      )}
      {kind === 'add' && (
        <p className="mt-1 text-lg text-text-primary">
          {mode === 'none'
            ? '实例调用已经把实例传进来了，只是没有形参可以接住。'
            : '不是因为写了 self，Python 才自动传入对象。通过实例调用普通实例方法时会自动传入实例，所以需要一个形参来接收它。self 只是这个形参的常用名字。'}
        </p>
      )}
      {kind === 'name' && opened && <p className="mt-1 text-lg text-text-primary">{PREDICTS[phase]?.why}</p>}
      {step.explain && (kind !== 'conflict' || shown || phase > 1) && kind !== 'add' && (
        <p className="mt-1 text-lg text-text-primary">{step.explain}</p>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Ctrl on={() => retreat()}>上一步</Ctrl>
        <Ctrl on={() => advance()}>下一步</Ctrl>
        <Ctrl
          on={() => {
            reset();
            setWho(null);
            setShown(false);
            setOpened(false);
            setMode('none');
            setDefKind('bare');
            setHow('inst');
            publishSelfCode(null);
          }}
        >
          重置
        </Ctrl>
        <span className="ml-2 font-mono text-base text-text-secondary">
          {phase + 1} / {steps}
        </span>
      </div>
    </div>
  );

  function advanceTo(index: number) {
    setOpened(false);
    publishSelfCode(null);
    const delta = index - phase;
    if (delta > 0) for (let i = 0; i < delta; i += 1) advance();
    if (delta < 0) for (let i = 0; i < -delta; i += 1) retreat();
  }
}

function MarkError({ text }: { text: string }) {
  const parts = text.split(/(\d+)/g);
  return (
    <>
      {parts.map((part, index) =>
        /^\d+$/.test(part) ? (
          <mark key={index} className="rounded bg-[#F6D7A8] px-0.5 text-text-primary">
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function Ctrl({ children, on, hot = false }: { children: string; on: () => void; hot?: boolean }) {
  return (
    <button
      type="button"
      className={`rounded-full border px-3 py-1 text-base ${hot ? 'border-accent bg-accent text-white' : 'border-border-light text-text-primary'}`}
      onClick={(event) => {
        event.stopPropagation();
        on();
      }}
    >
      {children}
    </button>
  );
}
