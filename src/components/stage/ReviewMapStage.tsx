import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { buildLesson } from '../../data/offerings/buildLesson';
import { offering2026S } from '../../data/offerings/2026S';
import { useStageAdvance } from '../../hooks/useStageAdvance';
import {
  OBJECT_DEMOS,
  OBJECT_SPOKES,
  PANORAMA,
  PATTERNS,
  TYPES,
  findNode,
  linksOf,
} from '../../data/parts/review-map/map';
import type { ReviewMapContent } from '../../types/scene';

const idle = 'border-classroom-border bg-white text-text-primary';
const TONE: Record<string, { ink: string; wash: string }> = {
  data: { ink: '#0A5C4F', wash: '#E5F2EE' },
  compute: { ink: '#1B4F72', wash: '#E7F0F7' },
  build: { ink: '#9A3412', wash: '#FDEFE6' },
};

function hrefFor(lessonId?: string, sceneId?: string): string | undefined {
  if (!lessonId) return undefined;
  const spec = offering2026S.lectures.find((item) => item.id === lessonId);
  if (!spec) return `/lesson/${lessonId}`;
  const lesson = buildLesson(spec);
  const index = sceneId ? lesson.scenes.findIndex((scene) => scene.id === sceneId) : 0;
  if (index < 0) return `/lesson/${lessonId}`;
  return `/lesson/${lessonId}?scene=${index}`;
}

function BackLink({ lessonId, sceneId }: { lessonId?: string; sceneId?: string }) {
  const href = hrefFor(lessonId, sceneId);
  if (!href) return null;
  return (
    <Link to={href} className="shrink-0 rounded-full border border-accent px-3 py-1 text-base font-semibold text-accent">
      回到这一讲
    </Link>
  );
}

function Detail({
  title,
  note,
  code,
  lessonId,
  sceneId,
  extra,
}: {
  title: string;
  note: string;
  code?: string;
  lessonId?: string;
  sceneId?: string;
  extra?: ReactNode;
}) {
  return (
    <div className="shrink-0 border-t border-classroom-border bg-white px-5 py-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xl font-semibold text-text-primary">{title}</p>
          <p className="mt-1 max-w-5xl text-lg leading-snug text-text-primary">{note}</p>
          {code && <pre className="mt-1 whitespace-pre-wrap font-mono text-base text-text-primary">{code}</pre>}
          {extra}
        </div>
        <BackLink lessonId={lessonId} sceneId={sceneId} />
      </div>
    </div>
  );
}

function Bar({ onPrev, onNext, onReset, label }: { onPrev: () => void; onNext: () => void; onReset: () => void; label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 px-5 pb-2">
      <button type="button" className={`rounded-full border px-3 py-1 text-base ${idle}`} onClick={onPrev}>上一步</button>
      <button type="button" className={`rounded-full border px-3 py-1 text-base ${idle}`} onClick={onNext}>下一步</button>
      <button type="button" className={`rounded-full border px-3 py-1 text-base ${idle}`} onClick={onReset}>恢复全景</button>
      <span className="text-base text-text-secondary">{label}</span>
    </div>
  );
}

function Panorama({ sceneId }: { sceneId: string }) {
  const { phase, advance, retreat, reset, go } = useStageAdvance(sceneId, 2);
  const [focus, setFocus] = useState<string | null>(null);
  const [selected, setSelected] = useState('root');
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const branches = PANORAMA.children ?? [];
  const node = findNode(selected) ?? PANORAMA;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      const index = Number(event.key) - 1;
      if (index >= 0 && index < branches.length) {
        const id = branches[index]!.id;
        setFocus(id);
        setSelected(id);
        setOpen((value) => ({ ...value, [id]: true }));
        if (phase < 1) go(1);
      }
      if (event.key === '0') {
        reset();
        setFocus(null);
        setSelected('root');
        setOpen({});
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [branches, go, phase, reset]);

  const showKids = phase >= 1;

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F7FAF8]">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 pt-2">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setSelected('root');
              setFocus(null);
            }}
            className="rounded-2xl bg-[#0A1210] px-6 py-2 text-2xl font-semibold text-white"
          >
            Python程序设计
          </button>
        </div>
        <div className="relative mx-[16%] h-8 shrink-0" aria-hidden>
          <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-[#0A1210]" />
          <span className="absolute left-0 right-0 top-4 h-0.5 bg-[#0A1210]" />
          <span className="absolute left-0 top-4 h-4 w-0.5 bg-[#0A1210]" />
          <span className="absolute left-1/2 top-4 h-4 w-0.5 -translate-x-1/2 bg-[#0A1210]" />
          <span className="absolute right-0 top-4 h-4 w-0.5 bg-[#0A1210]" />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-3">
            {branches.map((branch) => {
              const tone = TONE[branch.id] ?? TONE.data!;
              const faded = focus !== null && focus !== branch.id;
              const kids = showKids && open[branch.id] !== false ? branch.children ?? [] : [];
              const contains = (node: { id: string; children?: { id: string; children?: unknown[] }[] }, id: string): boolean =>
                node.id === id || (node.children ?? []).some((child) => contains(child as { id: string; children?: { id: string }[] }, id));
              const opened = (branch.children ?? []).find((child) => contains(child, selected));
              const group = (opened?.children ?? []).find((child) => child.id === selected || child.children?.some((leaf) => leaf.id === selected));
              return (
                <section key={branch.id} className={`flex min-h-0 flex-col ${faded ? 'opacity-30' : ''}`}>
                  <button
                    type="button"
                    data-node={branch.id}
                    data-parent="root"
                    data-ink={tone.ink}
                    onClick={() => {
                      setFocus(branch.id);
                      setSelected(branch.id);
                      setOpen((value) => ({ ...value, [branch.id]: !(showKids && value[branch.id] !== false) }));
                      if (phase < 1) go(1);
                    }}
                    className="rounded-xl px-3 py-1.5 text-left text-xl font-semibold"
                    style={selected === branch.id ? { background: tone.ink, color: '#fff' } : { background: '#fff', color: tone.ink, boxShadow: `inset 0 0 0 2px ${tone.ink}` }}
                  >
                    {branch.title}
                  </button>
                  <div className="mt-2 flex min-h-0 flex-col gap-1.5 border-l-2 pl-3" style={{ borderColor: tone.ink }}>
                    {kids.map((child) => (
                      <button
                        key={child.id}
                        type="button"
                        onClick={() => setSelected(child.id)}
                        className="relative w-full rounded-lg px-3 py-1 text-left text-lg font-semibold before:absolute before:-left-3 before:top-1/2 before:h-0.5 before:w-3 before:bg-current before:content-['']"
                        style={{
                          background: selected === child.id || group?.id === child.id ? tone.ink : '#fff',
                          color: selected === child.id || group?.id === child.id ? '#fff' : '#0A1210',
                        }}
                      >
                        {child.title}
                      </button>
                    ))}
                  </div>
                  {phase >= 2 && opened?.children && opened.children.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {opened.children.map((leaf) => (
                        <button
                          key={leaf.id}
                          type="button"
                          onClick={() => setSelected(leaf.id)}
                          className="rounded-full px-2 py-0.5 text-base font-semibold"
                          style={{
                            background: group?.id === leaf.id || selected === leaf.id ? tone.ink : '#fff',
                            color: group?.id === leaf.id || selected === leaf.id ? '#fff' : tone.ink,
                            boxShadow: `inset 0 0 0 1.5px ${tone.ink}`,
                          }}
                        >
                          {leaf.title}
                        </button>
                      ))}
                    </div>
                  )}
                  {phase >= 2 && group?.children && group.children.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1.5 pl-2">
                      {group.children.map((leaf) => (
                        <button
                          key={leaf.id}
                          type="button"
                          onClick={() => setSelected(leaf.id)}
                          className="rounded-full bg-white px-2 py-0.5 text-sm font-semibold"
                          style={{
                            color: selected === leaf.id ? '#fff' : tone.ink,
                            background: selected === leaf.id ? tone.ink : '#fff',
                            boxShadow: `inset 0 0 0 1.5px ${tone.ink}`,
                          }}
                        >
                          {leaf.title}
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
      </div>
      <Detail
        title={node.title}
        note={node.note}
        code={node.code}
        lessonId={node.lessonId}
        sceneId={node.sceneId}
        extra={
          <div className="mt-1 flex flex-wrap gap-2">
            {linksOf(selected).map((link) => (
              <button key={link.other} type="button" className="rounded-full bg-[#F6D7A8] px-3 py-1 text-left text-base font-semibold text-text-primary" onClick={() => setSelected(link.other)}>
                {findNode(link.other)?.title}：{link.label}
              </button>
            ))}
          </div>
        }
      />
      <Bar
        label={phase === 0 ? '三条脉络。按 1 / 2 / 3 聚焦，0 恢复。' : phase === 1 ? '再点分支标题可以收起' : '点一个主题，看末级'}
        onPrev={retreat}
        onNext={() => {
          if (phase === 0) {
            setOpen({ data: true, compute: true, build: true });
          }
          advance();
        }}
        onReset={() => {
          reset();
          setFocus(null);
          setSelected('root');
          setOpen({});
        }}
      />
    </div>
  );
}

const BUILTIN = ['int', 'float', 'bool', 'str', 'list', 'tuple', 'dict', 'set'];

const TYPE_VIEWS: { id: string; title: string; groups: { title: string; ids: string[] }[]; note: string }[] = [
  {
    id: 'org',
    title: '数据组织',
    note: '同一个类型，换个角度看，仍是它自己。',
    groups: [
      { title: '数值与逻辑', ids: ['int', 'float', 'bool'] },
      { title: '序列', ids: ['str', 'list', 'tuple'] },
      { title: '映射', ids: ['dict'] },
      { title: '集合', ids: ['set'] },
    ],
  },
  {
    id: 'mut',
    title: '可变性',
    note: '元组不可变，不表示它引用的对象都不可变。',
    groups: [
      { title: '不可变', ids: ['int', 'float', 'bool', 'str', 'tuple'] },
      { title: '可变', ids: ['list', 'dict', 'set'] },
    ],
  },
  {
    id: 'access',
    title: '访问方式',
    note: '字典保持插入顺序，但不是序列。集合和别的容器都能做成员检测。',
    groups: [
      { title: '位置索引与切片', ids: ['str', 'list', 'tuple'] },
      { title: '键访问', ids: ['dict'] },
      { title: '无位置索引，支持成员检测', ids: ['set'] },
      { title: '数值与逻辑操作', ids: ['int', 'float', 'bool'] },
    ],
  },
  { id: 'table', title: '横向对照', note: '对照的是特征，不是把 class 和这些内置类型排成同一层。', groups: [] },
];

function TypeMap({ sceneId }: { sceneId: string }) {
  const { phase, advance, retreat, reset, go } = useStageAdvance(sceneId, TYPE_VIEWS.length - 1);
  const view = TYPE_VIEWS[phase] ?? TYPE_VIEWS[0]!;
  const [selected, setSelected] = useState('dict');
  const cards = TYPES.filter((item) => BUILTIN.includes(item.id));
  const card = cards.find((item) => item.id === selected) ?? cards[0]!;
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F7FAF8]">
      <div className="flex flex-wrap gap-2 px-5 pt-3">
        {TYPE_VIEWS.map((item, index) => (
          <button key={item.id} type="button" className={`rounded-full border-2 px-3 py-1 text-lg font-semibold ${phase === index ? 'border-accent bg-accent text-white' : idle}`} onClick={() => go(index)}>
            {item.title}
          </button>
        ))}
      </div>
      <p className="px-5 pt-2 text-lg text-text-primary">{view.note}</p>
      {view.id === 'table' ? (
        <div className="min-h-0 flex-1 overflow-auto px-5 py-3">
          <table className="w-full border-collapse text-left text-lg text-text-primary">
            <thead>
              <tr>
                {['特征', 'str', 'list', 'tuple', 'dict', 'set'].map((head) => (
                  <th key={head} className="border-b border-classroom-border px-2 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['可变', '否', '是', '否', '是', '是'],
                ['保持顺序', '是', '是', '是', '插入顺序', '无顺序保证'],
                ['位置索引', '是', '是', '是', '否', '否'],
                ['切片', '是', '是', '是', '否', '否'],
                ['重复元素', '可以', '可以', '可以', '键不重复', '不重复'],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${row[0]}-${cellIndex}`} className="border-b border-classroom-border px-2 py-2">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid min-h-0 flex-1 grid-cols-4 gap-3 overflow-auto px-5 py-3">
          {view.groups.map((group) => (
            <section key={group.title} className="rounded-2xl bg-white p-3 shadow-card">
              <p className="mb-2 text-lg font-semibold text-accent">{group.title}</p>
              <div className="flex flex-col gap-2">
                {group.ids.map((id) => {
                  const item = cards.find((cardItem) => cardItem.id === id);
                  if (!item) return null;
                  const hot = item.id === card.id;
                  return (
                    <button key={item.id} type="button" onClick={() => setSelected(item.id)} className={`rounded-xl px-3 py-2 text-left text-xl font-semibold ${hot ? 'bg-accent text-white' : 'bg-[#F4F7F5] text-text-primary'}`}>
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
      <Detail
        title={card.name}
        note={card.note}
        code={card.code}
        lessonId={card.lessonId}
        sceneId={card.sceneId}
        extra={<p className="mt-1 text-lg text-text-primary">{card.use} class 用来定义新类型，不和这些内置类型排在同一张清单里。</p>}
      />
      <Bar label={view.title} onPrev={retreat} onNext={advance} onReset={reset} />
    </div>
  );
}

function FlowBox({ x, y, w, h, text, hot = false }: { x: number; y: number; w: number; h: number; text: string; hot?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={hot ? '#D6E6F2' : '#fff'} stroke="#1B4F72" strokeWidth="2" />
      <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill="#0A1210">{text}</text>
    </g>
  );
}

function ControlMap({ sceneId }: { sceneId: string }) {
  const { phase, advance, retreat, reset, go } = useStageAdvance(sceneId, PATTERNS.length - 1);
  const [loop, setLoop] = useState<'for' | 'while'>('for');
  const pattern = PATTERNS[phase] ?? PATTERNS[0]!;
  const kind = pattern.syntax.includes('while') ? 'while' : pattern.syntax.includes('for') || pattern.id === 'count' || pattern.id === 'sum' || pattern.id === 'best' || pattern.id === 'search' || pattern.id === 'filter' || pattern.id === 'nest' || pattern.id === 'else' || pattern.id === 'each' ? 'for' : 'branch';
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F7FAF8]">
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] gap-4 px-5 py-3">
        <div className="flex min-h-0 flex-col rounded-3xl bg-white p-3 shadow-card">
          <div className="mb-2 flex gap-2">
            <button type="button" className="rounded-full border px-3 py-1 text-base" onClick={() => setLoop('for')}>for</button>
            <button type="button" className="rounded-full border px-3 py-1 text-base" onClick={() => setLoop('while')}>while</button>
          </div>
          <svg viewBox="0 0 640 360" className="min-h-0 w-full flex-1">
            {kind === 'branch' ? (
              <>
                <FlowBox x={230} y={16} w={180} h={52} text="条件" hot />
                <FlowBox x={40} y={140} w={180} h={52} text="分支 A" />
                <FlowBox x={420} y={140} w={180} h={52} text="分支 B" />
                <FlowBox x={230} y={270} w={180} h={52} text="继续" />
                <path d="M320 68 V100 H130 V140" fill="none" stroke="#1B4F72" strokeWidth="2" />
                <path d="M320 68 V100 H510 V140" fill="none" stroke="#1B4F72" strokeWidth="2" />
                <path d="M130 192 V230 H320 V270" fill="none" stroke="#1B4F72" strokeWidth="2" />
                <path d="M510 192 V230 H320" fill="none" stroke="#1B4F72" strokeWidth="2" />
                <text x="150" y="96" fontSize="16" fill="#1B4F72">True</text>
                <text x="430" y="96" fontSize="16" fill="#1B4F72">False</text>
              </>
            ) : loop === 'while' ? (
              <>
                <FlowBox x={220} y={20} w={200} h={52} text="条件" hot />
                <FlowBox x={220} y={130} w={200} h={52} text="循环体" />
                <FlowBox x={220} y={270} w={200} h={52} text="条件为假后继续" />
                <path d="M320 72 V130" fill="none" stroke="#1B4F72" strokeWidth="2" />
                <path d="M420 156 H520 V46 H420" fill="none" stroke="#9A3412" strokeWidth="2" />
                <text x="450" y="110" fontSize="16" fill="#9A3412">为真，回到条件</text>
                <path d="M320 182 V270" fill="none" stroke="#1B4F72" strokeWidth="2" />
              </>
            ) : (
              <>
                <FlowBox x={40} y={30} w={220} h={56} text="可迭代对象" hot />
                <FlowBox x={360} y={30} w={220} h={56} text="绑定循环变量" />
                <FlowBox x={360} y={150} w={220} h={56} text="执行循环体" />
                <FlowBox x={40} y={260} w={220} h={56} text="迭代结束" />
                <path d="M260 58 H360" fill="none" stroke="#1B4F72" strokeWidth="2" />
                <path d="M470 86 V150" fill="none" stroke="#1B4F72" strokeWidth="2" />
                <path d="M360 178 H180 V86 H260" fill="none" stroke="#9A3412" strokeWidth="2" />
                <text x="188" y="140" fontSize="16" fill="#9A3412">还有下一项</text>
                <path d="M150 86 V260" fill="none" stroke="#1B4F72" strokeWidth="2" />
              </>
            )}
            {kind !== 'branch' && loop === 'for' ? null : null}
          </svg>
          <p className="text-lg text-text-primary">
            {loop === 'for' ? 'for 依次从可迭代对象取值，不是先写一个普通条件再加一。' : 'while 先判断条件，为真就执行，再回到条件。'}
          </p>
        </div>
        <div className="flex min-h-0 flex-col gap-2 overflow-auto">
          {PATTERNS.map((item, index) => (
            <button key={item.id} type="button" onClick={() => { go(index); setLoop(item.id === 'state' ? 'while' : 'for'); }} className={`rounded-2xl px-3 py-2 text-left ${index === phase ? 'bg-[#1B4F72] text-white' : 'bg-white text-text-primary shadow-card'}`}>
              <span className="block text-lg font-semibold">{item.title}</span>
              <span className="font-mono text-base">{item.syntax}</span>
            </button>
          ))}
          <pre className="whitespace-pre-wrap rounded-2xl bg-white p-3 font-mono text-base text-text-primary shadow-card">{pattern.code}</pre>
          <p className="text-lg text-text-primary">{pattern.note}</p>
          <BackLink lessonId={pattern.lessonId} sceneId={pattern.sceneId} />
        </div>
      </div>
      <Bar label={`${pattern.title}　${phase + 1} / ${PATTERNS.length}`} onPrev={retreat} onNext={advance} onReset={reset} />
    </div>
  );
}

const FN_TREE: { title: string; note: string; sceneId?: string; children?: { title: string; note: string; sceneId?: string }[] }[] = [
  { title: '定义与调用', note: 'def 定义。调用时才执行。', sceneId: 'fn-def-shape', children: [{ title: 'def', note: '函数名和形参列表。', sceneId: 'fn-def-shape' }, { title: '函数调用', note: '写出名字和实参。', sceneId: 'fn-def-shape' }] },
  { title: '参数机制', note: '位置、关键字、默认、打包和解包。', sceneId: 'fn-def-param', children: [{ title: '形参与实参', note: '调用时按位置或名字绑定。', sceneId: 'fn-def-param' }, { title: '*args / **kwargs', note: '剩余位置参数收成元组，剩余关键字收成字典。', sceneId: 'fn-var-why' }] },
  { title: '返回值', note: 'return 交出对象。没有 return 得到 None。', sceneId: 'fn-def-return' },
  { title: '作用域', note: '函数里赋值产生局部名字。', sceneId: 'fn-call-local' },
  { title: '函数作为对象', note: '函数可以赋值、传入，也可以写成 lambda。', sceneId: 'fn-fnarg-object', children: [{ title: '高阶函数', note: 'map、filter、sorted 接收函数。', sceneId: 'fn-higher-bridge' }, { title: 'lambda', note: '只用一次的小函数。', sceneId: 'fn-lambda-bridge' }] },
  { title: '递归', note: '先写停止条件，再处理更小的一份。', sceneId: 'fn-recur-fact' },
  { title: '到实例方法', note: '普通参数绑定之后，实例调用会把实例交给第一个形参。', sceneId: 'sb-add' },
];

const BIND_ROWS = [
  { from: '1', to: 'a', note: '位置参数' },
  { from: '2', to: 'b', note: '位置参数，覆盖默认值 10' },
  { from: '3, 4', to: 'args = (3, 4)', note: '剩余位置参数' },
  { from: 'x=5, y=6', to: 'kwargs = {"x": 5, "y": 6}', note: '剩余关键字参数' },
];

function FunctionMap({ sceneId }: { sceneId: string }) {
  const { phase, advance, retreat, reset } = useStageAdvance(sceneId, BIND_ROWS.length);
  const [open, setOpen] = useState<string | null>('参数机制');
  const [selfOn, setSelfOn] = useState(false);
  const current = FN_TREE.find((item) => item.title === open);
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F7FAF8]">
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)] gap-4 px-5 py-3">
        <div className="overflow-auto rounded-3xl bg-white p-3 shadow-card">
          {FN_TREE.map((item) => (
            <div key={item.title} className="mb-2">
              <button type="button" className={`w-full rounded-xl px-3 py-2 text-left text-lg font-semibold ${open === item.title ? 'bg-[#9A3412] text-white' : 'bg-[#FDEFE6] text-text-primary'}`} onClick={() => setOpen(item.title)}>
                {item.title}
              </button>
              {open === item.title && item.children?.map((child) => (
                <p key={child.title} className="ml-4 mt-1 text-base text-text-primary">{child.title}：{child.note}</p>
              ))}
            </div>
          ))}
        </div>
        <div className="flex min-h-0 flex-col rounded-3xl bg-white p-4 shadow-card">
          <pre className="font-mono text-lg text-text-primary">{`def f(a, b=10, *args, **kwargs):
    print(a, b, args, kwargs)

f(1, 2, 3, 4, x=5, y=6)`}</pre>
          <div className="mt-3 grid grid-cols-[1fr_auto_1.4fr] items-center gap-x-3 gap-y-3">
            {BIND_ROWS.flatMap((row, index) => [
              <p key={`${row.to}-from`} className="rounded-xl bg-[#F4F7F5] px-3 py-2 text-center font-mono text-xl" style={{ opacity: index <= phase ? 1 : 0 }}>{row.from}</p>,
              <span key={`${row.to}-arrow`} className="text-center text-2xl text-accent" style={{ opacity: index <= phase ? 1 : 0 }}>→</span>,
              <p key={row.to} className="rounded-xl bg-[#E7F3EE] px-3 py-2 font-mono text-xl" style={{ opacity: index <= phase ? 1 : 0 }}>{row.to}<span className="mt-1 block font-sans text-base text-text-secondary">{row.note}</span></p>,
            ])}
          </div>
          {phase >= BIND_ROWS.length && (
            <button type="button" className="mt-3 text-left text-lg font-semibold text-accent" onClick={() => setSelfOn((value) => !value)}>
              普通函数 → 方法 → self
            </button>
          )}
          {selfOn && (
            <pre className="mt-2 font-mono text-lg text-text-primary">{`p1.feed(10)
self  ← p1 绑定的实例
amount ← 10`}</pre>
          )}
          {current && <p className="mt-2 text-lg text-text-primary">{current.note}</p>}
          <BackLink lessonId="lesson08" sceneId={current?.sceneId ?? 'fn-def-param'} />
        </div>
      </div>
      <Bar label="下一步展开下一条参数绑定" onPrev={retreat} onNext={advance} onReset={() => { reset(); setSelfOn(false); }} />
    </div>
  );
}

const ASSOCIATIONS = [
  { id: 'names', title: '变量绑定 ↔ 函数参数 ↔ self', nodes: ['name', 'call', 'method'] },
  { id: 'mut', title: '列表修改 ↔ 可变对象 ↔ 实例属性修改', nodes: ['change', 'box', 'method'] },
  { id: 'id', title: '容器引用 ↔ 对象身份 ↔ 函数传参', nodes: ['box', 'assign', 'call'] },
  { id: 'for', title: '循环遍历 → 方法调用 → 多态', nodes: ['box', 'call', 'method'] },
  { id: 'type', title: '内置类型 ↔ 自定义类型 ↔ 类', nodes: ['kind', 'id'] },
  { id: 'local', title: '局部参数 ↔ 方法调用 ↔ 实例属性', nodes: ['call', 'method'] },
  { id: 'reuse', title: '代码重复 → 函数复用 → 继承复用', nodes: ['call', 'method', 'kind'] },
  { id: 'petgame', title: '列表 → 容器中的对象引用 → PetGame', nodes: ['box', 'assign', 'kind'] },
];

const DEMO_FIG: Record<string, string[]> = {
  alias: ['a ──→ 列表 [1, 2]', 'b ──→ 同一个列表'],
  nest: ['a ──→ 列表 [1, 2]', 'b[0] ──→ 同一个列表', 'b[1] ──→ 同一个列表'],
  arg: ['a ──→ 列表', '调用时 x ──→ 同一个列表', 'x.append(3) 改的是这个列表'],
  self: ['p1 ──┐', '     ├─→ 橘子', 'p2 ──┘', 'p2.feed() 的 self 指向它'],
};

function ObjectMap({ sceneId }: { sceneId: string }) {
  const { phase, advance, retreat, reset, go } = useStageAdvance(sceneId, OBJECT_DEMOS.length - 1);
  const [linkId, setLinkId] = useState<string | null>(null);
  const demo = OBJECT_DEMOS[phase] ?? OBJECT_DEMOS[0]!;
  const spokes = OBJECT_SPOKES.filter((item) => item.id !== 'id');
  const hot = new Set(linkId ? ASSOCIATIONS.find((item) => item.id === linkId)?.nodes ?? [] : demo.nodes);
  const spoke = OBJECT_SPOKES.find((item) => hot.has(item.id));
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F7FAF8]">
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] gap-3 px-4 py-2">
        <div className="relative min-h-0">
          <svg viewBox="0 0 640 520" className="h-full w-full">
            {spokes.map((item, index) => {
              const angle = (-Math.PI / 2) + (index / spokes.length) * Math.PI * 2;
              const x = 320 + Math.cos(angle) * 210;
              const y = 250 + Math.sin(angle) * 180;
              const on = hot.has(item.id);
              return (
                <g key={item.id}>
                  <line x1="320" y1="250" x2={x} y2={y} stroke={on ? '#9A3412' : '#8AA399'} strokeWidth={on ? 3 : 1.5} />
                  <rect x={x - 78} y={y - 28} width="156" height="56" rx="14" fill={on ? '#FDEFE6' : '#fff'} stroke={on ? '#9A3412' : '#1F2E28'} strokeWidth="2" />
                  <text x={x} y={y + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill="#0A1210">{item.title}</text>
                </g>
              );
            })}
            <circle cx="320" cy="250" r="72" fill="#0A1210" />
            <text x="320" y="244" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff">Python对象</text>
            <text x="320" y="270" textAnchor="middle" fontSize="14" fill="#D7E6DF">身份 · 类型 · 值</text>
          </svg>
        </div>
        <div className="flex min-h-0 flex-col gap-2 overflow-auto">
          <div className="flex flex-wrap gap-2">
            {OBJECT_DEMOS.map((item, index) => (
              <button key={item.id} type="button" className={`rounded-full px-3 py-1 text-base font-semibold ${item.id === demo.id && !linkId ? 'bg-accent text-white' : 'bg-white text-text-primary shadow-card'}`} onClick={() => { setLinkId(null); go(index); }}>
                {item.title}
              </button>
            ))}
          </div>
          <pre className="whitespace-pre-wrap rounded-2xl bg-white p-3 font-mono text-lg text-text-primary shadow-card">{demo.code}</pre>
          {(DEMO_FIG[demo.id] ?? []).map((line) => (
            <p key={line} className="font-mono text-lg text-text-primary">{line}</p>
          ))}
          <p className="text-lg text-text-primary">{demo.note}</p>
          <p className="text-base font-semibold text-text-secondary">选择一条跨章节关联。一次只亮一条。</p>
          {ASSOCIATIONS.map((item) => (
            <button key={item.id} type="button" className={`rounded-xl px-3 py-2 text-left text-base font-semibold ${linkId === item.id ? 'bg-[#9A3412] text-white' : 'bg-white text-text-primary shadow-card'}`} onClick={() => setLinkId(item.id)}>
              {item.title}
            </button>
          ))}
          {spoke && <p className="text-lg text-text-primary">{spoke.note}</p>}
          <BackLink lessonId={spoke?.lessonId} sceneId={spoke?.sceneId} />
        </div>
      </div>
      <Bar label={linkId ? '正在看一条关联' : demo.title} onPrev={() => { setLinkId(null); retreat(); }} onNext={() => { setLinkId(null); advance(); }} onReset={() => { setLinkId(null); reset(); }} />
    </div>
  );
}

const PROCESS = [
  { title: '理解问题', note: '明确需求、输入、输出与约束。', nodes: ['输入与输出', '条件判断'] },
  { title: '建立数据模型', note: '数据类型、容器、自定义类型。', nodes: ['数据类型', '列表、字典与集合', '类与对象'] },
  { title: '设计求解过程', note: '运算、判断、循环、算法。', nodes: ['顺序、分支、循环', '遍历与问题求解'] },
  { title: '组织程序', note: '函数、类、模块、包、库。', nodes: ['函数', '类与对象', '模块、包与库'] },
  { title: '验证程序', note: '运行、测试、调试。', nodes: ['输入与输出'] },
  { title: '优化与改进', note: '效率、可读性、复用、重构。可以从这里回到前面任何一步。', nodes: ['函数', '封装、继承、重写、多态'] },
];

function SolveMap({ sceneId }: { sceneId: string }) {
  const { phase, advance, retreat, reset, go } = useStageAdvance(sceneId, PROCESS.length - 1);
  const [picked, setPicked] = useState(0);
  const step = PROCESS[picked] ?? PROCESS[0]!;
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F7FAF8]">
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6 px-8 py-4">
        <div className="relative">
          <ol className="space-y-3 border-l-4 border-accent pl-4">
            {PROCESS.map((item, index) => (
              <li key={item.title} className={index > phase ? 'opacity-25' : ''}>
                <button type="button" className={`text-left text-2xl font-semibold ${index === picked ? 'text-accent' : 'text-text-primary'}`} onClick={() => { setPicked(index); if (index > phase) go(index); }}>
                  {item.title}
                </button>
              </li>
            ))}
          </ol>
          {phase >= PROCESS.length - 1 && (
            <p className="mt-4 text-xl font-semibold text-highlight">优化之后可以返回前面的步骤，这不是一条只能往下走的流水线。</p>
          )}
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-card">
          <p className="text-2xl font-semibold text-text-primary">{step.title}</p>
          <p className="mt-2 text-xl text-text-primary">{step.note}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {step.nodes.map((title) => (
              <span key={title} className="rounded-full bg-[#E7F3EE] px-3 py-1 text-lg font-semibold text-text-primary">{title}</span>
            ))}
          </div>
        </div>
      </div>
      <Bar label="点任一阶段，看它用到的知识" onPrev={() => { retreat(); setPicked((value) => Math.max(0, value - 1)); }} onNext={() => { advance(); setPicked((value) => Math.min(PROCESS.length - 1, value + 1)); }} onReset={() => { reset(); setPicked(0); }} />
    </div>
  );
}

export function ReviewMapStage({ mode, sceneId }: { mode: ReviewMapContent['mode']; sceneId: string }) {
  if (mode === 'types') return <TypeMap sceneId={sceneId} />;
  if (mode === 'control') return <ControlMap sceneId={sceneId} />;
  if (mode === 'objects') return <ObjectMap sceneId={sceneId} />;
  if (mode === 'functions' || mode === 'organize') return <FunctionMap sceneId={sceneId} />;
  if (mode === 'solve') return <SolveMap sceneId={sceneId} />;
  return <Panorama sceneId={sceneId} />;
}
