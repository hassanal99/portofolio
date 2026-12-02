export type NodeTone = 'cyan' | 'emerald' | 'slate';

export interface NetworkNode {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tone: NodeTone;
}

export interface NetworkEdge {
  fromIndex: number;
  toIndex: number;
  distance: number;
  strength: number;
}

export interface PacketPulse {
  fromIndex: number;
  toIndex: number;
  progress: number;
  speed: number;
  tone: 'cyan' | 'emerald';
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function getResponsiveNodeCount(width: number, height: number): number {
  const area = Math.max(0, width) * Math.max(0, height);
  if (area === 0) return 0;
  // ~1 node per 22,000 px^2, clamped between 20 (mobile) and 52 (large desktop)
  return Math.max(20, Math.min(52, Math.round(area / 22000)));
}

export function createNetworkNodes(
  width: number,
  height: number,
  count = getResponsiveNodeCount(width, height),
  seed = 4207,
): NetworkNode[] {
  if (width <= 0 || height <= 0 || count <= 0) {
    return [];
  }

  const rand = createSeededRandom(seed);
  const nodes: NetworkNode[] = [];

  for (let i = 0; i < count; i += 1) {
    const angle = rand() * Math.PI * 2;
    const speed = 7 + rand() * 11; // subtle 7–18 px/s drift
    const toneRoll = rand();
    const tone: NodeTone =
      toneRoll < 0.34 ? 'cyan' : toneRoll < 0.56 ? 'emerald' : 'slate';

    nodes.push({
      id: i,
      x: rand() * width,
      y: rand() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: tone === 'slate' ? 1.2 + rand() * 0.8 : 1.6 + rand() * 1.1,
      tone,
    });
  }

  return nodes;
}

export function stepNetworkNodes(
  nodes: NetworkNode[],
  width: number,
  height: number,
  deltaSeconds: number,
): void {
  if (width <= 0 || height <= 0 || deltaSeconds <= 0) return;
  const dt = Math.min(deltaSeconds, 0.05);

  for (const node of nodes) {
    node.x += node.vx * dt;
    node.y += node.vy * dt;

    if (node.x <= 0) {
      node.x = 0;
      node.vx = Math.abs(node.vx);
    } else if (node.x >= width) {
      node.x = width;
      node.vx = -Math.abs(node.vx);
    }

    if (node.y <= 0) {
      node.y = 0;
      node.vy = Math.abs(node.vy);
    } else if (node.y >= height) {
      node.y = height;
      node.vy = -Math.abs(node.vy);
    }
  }
}

export function computeNetworkEdges(
  nodes: NetworkNode[],
  maxDistance: number,
): NetworkEdge[] {
  if (maxDistance <= 0 || nodes.length < 2) return [];
  const maxDistSq = maxDistance * maxDistance;
  const edges: NetworkEdge[] = [];

  for (let i = 0; i < nodes.length; i += 1) {
    const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j += 1) {
      const b = nodes[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distSq = dx * dx + dy * dy;

      if (distSq <= maxDistSq) {
        const distance = Math.sqrt(distSq);
        edges.push({
          fromIndex: i,
          toIndex: j,
          distance,
          strength: 1 - distance / maxDistance,
        });
      }
    }
  }

  return edges;
}

export function syncPacketPulses(
  pulses: PacketPulse[],
  edges: NetworkEdge[],
  deltaSeconds: number,
  maxPulses = 8,
): PacketPulse[] {
  const dt = Math.min(Math.max(deltaSeconds, 0), 0.05);
  const edgeKeys = new Set(edges.map((e) => `${e.fromIndex}-${e.toIndex}`));

  const active: PacketPulse[] = [];
  for (const pulse of pulses) {
    if (!edgeKeys.has(`${pulse.fromIndex}-${pulse.toIndex}`)) {
      continue;
    }
    const nextProgress = pulse.progress + pulse.speed * dt;
    if (nextProgress < 1) {
      active.push({
        ...pulse,
        progress: nextProgress,
      });
    }
  }

  if (edges.length > 0 && active.length < maxPulses) {
    const strongestEdges = edges.filter((edge) => edge.strength > 0.25);
    const pool = strongestEdges.length > 0 ? strongestEdges : edges;
    let cursor = Math.floor(active.length * 7 + edges.length);

    while (active.length < Math.min(maxPulses, pool.length)) {
      const picked = pool[cursor % pool.length];
      const alreadyActive = active.some(
        (p) => p.fromIndex === picked.fromIndex && p.toIndex === picked.toIndex,
      );
      if (!alreadyActive) {
        active.push({
          fromIndex: picked.fromIndex,
          toIndex: picked.toIndex,
          progress: ((active.length * 0.19) % 0.6),
          speed: 0.28 + (active.length % 3) * 0.08,
          tone: active.length % 2 === 0 ? 'cyan' : 'emerald',
        });
      } else {
        break;
      }
      cursor += 3;
    }
  }

  return active;
}
