import { useEffect, useState } from 'react';
import { OOP_STEPS, oopStep, oopView, type OopKind, type OopView } from '../../data/parts/shop-class/oopFlow';
import { useStageAdvance } from '../../hooks/useStageAdvance';

interface Props {
  kind: OopKind;
  sceneId: string;
}

export function OopStage({ kind, sceneId }: Props) {
  const steps = OOP_STEPS[kind];
  const { phase, advance, retreat, reset, done } = useStageAdvance(sceneId, steps.length - 1);
  const step = oopStep(kind, phase);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<'once' | 'keep'>('once');
  const [hunger1, setHunger1] = useState(80);
  const [hunger2, setHunger2] = useState(60);
  const [who, setWho] = useState<'cat1' | 'cat2' | null>(null);
  const [initName, setInitName] = useState('橘子');
  const [initEnergy, setInitEnergy] = useState('50');

  useEffect(() => {
    setPlaying(false);
    setMode('once');
    setHunger1(80);
    setHunger2(60);
    setWho(null);
    setInitName('橘子');
    setInitEnergy('50');
  }, [sceneId]);

  useEffect(() => {
    if (!playing || done) return;
    const timer = window.setInterval(() => {
      if (!advance()) setPlaying(false);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [playing, done, advance]);

  const eat = (id: 'cat1' | 'cat2') => {
    setWho(id);
    if (mode === 'once') {
      setHunger1(id === 'cat1' ? 60 : 80);
      setHunger2(id === 'cat2' ? 40 : 60);
      return;
    }
    if (id === 'cat1') setHunger1((value) => value - 20);
    else setHunger2((value) => value - 20);
  };

  const view = oopView(kind, phase, { hunger1, hunger2, who, initName, initEnergy });

  return (
    <div className="flex h-full min-h-0 flex-col bg-white px-3 py-2">
      <OopGraph view={view} />
      {kind === 'init' && (
        <div className="mb-2 flex flex-wrap items-center gap-2 text-lg text-text-primary">
          <span>初始化参数</span>
          <input value={initName} onChange={(event) => setInitName(event.target.value)} className="w-28 rounded border border-border-light px-2 py-1 font-mono" />
          <input value={initEnergy} onChange={(event) => setInitEnergy(event.target.value)} className="w-20 rounded border border-border-light px-2 py-1 font-mono" />
          <span className="font-mono">p1 = Pet("{initName}", {initEnergy})</span>
        </div>
      )}
      {kind === 'self' && phase === 5 && (
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Ctrl onClick={() => eat('cat1')}>cat1.eat()</Ctrl>
          <Ctrl onClick={() => eat('cat2')}>cat2.eat()</Ctrl>
          <Ctrl
            onClick={() => {
              setMode('once');
              setHunger1(80);
              setHunger2(60);
              setWho(null);
            }}
          >
            独立演示
          </Ctrl>
          <Ctrl
            onClick={() => {
              setMode('keep');
              setHunger1(80);
              setHunger2(60);
              setWho(null);
            }}
          >
            连续调用
          </Ctrl>
          <span className="text-base text-text-secondary">{mode === 'once' ? '每次从 80 / 60 开始' : '保留上次的饥饿值'}</span>
        </div>
      )}
      <p className="text-xl font-semibold leading-snug text-text-primary">{step.caption}</p>
      {step.ask && <p className="mt-1 text-lg text-text-primary">{step.ask}</p>}
      {step.output && (
        <pre className="mt-1 whitespace-pre-wrap font-mono text-lg text-text-primary">{step.output}</pre>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Ctrl
          onClick={() => {
            setPlaying(false);
            retreat();
          }}
        >
          上一步
        </Ctrl>
        <Ctrl
          onClick={() => {
            setPlaying(false);
            advance();
          }}
        >
          下一步
        </Ctrl>
        <Ctrl onClick={() => setPlaying((value) => !value)}>{playing && !done ? '暂停' : '自动播放'}</Ctrl>
        <Ctrl
          onClick={() => {
            setPlaying(false);
            reset();
            setHunger1(80);
            setHunger2(60);
            setWho(null);
          }}
        >
          重置
        </Ctrl>
        <span className="ml-2 font-mono text-base text-text-secondary">
          {phase + 1} / {steps.length}
        </span>
      </div>
    </div>
  );
}

export function OopGraph({ view, tall = false }: { view: OopView; tall?: boolean }) {
  return (
    <svg viewBox={tall ? '0 0 980 460' : '0 0 980 420'} className="min-h-0 w-full flex-1">
      <defs>
        <marker id="oop-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0A5C4F" />
        </marker>
        <marker id="oop-arrow-hot" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#9A3412" />
        </marker>
      </defs>
      {view.boxes.map((item) => (
        <g key={item.id} id={item.id} opacity={item.show ? 1 : 0}>
          <rect
            x={item.x}
            y={item.y}
            width={item.w}
            height={item.h}
            rx={12}
            fill={item.hot ? '#C5E0D6' : '#fff'}
            stroke={item.hot ? '#9A3412' : '#1F2E28'}
            strokeWidth={item.hot ? 2.5 : 1.5}
            strokeDasharray={item.dashed ? '6 4' : undefined}
          />
          <text
            x={item.x + (item.large ? 28 : 12)}
            y={item.y + (item.large ? 52 : 30)}
            fontSize={item.large ? 32 : 22}
            fontWeight={700}
            fill="#0A5C4F"
          >
            {item.title}
          </text>
          {item.lines.map((row, index) => (
            <text
              key={row.id}
              id={row.id}
              x={item.x + (item.large ? 28 : 12)}
              y={item.y + (item.large ? 120 : 58) + index * (item.large ? 56 : 28)}
              fontSize={item.large ? 30 : 20}
              fontFamily="ui-monospace, monospace"
              fontWeight={row.hot ? 700 : 500}
              fill={row.hot ? '#9A3412' : '#0A1210'}
            >
              {row.text}
            </text>
          ))}
        </g>
      ))}
      {view.edges.map((item) => {
        const color = item.hot ? '#9A3412' : '#0A5C4F';
        const marker = item.hot ? 'url(#oop-arrow-hot)' : 'url(#oop-arrow)';
        const elbow = Boolean(item.elbow && item.x2 > item.x1 + 24);
        const midX = (item.x1 + item.x2) / 2;
        const labelX = elbow ? (midX + item.x2) / 2 : (item.x1 + item.x2) / 2;
        const labelY = elbow ? item.y2 - 14 : (item.y1 + item.y2) / 2 - 8;
        const labelW = item.label ? item.label.length * 16 + 10 : 0;
        return (
          <g key={item.id} id={item.id} opacity={item.show ? 1 : 0}>
            {elbow ? (
              <path
                d={`M ${item.x1} ${item.y1} L ${midX} ${item.y1} L ${midX} ${item.y2} L ${item.x2} ${item.y2}`}
                fill="none"
                stroke={color}
                strokeWidth={item.hot ? 2.5 : 1.5}
                strokeDasharray={item.dashed ? '6 4' : undefined}
                markerEnd={marker}
              />
            ) : (
              <line
                x1={item.x1}
                y1={item.y1}
                x2={item.x2}
                y2={item.y2}
                stroke={color}
                strokeWidth={item.hot ? 2.5 : 1.5}
                strokeDasharray={item.dashed ? '6 4' : undefined}
                markerEnd={marker}
              />
            )}
            {item.label && (
              <>
                <rect x={labelX - labelW / 2} y={labelY - 16} width={labelW} height={22} rx={4} fill="#fff" />
                <text x={labelX} y={labelY} textAnchor="middle" fontSize={16} fill="#1F2E28">
                  {item.label}
                </text>
              </>
            )}
          </g>
        );
      })}
      {view.banner && (
        <text x="490" y={tall ? 440 : 400} textAnchor="middle" fontSize="22" fontWeight={700} fill="#0A5C4F">
          {view.banner}
        </text>
      )}
    </svg>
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
