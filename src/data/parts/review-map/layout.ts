import { BRANCH_INK, type MapNode } from './map';

export interface MindBox {
  id: string;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  depth: number;
  parentId: string | null;
  branch: string;
  via?: string;
}

export interface MindLink {
  from: string;
  to: string;
  via?: string;
}

const GAP_X = 88;
const GAP_Y = 22;

export function measureNode(title: string, depth: number): { w: number; h: number } {
  let text = 0;
  for (const ch of title) text += ch.charCodeAt(0) <= 0xff ? 16 : 28;
  return {
    w: Math.max(depth === 0 ? 168 : 120, text + (depth === 0 ? 56 : 44)),
    h: depth === 0 ? 72 : 56,
  };
}

function shiftY(boxes: MindBox[], dy: number) {
  if (dy === 0) return;
  for (const box of boxes) box.y += dy;
}

function place(
  node: MapNode,
  depth: number,
  parentId: string | null,
  branch: string,
  isOpen: (id: string) => boolean,
): { boxes: MindBox[]; height: number } {
  const size = measureNode(node.title, depth);
  const own = node.id in BRANCH_INK && node.id !== 'course' ? node.id : (branch || 'course');
  const kids = isOpen(node.id) ? node.children ?? [] : [];
  if (kids.length === 0) {
    return {
      boxes: [{
        id: node.id,
        title: node.title,
        x: 0,
        y: 0,
        w: size.w,
        h: size.h,
        depth,
        parentId,
        branch: own,
        via: node.via,
      }],
      height: size.h,
    };
  }

  const childBoxes: MindBox[] = [];
  let cursor = 0;
  kids.forEach((child, index) => {
    const sub = place(child, depth + 1, node.id, own, isOpen);
    shiftY(sub.boxes, cursor);
    for (const box of sub.boxes) box.x += size.w + GAP_X;
    childBoxes.push(...sub.boxes);
    cursor += sub.height;
    if (index < kids.length - 1) cursor += (child.via ? 36 : GAP_Y);
  });

  const total = cursor;
  const self: MindBox = {
    id: node.id,
    title: node.title,
    x: 0,
    y: Math.max(0, (total - size.h) / 2),
    w: size.w,
    h: size.h,
    depth,
    parentId,
    branch: own,
    via: node.via,
  };
  return { boxes: [self, ...childBoxes], height: Math.max(size.h, total) };
}

export function layoutMind(root: MapNode, isOpen: (id: string) => boolean): { boxes: MindBox[]; links: MindLink[] } {
  const { boxes } = place(root, 0, null, '', isOpen);
  let minX = Infinity;
  let minY = Infinity;
  for (const box of boxes) {
    minX = Math.min(minX, box.x);
    minY = Math.min(minY, box.y);
  }
  for (const box of boxes) {
    box.x -= minX;
    box.y -= minY;
  }
  const byId = new Map(boxes.map((box) => [box.id, box]));
  const links: MindLink[] = [];
  for (const box of boxes) {
    if (!box.parentId || !byId.has(box.parentId)) continue;
    links.push({ from: box.parentId, to: box.id, via: box.via });
  }
  return { boxes, links };
}

export function frameBoxes(
  boxes: MindBox[],
  viewW: number,
  viewH: number,
  mode: 'read' | 'all' = 'read',
): { x: number; y: number; scale: number } {
  if (!boxes.length || viewW < 40 || viewH < 40) return { x: 36, y: 28, scale: 1 };
  const labelPad = boxes.some((box) => box.via) ? 28 : 0;
  const minX = Math.min(...boxes.map((box) => box.x));
  const minY = Math.min(...boxes.map((box) => box.y)) - labelPad;
  const maxX = Math.max(...boxes.map((box) => box.x + box.w));
  const maxY = Math.max(...boxes.map((box) => box.y + box.h));
  const bw = Math.max(1, maxX - minX);
  const bh = Math.max(1, maxY - minY);
  const fit = Math.min((viewW - 56) / bw, (viewH - 48) / bh);
  const scale = mode === 'all' ? Math.min(1.35, Math.max(0.34, fit)) : Math.min(1.35, Math.max(fit, 1));
  const contentW = bw * scale;
  const contentH = bh * scale;
  const root = boxes.find((box) => box.parentId === null) ?? boxes[0]!;
  const x = (contentW + 56 <= viewW ? (viewW - contentW) / 2 : 28) - minX * scale;
  const y = contentH + 48 <= viewH
    ? (viewH - contentH) / 2 - minY * scale
    : viewH * 0.46 - (root.y + root.h / 2) * scale;
  return { x, y, scale };
}

export function subtreeIds(root: MapNode, id: string): Set<string> | null {
  if (root.id === id) {
    const ids = new Set<string>();
    const walk = (node: MapNode) => {
      ids.add(node.id);
      node.children?.forEach(walk);
    };
    walk(root);
    return ids;
  }
  for (const child of root.children ?? []) {
    const found = subtreeIds(child, id);
    if (found) return found;
  }
  return null;
}
