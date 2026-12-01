import { useState } from 'react';
import type { OopDrillId } from '../../data/parts/shop-class/oopDrill';

const ANSWERS: Record<'ex6' | 'ex7' | 'ex8' | 'ex9', { expect: string; code: string; note?: string }> = {
  ex6: {
    expect: '30\n120\n70',
    code: `class VideoPlayer:
    def __init__(self, duration):
        self.duration = duration
        self.position = 0

    def forward(self, n):
        self.position = min(self.position + n, self.duration)

    def backward(self, n):
        self.position = max(self.position - n, 0)`,
  },
  ex7: {
    expect: '低电量\n45\n电量耗尽',
    code: `class Battery:
    def __init__(self, power):
        self.power = power

    def charge(self, n):
        self.power = min(100, self.power + n)

    def use(self, n):
        self.power = max(0, self.power - n)

    def status(self):
        if self.power == 0:
            return "电量耗尽"
        elif self.power <= 20:
            return "低电量"
        else:
            return "电量正常"`,
    note: 'charge 和 use 修改 power。status 只返回文字，不改对象。',
  },
  ex8: {
    expect: '600 800\n200000',
    code: `class Image:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def rotate(self):
        self.width, self.height = self.height, self.width

    def crop(self, w, h):
        self.width = w
        self.height = h

    def pixels(self):
        return self.width * self.height`,
    note: '旋转交换宽和高，乘积不变，所以像素总数不变。',
  },
  ex9: {
    expect: '60 50\nTrue',
    code: `class Player:
    def __init__(self, name, hp, damage):
        self.name = name
        self.hp = hp
        self.damage = damage

    def attack(self, other):
        if self.is_alive():
            other.hp = max(0, other.hp - self.damage)

    def is_alive(self):
        return self.hp > 0`,
    note: 'self 是攻击者，other 是另一个角色。方法参数可以接收自定义对象。',
  },
};

export function OopLabStage({ id }: { id: OopDrillId }) {
  if (id !== 'ex6' && id !== 'ex7' && id !== 'ex8' && id !== 'ex9') return null;
  const answer = ANSWERS[id];
  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-white px-3 py-2">
      <p className="text-sm font-semibold uppercase tracking-wide text-text-secondary">功能演示（预设，不是学生代码的运行结果）</p>
      {id === 'ex6' && <VideoDemo />}
      {id === 'ex7' && <BatteryDemo />}
      {id === 'ex8' && <ImageDemo />}
      {id === 'ex9' && <BattleDemo />}
      <div className="mt-2">
        <p className="text-base font-semibold text-text-primary">预期输出</p>
        <pre className="font-mono text-lg text-text-primary">{answer.expect}</pre>
      </div>
      <details className="mt-1 text-base text-text-secondary">
        <summary>参考代码</summary>
        <pre className="mt-1 whitespace-pre-wrap font-mono text-base text-text-primary">{answer.code}</pre>
        {answer.note && <p className="mt-1">{answer.note}</p>}
      </details>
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

function batteryStatus(power: number) {
  if (power === 0) return '电量耗尽';
  if (power <= 20) return '低电量';
  return '电量正常';
}

function BatteryDemo() {
  const [power, setPower] = useState(60);
  const [call, setCall] = useState('Battery(60)');
  const [note, setNote] = useState('');
  const [, setPast] = useState<number[]>([60]);
  const apply = (next: number, label: string) => {
    const value = Math.max(0, Math.min(100, next));
    setPower(value);
    setPast((items) => [...items, value]);
    setCall(label);
    setNote(value !== next ? (next > 100 ? '最高 100' : '最低 0') : '');
  };
  const fill = batteryStatus(power) === '电量正常' ? '#0A5C4F' : power === 0 ? '#8A938E' : '#9A3412';
  return (
    <div className="mt-2 flex flex-wrap items-center gap-4">
      <svg viewBox="0 0 180 80" className="h-24 w-44">
        <rect x="8" y="16" width="140" height="48" rx="8" fill="#fff" stroke="#1F2E28" strokeWidth="3" />
        <rect x="148" y="30" width="10" height="20" rx="2" fill="#1F2E28" />
        <rect x="14" y="22" width={128 * (power / 100)} height="36" rx="4" fill={fill} />
      </svg>
      <div>
        <p className="font-mono text-lg text-text-primary">{call}</p>
        <p className="text-lg text-text-primary">
          <span className="font-semibold text-[#9A3412]">power = {power}</span>　{batteryStatus(power)}
          {note ? `　${note}` : ''}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Ctrl onClick={() => apply(power - 45, 'b.use(45)')}>use(45)</Ctrl>
          <Ctrl onClick={() => apply(power + 30, 'b.charge(30)')}>charge(30)</Ctrl>
          <Ctrl onClick={() => apply(power - 80, 'b.use(80)')}>use(80)</Ctrl>
          <Ctrl
            onClick={() => {
              setCall(`b.status() → ${batteryStatus(power)}`);
              setNote('只查询，power 不变');
            }}
          >
            status()
          </Ctrl>
          <Ctrl
            onClick={() => {
              setPower(60);
              setPast([60]);
              setCall('重置');
              setNote('');
            }}
          >
            重置
          </Ctrl>
          <Ctrl
            onClick={() => {
              setPast((items) => {
                if (items.length <= 1) return items;
                const next = items.slice(0, -1);
                setPower(next[next.length - 1]);
                setCall('回到上一步');
                setNote('');
                return next;
              });
            }}
          >
            上一步
          </Ctrl>
        </div>
      </div>
    </div>
  );
}

function ImageDemo() {
  const [size, setSize] = useState({ w: 800, h: 600 });
  const [, setPast] = useState<{ w: number; h: number }[]>([{ w: 800, h: 600 }]);
  const [call, setCall] = useState('Image(800, 600)');
  const scale = 320 / 800;
  const canCrop = size.w >= 400 && size.h >= 500;
  const push = (w: number, h: number, label: string) => {
    setSize({ w, h });
    setPast((items) => [...items, { w, h }]);
    setCall(label);
  };
  return (
    <div className="mt-2">
      <p className="font-mono text-lg text-text-primary">{call}</p>
      <svg viewBox="0 0 420 300" className="mt-1 h-48 w-full">
        <rect
          x={40}
          y={20 + (240 - size.h * scale) / 2}
          width={size.w * scale}
          height={size.h * scale}
          fill="#C5E0D6"
          stroke="#0A5C4F"
          strokeWidth="3"
          style={{ transition: 'all 0.45s ease' }}
        />
        <text x="40" y="290" fontSize="18" fill="#0A1210">
          {`width=${size.w}  height=${size.h}  pixels=${size.w * size.h}`}
        </text>
      </svg>
      <p className="text-lg text-text-primary">为什么旋转后宽度和高度变了，像素总数却可以不变？</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Ctrl onClick={() => push(size.h, size.w, 'img.rotate()')}>rotate()</Ctrl>
        <Ctrl onClick={() => canCrop && push(400, 500, 'img.crop(400, 500)')}>{canCrop ? 'crop(400, 500)' : 'crop 超出当前尺寸'}</Ctrl>
        <Ctrl
          onClick={() => {
            setSize({ w: 800, h: 600 });
            setPast([{ w: 800, h: 600 }]);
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
              setSize(next[next.length - 1]);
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

interface Snap {
  hp1: number;
  hp2: number;
  who: 'p1' | 'p2' | null;
  micro: number;
}

function BattleDemo() {
  const [log, setLog] = useState<Snap[]>([{ hp1: 100, hp2: 80, who: null, micro: 0 }]);
  const [cursor, setCursor] = useState(0);
  const snap = log[cursor];
  const busy = snap.micro > 0;
  const showFrame = snap.who != null && snap.micro > 0 && snap.micro < 8;
  const selfIs1 = snap.who === 'p1';
  const bar1 = showFrame ? snap.hp1 : snap.hp1;
  const bar2 = showFrame ? snap.hp2 : snap.hp2;

  const push = (next: Snap) => {
    setLog((items) => [...items.slice(0, cursor + 1), next]);
    setCursor((value) => value + 1);
  };

  const start = (who: 'p1' | 'p2') => {
    if (busy) return;
    if (who === 'p1' && snap.hp1 <= 0) return;
    if (who === 'p2' && snap.hp2 <= 0) return;
    push({ hp1: snap.hp1, hp2: snap.hp2, who, micro: 1 });
  };

  const forward = () => {
    if (!snap.who || snap.micro === 0) return;
    if (snap.micro < 6) {
      push({ ...snap, micro: snap.micro + 1 });
      return;
    }
    if (snap.micro === 6) {
      const hp1 = snap.who === 'p2' ? Math.max(0, snap.hp1 - 40) : snap.hp1;
      const hp2 = snap.who === 'p1' ? Math.max(0, snap.hp2 - 30) : snap.hp2;
      push({ hp1, hp2, who: snap.who, micro: 7 });
      return;
    }
    push({ hp1: snap.hp1, hp2: snap.hp2, who: null, micro: 0 });
  };

  const victim = selfIs1 ? snap.hp2 : snap.hp1;
  const victimNext = selfIs1 ? Math.max(0, snap.hp2 - 30) : Math.max(0, snap.hp1 - 40);
  const otherHp = snap.micro >= 7 ? String(victim) : snap.micro >= 6 ? `${victim} → ${victimNext}` : String(victim);

  return (
    <div className="mt-2">
      <div className="flex gap-6">
        <Role name="战士" hp={bar1} max={100} damage={30} hot={showFrame && selfIs1 && snap.micro >= 4} />
        <Role name="法师" hp={bar2} max={80} damage={40} hot={showFrame && !selfIs1 && snap.micro >= 4} />
      </div>
      <p className="mt-2 font-mono text-lg text-text-primary">
        {snap.who === 'p1' && snap.micro > 0 ? 'p1.attack(p2)' : snap.who === 'p2' && snap.micro > 0 ? 'p2.attack(p1)' : '选择一次攻击，再用下一步看绑定'}
      </p>
      {showFrame && (
        <pre className="mt-1 whitespace-pre-wrap font-mono text-base text-text-primary">{`attack(self, other)
self  → ${selfIs1 ? '战士' : '法师'}  damage=${selfIs1 ? 30 : 40}${snap.micro >= 5 ? '  ← 攻击力' : ''}
other → ${selfIs1 ? '法师' : '战士'}  hp=${otherHp}${snap.micro >= 6 ? '  ← 被修改' : ''}
${snap.micro >= 2 ? '内部调用 self.is_alive()' : ''}`}</pre>
      )}
      <div className="mt-2 flex flex-wrap gap-2">
        <Ctrl onClick={() => start('p1')}>{snap.hp1 > 0 ? 'p1.attack(p2)' : '战士不能攻击'}</Ctrl>
        <Ctrl onClick={() => start('p2')}>{snap.hp2 > 0 ? 'p2.attack(p1)' : '法师不能攻击'}</Ctrl>
        <Ctrl onClick={() => setCursor((value) => Math.max(0, value - 1))}>上一步</Ctrl>
        <Ctrl onClick={forward}>下一步</Ctrl>
        <Ctrl
          onClick={() => {
            setLog([{ hp1: 100, hp2: 80, who: null, micro: 0 }]);
            setCursor(0);
          }}
        >
          重新开始
        </Ctrl>
      </div>
    </div>
  );
}

function Role({ name, hp, max, damage, hot }: { name: string; hp: number; max: number; damage: number; hot: boolean }) {
  return (
    <div className={hot ? 'rounded-xl border-2 border-[#9A3412] px-2 py-1' : 'px-2 py-1'}>
      <p className="text-lg font-semibold text-text-primary">{name}</p>
      <div className="h-3 w-40 overflow-hidden rounded-full bg-[#E7EEEA]">
        <div className="h-full bg-[#0A5C4F]" style={{ width: `${Math.max(0, (hp / max) * 100)}%` }} />
      </div>
      <p className="font-mono text-base text-text-primary">
        hp={hp}　damage={damage}
      </p>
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
