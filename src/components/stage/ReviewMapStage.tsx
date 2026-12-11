import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MindCanvas } from './MindMapView';
import { useSceneEngine } from '../../engine/SceneEngine';
import { useStageAdvance } from '../../hooks/useStageAdvance';
import { buildLesson } from '../../data/offerings/buildLesson';
import { offering2026S } from '../../data/offerings/2026S';
import {
  COMPARES,
  MAP_NAV,
  RELATIONS,
  SOLVE_STEPS,
  SOLVE_TASK,
  TREES,
  canonOf,
  edgesOf,
  findIn,
  idsDeeperParents,
  maxDepth,
  otherEnd,
  type MapNode,
  type TreeId,
} from '../../data/parts/review-map/map';
import type { ReviewMapContent } from '../../types/scene';

const tool = 'rounded-full border border-classroom-border bg-white px-3 py-1 text-base font-semibold text-text-primary';

function hrefFor(lessonId?: string, sceneId?: string): string | undefined {
  if (!lessonId) return undefined;
  const spec = offering2026S.lectures.find((item) => item.id === lessonId);
  if (!spec) return undefined;
  const lesson = buildLesson(spec);
  const index = sceneId ? lesson.scenes.findIndex((scene) => scene.id === sceneId) : 0;
  if (index < 0) return `/lesson/${lessonId}`;
  return `/lesson/${lessonId}?scene=${index}`;
}

function nodeOf(root: MapNode, id: string): MapNode | undefined {
  return findIn(root, id);
}

function Switcher({ current }: { current: string }) {
  const { lesson, dispatch } = useSceneEngine();
  const open = (sceneId: string) => {
    const index = lesson.scenes.findIndex((scene) => scene.id === sceneId);
    if (index >= 0) dispatch({ type: 'GOTO_SCENE', index });
  };
  const face = (review: boolean, on: boolean) => {
    if (review) return on ? 'border-[#10211C] bg-[#E4EEE8] text-[#10211C]' : 'border-classroom-border bg-transparent text-text-secondary';
    return on ? 'border-[#10211C] bg-[#10211C] text-white' : 'border-transparent bg-white text-text-primary';
  };
  const button = (review: boolean) => (item: (typeof MAP_NAV)[number]) => (
    <button
      key={item.sceneId}
      type="button"
      className={`rounded-full border px-3 py-1 text-base font-semibold ${face(review, item.sceneId === current)}`}
      onClick={() => open(item.sceneId)}
    >
      {item.label}
    </button>
  );
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
      {MAP_NAV.filter((item) => item.group === 'thread').map(button(false))}
      <div className="ml-3 flex shrink-0 items-center gap-1.5">
        {MAP_NAV.filter((item) => item.group === 'review').map(button(true))}
      </div>
    </div>
  );
}

function Tools({ onExpand, onCollapse }: { onExpand: () => void; onCollapse: () => void }) {
  return (
    <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
      <button type="button" className={tool} onClick={onExpand}>全部展开</button>
      <button type="button" className={tool} onClick={onCollapse}>全部折叠</button>
    </div>
  );
}

function Detail({
  node,
  root,
  onPick,
}: {
  node: MapNode | undefined;
  root: MapNode;
  onPick: (id: string) => void;
}) {
  const { lesson, dispatch } = useSceneEngine();
  if (!node) return null;
  const href = hrefFor(node.lessonId, node.sceneId);
  const links = edgesOf(node.id);
  return (
    <div className="shrink-0 border-t border-classroom-border bg-white px-4 py-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xl font-semibold text-text-primary">{node.title}</p>
          <p className="mt-0.5 max-w-5xl text-lg leading-snug text-text-primary">{node.note}</p>
          {node.code && <pre className="mt-1 whitespace-pre-wrap font-mono text-base text-text-primary">{node.code}</pre>}
          {links.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {links.map((edge) => {
                const otherId = otherEnd(edge, node.id);
                const target = canonOf(otherId);
                const here = Boolean(findIn(root, otherId));
                return (
                  <button
                    key={`${edge.from}-${edge.to}`}
                    type="button"
                    className="rounded-full bg-[#F6D7A8] px-3 py-1 text-left text-base font-semibold text-text-primary"
                    onClick={() => {
                      if (here) {
                        onPick(otherId);
                        return;
                      }
                      if (!target) return;
                      const index = lesson.scenes.findIndex((scene) => scene.id === target.sceneId);
                      if (index >= 0) dispatch({ type: 'GOTO_SCENE', index });
                    }}
                  >
                    {target?.node.title ?? otherId}：{edge.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
        {href && (
          <Link to={href} className="shrink-0 rounded-full border border-accent px-3 py-1 text-base font-semibold text-accent">
            回顾知识点
          </Link>
        )}
      </div>
    </div>
  );
}

function TreeMap({ treeId, sceneId }: { treeId: TreeId; sceneId: string }) {
  const root = TREES[treeId];
  const depth = maxDepth(root);
  const { phase, go, reset } = useStageAdvance(sceneId, depth);
  const [open, setOpen] = useState<Set<string>>(() => idsDeeperParents(root, 0));
  const [selected, setSelected] = useState(root.id);
  const [frameMode, setFrameMode] = useState<'read' | 'all' | 'focus'>('read');
  const [frameKey, setFrameKey] = useState('0');
  const frameIntent = useRef<'read' | 'all'>('read');

  useEffect(() => {
    setOpen(idsDeeperParents(root, phase));
    const mode = frameIntent.current;
    frameIntent.current = 'read';
    setFrameMode(mode);
    setFrameKey(`${sceneId}:${phase}:${mode}`);
  }, [phase, root, sceneId]);

  const selectedNode = nodeOf(root, selected) ?? root;

  const reveal = (id: string) => {
    setSelected(id);
    const ancestors: string[] = [];
    const path = (node: MapNode, trail: string[]): boolean => {
      if (node.id === id) {
        ancestors.push(...trail);
        return true;
      }
      return (node.children ?? []).some((child) => path(child, [...trail, node.id]));
    };
    path(root, []);
    if (!ancestors.length) return;
    setOpen((current) => {
      const next = new Set(current);
      ancestors.forEach((item) => next.add(item));
      return next;
    });
  };

  const select = (id: string) => {
    setSelected(id);
    const node = nodeOf(root, id);
    if (!node?.children?.length) return;
    const opening = !open.has(id);
    setOpen((current) => {
      const next = new Set(current);
      if (opening) next.add(id);
      else next.delete(id);
      return next;
    });
    if (opening) {
      setFrameMode('focus');
      setFrameKey(`open-${id}-${Date.now()}`);
    } else {
      setFrameMode('read');
      setFrameKey(`close-${id}-${Date.now()}`);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F4F7F5]">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-classroom-border bg-[#F7FAF8] px-3 py-2">
        <Switcher current={sceneId} />
        <Tools
          onExpand={() => {
            const every = new Set<string>();
            const walk = (node: MapNode) => {
              if (node.children?.length) every.add(node.id);
              node.children?.forEach(walk);
            };
            walk(root);
            frameIntent.current = 'all';
            const moved = go(depth);
            setOpen(every);
            if (!moved) {
              setFrameMode('all');
              setFrameKey(`all-${Date.now()}`);
            }
          }}
          onCollapse={() => {
            setOpen(new Set());
            setSelected(root.id);
            frameIntent.current = 'read';
            if (phase === 0) {
              setFrameMode('read');
              setFrameKey(`none-${Date.now()}`);
            }
            reset();
          }}
        />
      </div>
      <div className="min-h-0 flex-1">
        <MindCanvas
          root={root}
          open={open}
          selected={selected}
          onSelect={select}
          frameMode={frameMode}
          frameKey={frameKey}
        />
      </div>
      <Detail node={selectedNode} root={root} onPick={reveal} />
    </div>
  );
}

function LinksMap({ sceneId }: { sceneId: string }) {
  const { phase, go } = useStageAdvance(sceneId, RELATIONS.length - 1);
  const relation = RELATIONS[phase] ?? RELATIONS[0]!;
  const root = relation.root;
  const open = useMemo(() => {
    const ids = new Set<string>();
    if (root.children?.length) ids.add(root.id);
    return ids;
  }, [root]);
  const [selected, setSelected] = useState(root.id);
  const [frameKey, setFrameKey] = useState(relation.id);

  useEffect(() => {
    setSelected(root.id);
    setFrameKey(relation.id);
  }, [relation.id, root.id]);

  const selectedNode = nodeOf(root, selected);
  const target = selectedNode?.ref ? canonOf(selectedNode.ref) : undefined;
  const { lesson, dispatch } = useSceneEngine();

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F4F7F5]">
      <div className="flex shrink-0 flex-col gap-1.5 border-b border-classroom-border bg-[#F7FAF8] px-3 py-2">
        <div className="flex flex-wrap items-center gap-2">
          <Switcher current={sceneId} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {RELATIONS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`rounded-full px-3 py-1 text-base font-semibold ${index === phase ? 'bg-[#9A3412] text-white' : 'bg-white text-text-primary'}`}
              onClick={() => go(index)}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-0 flex-1">
        <MindCanvas
          root={root}
          open={open}
          selected={selected}
          onSelect={setSelected}
          frameMode="all"
          frameKey={frameKey}
          relation
        />
      </div>
      <div className="shrink-0 border-t border-classroom-border bg-white px-4 py-2">
        <p className="text-xl font-semibold text-text-primary">{selectedNode?.title ?? relation.title}</p>
        <p className="mt-0.5 text-lg text-text-primary">{selectedNode?.note ?? relation.note}</p>
        {target && (
          <button
            type="button"
            className="mt-1.5 rounded-full bg-[#F6D7A8] px-3 py-1 text-base font-semibold text-text-primary"
            onClick={() => {
              const index = lesson.scenes.findIndex((scene) => scene.id === target.sceneId);
              if (index >= 0) dispatch({ type: 'GOTO_SCENE', index });
            }}
          >
            在详图中看「{target.node.title}」
          </button>
        )}
      </div>
    </div>
  );
}

function CompareMap({ sceneId }: { sceneId: string }) {
  const { phase, go } = useStageAdvance(sceneId, COMPARES.length - 1);
  const board = COMPARES[phase] ?? COMPARES[0]!;
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F4F7F5]">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-classroom-border bg-[#F7FAF8] px-3 py-2">
        <Switcher current={sceneId} />
        <div className="flex shrink-0 flex-wrap gap-1.5">
          {COMPARES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`rounded-full px-3 py-1 text-base font-semibold ${index === phase ? 'bg-[#0E7490] text-white' : 'bg-white text-text-primary'}`}
              onClick={() => go(index)}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-4 py-3">
        <p className="text-2xl font-semibold text-text-primary">{board.title}</p>
        <div className="mt-3 overflow-auto rounded-3xl bg-white p-3 shadow-card">
          <table className="w-full border-collapse text-left text-lg text-text-primary">
            <thead>
              <tr>
                <th className="border-b border-classroom-border px-3 py-2" />
                {board.cols.map((col) => (
                  <th key={col} className="border-b border-classroom-border px-3 py-2 font-semibold">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {board.rows.map((row) => (
                <tr key={row.name}>
                  <th className="border-b border-classroom-border px-3 py-3 text-xl" style={{ color: row.ink }}>{row.name}</th>
                  {row.cells.map((cell, index) => (
                    <td key={`${row.name}-${index}`} className="border-b border-classroom-border px-3 py-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="shrink-0 border-t border-classroom-border bg-white px-4 py-2">
        <p className="text-lg leading-snug text-text-primary">{board.note}</p>
      </div>
    </div>
  );
}

function SolveMap({ sceneId }: { sceneId: string }) {
  const { phase } = useStageAdvance(sceneId, SOLVE_STEPS.length);
  const shown = Math.min(phase + 1, SOLVE_STEPS.length);
  const showCheck = phase >= SOLVE_STEPS.length;
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F4F7F5]">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-classroom-border bg-[#F7FAF8] px-3 py-2">
        <Switcher current={sceneId} />
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-8 py-6">
        <p className="text-3xl font-semibold text-text-primary">虚拟宠物</p>
        <p className="mt-2 max-w-5xl text-xl text-text-primary">{SOLVE_TASK}</p>
        <ol className="mt-6 max-w-5xl space-y-3">
          {SOLVE_STEPS.slice(0, shown).map((step, index) => (
            <li
              key={step.ask}
              className="flex items-start gap-4 rounded-3xl bg-white px-5 py-4 shadow-card"
              style={{ opacity: showCheck || index === shown - 1 ? 1 : 0.5 }}
            >
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl font-semibold text-white"
                style={{ background: step.ink }}
              >
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-2xl font-semibold text-text-primary">{step.ask}</p>
                <p className="mt-1 text-lg text-text-primary">{step.note}</p>
                <pre className="mt-2 whitespace-pre-wrap font-mono text-lg text-text-primary">{step.code}</pre>
              </div>
              <span
                className="shrink-0 rounded-full px-4 py-1 text-lg font-semibold text-white"
                style={{ background: step.ink }}
              >
                {step.thread}
              </span>
            </li>
          ))}
        </ol>
        {showCheck && (
          <p className="mt-6 max-w-5xl text-2xl font-semibold text-[#0F6E56]">
            自验：进食一次后 hunger 为 60。否则回到对应步骤修改。
          </p>
        )}
      </div>
    </div>
  );
}

function CloseMap() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[#10211C] px-6 text-center text-white">
      <p className="text-5xl font-semibold tracking-wide">
        课程 <span className="font-mono text-[#F6D7A8]">exit()</span>
      </p>
      <p className="mt-8 text-5xl font-semibold tracking-wide">
        创意 <span className="font-mono text-[#F6D7A8]">while True</span>
      </p>
      <p className="mt-10 text-2xl tracking-wide text-[#D7E6DF]">Keep Coding. Keep Creating.</p>
    </div>
  );
}

export function ReviewMapStage({ mode, sceneId, tree }: { mode: ReviewMapContent['mode']; sceneId: string; tree?: TreeId }) {
  if (mode === 'links') return <LinksMap sceneId={sceneId} />;
  if (mode === 'compare') return <CompareMap sceneId={sceneId} />;
  if (mode === 'evolve') return <SolveMap sceneId={sceneId} />;
  if (mode === 'close') return <CloseMap />;
  return <TreeMap treeId={tree ?? 'overview'} sceneId={sceneId} />;
}
