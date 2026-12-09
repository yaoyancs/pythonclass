import { useState } from 'react';
import type { OopDrillId } from '../../data/parts/shop-class/oopDrill';

const ANSWERS: Record<'ex6', { task: string; expect: string }> = {
  ex6: {
    task: 'position 从 0 开始。forward 增加播放位置，不超过 duration。backward 减少，不低于 0。',
    expect: '30\n120\n70',
  },
};

export function OopLabStage({ id }: { id: OopDrillId }) {
  if (id !== 'ex6') return null;
  const answer = ANSWERS[id];
  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-white px-3 py-2">
      <p className="text-lg text-text-primary">{answer.task}</p>
      <VideoDemo />
      <div className="mt-2">
        <p className="text-base font-semibold text-text-primary">预期输出</p>
        <pre className="font-mono text-lg text-text-primary">{answer.expect}</pre>
      </div>
    </div>
  );
}

function VideoDemo() {
  const [position, setPosition] = useState(0);
  const [call, setCall] = useState('初始 position = 0');
  const [, setPast] = useState<number[]>([0]);
  const duration = 120;
  const jump = (next: number, label: string) => {
    const clamped = Math.max(0, Math.min(duration, next));
    setPosition(clamped);
    setPast((items) => [...items, clamped]);
    const edge = next > duration ? '到达终点，position 停在总时长' : next < 0 ? '到达起点，position 停在 0' : '';
    setCall(edge ? `${label} → ${edge}` : label);
  };
  return (
    <div>
      <p className="mt-1 font-mono text-lg text-text-primary">{call}</p>
      <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-[#E7EEEA]">
        <div className="h-full bg-[#0A5C4F] transition-all" style={{ width: `${(position / duration) * 100}%` }} />
      </div>
      <p className="mt-1 text-lg text-text-primary">
        {fmt(position)} / {fmt(duration)}　
        <span className="font-semibold text-[#9A3412]">position = {position}</span>
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Ctrl onClick={() => jump(position + 30, 'v.forward(30)')}>前进 30 秒</Ctrl>
        <Ctrl onClick={() => jump(position + 100, 'v.forward(100)')}>前进 100 秒</Ctrl>
        <Ctrl onClick={() => jump(position - 50, 'v.backward(50)')}>后退 50 秒</Ctrl>
        <Ctrl
          onClick={() => {
            setPosition(0);
            setPast([0]);
            setCall('重置');
          }}
        >
          重置
        </Ctrl>
        <Ctrl
          onClick={() => {
            setPast((items) => {
              if (items.length <= 1) return items;
              const next = items.slice(0, -1);
              setPosition(next[next.length - 1]);
              setCall('回到上一步');
              return next;
            });
          }}
        >
          上一步
        </Ctrl>
      </div>
    </div>
  );
}

function fmt(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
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
