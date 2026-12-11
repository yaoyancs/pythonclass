import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BRANCH_INK, edgesOf, otherEnd, type MapEdge, type MapNode } from '../../data/parts/review-map/map';
import { frameBoxes, layoutMind, subtreeIds, type MindBox } from '../../data/parts/review-map/layout';

interface View {
  x: number;
  y: number;
  scale: number;
}

function inkOf(branch: string, relation: boolean): string {
  if (BRANCH_INK[branch] && branch !== 'course') return BRANCH_INK[branch];
  return relation ? '#9A3412' : '#10211C';
}

function curve(from: MindBox, to: MindBox): string {
  const x1 = from.x + from.w;
  const y1 = from.y + from.h / 2;
  const x2 = to.x;
  const y2 = to.y + to.h / 2;
  const bend = Math.max(36, (x2 - x1) * 0.45);
  return `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`;
}

function mid(from: MindBox, to: MindBox): { x: number; y: number } {
  return { x: (from.x + from.w + to.x) / 2, y: (from.y + from.h / 2 + to.y + to.h / 2) / 2 };
}

export function MindCanvas({
  root,
  open,
  selected,
  onSelect,
  frameMode,
  frameKey,
  zoomKey = '',
  zoomDir = 1,
  relation = false,
}: {
  root: MapNode;
  open: Set<string>;
  selected: string;
  onSelect: (id: string) => void;
  frameMode: 'read' | 'all' | 'focus';
  frameKey: string;
  zoomKey?: string;
  zoomDir?: 1 | -1;
  relation?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [view, setView] = useState<View>({ x: 36, y: 28, scale: 1 });
  const drag = useRef<{ x: number; y: number; vx: number; vy: number; moved: boolean } | null>(null);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const appliedZoom = useRef('');

  const laid = useMemo(() => layoutMind(root, (id) => open.has(id)), [root, open]);
  const laidRef = useRef(laid);
  laidRef.current = laid;
  const byId = useMemo(() => new Map(laid.boxes.map((box) => [box.id, box])), [laid.boxes]);

  const active = useMemo(() => {
    const ids = new Set<string>();
    let cursor: string | null = selected;
    while (cursor) {
      ids.add(cursor);
      cursor = byId.get(cursor)?.parentId ?? null;
    }
    const addChildren = (id: string) => {
      for (const box of laid.boxes) {
        if (box.parentId !== id || ids.has(box.id)) continue;
        ids.add(box.id);
        addChildren(box.id);
      }
    };
    addChildren(selected);
    const extra: MapEdge[] = [];
    if (!relation) {
      for (const edge of edgesOf(selected)) {
        const other = otherEnd(edge, selected);
        if (byId.has(other)) {
          ids.add(other);
          extra.push(edge);
        }
      }
    }
    return { ids, extra };
  }, [selected, byId, relation]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!size.w) return;
    let boxes = laidRef.current.boxes;
    if (frameMode === 'focus') {
      const ids = subtreeIds(root, selectedRef.current);
      const parentId = laidRef.current.boxes.find((box) => box.id === selectedRef.current)?.parentId;
      const focused = boxes.filter((box) => ids?.has(box.id) || box.id === parentId);
      if (focused.length) boxes = focused;
    }
    setView(frameBoxes(boxes, size.w, size.h, frameMode === 'all' ? 'all' : 'read'));
  }, [frameKey, size.w, size.h, frameMode, root]);

  useLayoutEffect(() => {
    if (!zoomKey || appliedZoom.current === zoomKey) return;
    appliedZoom.current = zoomKey;
    const hostEl = host.current;
    if (!hostEl) return;
    const mx = hostEl.clientWidth / 2;
    const my = hostEl.clientHeight / 2;
    const factor = zoomDir > 0 ? 1.12 : 0.88;
    setView((current) => {
      const scale = Math.min(2.2, Math.max(0.4, current.scale * factor));
      const k = scale / current.scale;
      return { scale, x: mx - (mx - current.x) * k, y: my - (my - current.y) * k };
    });
  }, [zoomKey, zoomDir]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const mx = event.clientX - rect.left;
      const my = event.clientY - rect.top;
      const factor = event.deltaY < 0 ? 1.08 : 0.92;
      setView((current) => {
        const scale = Math.min(2.2, Math.max(0.4, current.scale * factor));
        const k = scale / current.scale;
        return { scale, x: mx - (mx - current.x) * k, y: my - (my - current.y) * k };
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const dim = active.ids.size > 1;

  return (
    <div
      ref={host}
      className="h-full min-h-0 w-full cursor-grab touch-none bg-[#F4F7F5] active:cursor-grabbing"
      onPointerDown={(event) => {
        if ((event.target as Element).closest('[data-node]')) return;
        drag.current = { x: event.clientX, y: event.clientY, vx: view.x, vy: view.y, moved: false };
        (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const current = drag.current;
        if (!current) return;
        const dx = event.clientX - current.x;
        const dy = event.clientY - current.y;
        if (Math.hypot(dx, dy) > 3) current.moved = true;
        setView((value) => ({ ...value, x: current.vx + dx, y: current.vy + dy }));
      }}
      onPointerUp={() => {
        drag.current = null;
      }}
    >
      <svg className="h-full w-full">
        <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`}>
          {laid.links.map((link) => {
            const from = byId.get(link.from);
            const to = byId.get(link.to);
            if (!from || !to) return null;
            const hot = active.ids.has(from.id) && active.ids.has(to.id);
            const color = inkOf(to.branch, relation);
            return (
              <path
                key={`${link.from}-${link.to}`}
                d={curve(from, to)}
                fill="none"
                stroke={color}
                strokeWidth={hot ? 3.5 : 2}
                opacity={dim && !hot ? 0.18 : 0.9}
              />
            );
          })}
          {laid.links.map((link) => {
            if (!link.via) return null;
            const to = byId.get(link.to);
            if (!to) return null;
            return (
              <text
                key={`${link.to}-via`}
                x={to.x + to.w / 2}
                y={to.y - 8}
                textAnchor="middle"
                fontSize="16"
                fontWeight="700"
                fill="#9A3412"
                stroke="#F4F7F5"
                strokeWidth="5"
                paintOrder="stroke"
              >
                {link.via}
              </text>
            );
          })}
          {active.extra.map((edge) => {
            const from = byId.get(edge.from);
            const to = byId.get(edge.to);
            if (!from || !to) return null;
            const point = mid(from, to);
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path d={curve(from, to)} fill="none" stroke="#B45309" strokeWidth="2.5" strokeDasharray="7 6" />
                <text
                  x={point.x}
                  y={point.y - 12}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#9A3412"
                  stroke="#F4F7F5"
                  strokeWidth="6"
                  paintOrder="stroke"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}
          {laid.boxes.map((box) => {
            const color = inkOf(box.branch, relation);
            const on = box.id === selected;
            const faded = dim && !active.ids.has(box.id);
            const rootNode = box.depth === 0;
            return (
              <g
                key={box.id}
                data-node={box.id}
                opacity={faded ? 0.28 : 1}
                transform={`translate(${box.x} ${box.y})`}
                onClick={(event) => {
                  event.stopPropagation();
                  onSelect(box.id);
                }}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  width={box.w}
                  height={box.h}
                  rx={box.h / 2}
                  fill={rootNode || on ? color : '#fff'}
                  stroke={color}
                  strokeWidth={on ? 4 : 2.5}
                />
                <text
                  x={box.w / 2}
                  y={box.h / 2 + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={rootNode ? 30 : 24}
                  fontWeight="700"
                  fill={rootNode || on ? '#fff' : '#10211C'}
                >
                  {box.title}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
