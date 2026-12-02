import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeNetworkEdges,
  createNetworkNodes,
  getResponsiveNodeCount,
  stepNetworkNodes,
  syncPacketPulses,
} from './networkParticles';

test('createNetworkNodes generates deterministic nodes within viewport bounds', () => {
  const a = createNetworkNodes(1440, 720, 32, 101);
  const b = createNetworkNodes(1440, 720, 32, 101);

  assert.equal(a.length, 32);
  assert.deepEqual(a, b);
  for (const node of a) {
    assert.ok(node.x >= 0 && node.x <= 1440);
    assert.ok(node.y >= 0 && node.y <= 720);
    assert.ok(node.radius > 0);
  }
});

test('getResponsiveNodeCount scales cleanly between mobile and desktop viewports', () => {
  assert.equal(getResponsiveNodeCount(0, 0), 0);
  const mobileCount = getResponsiveNodeCount(390, 640);
  const desktopCount = getResponsiveNodeCount(1440, 760);

  assert.ok(mobileCount >= 20 && mobileCount <= 30);
  assert.ok(desktopCount >= 40 && desktopCount <= 52);
});

test('stepNetworkNodes updates coordinates and reflects off bounds', () => {
  const nodes = [
    {id: 0, x: 99, y: 50, vx: 20, vy: 0, radius: 2, tone: 'cyan' as const},
    {id: 1, x: 1, y: 10, vx: -20, vy: -30, radius: 1.5, tone: 'emerald' as const},
  ];

  stepNetworkNodes(nodes, 100, 100, 0.2);

  assert.equal(nodes[0].x, 100);
  assert.ok(nodes[0].vx < 0);
  assert.equal(nodes[1].x, 0);
  assert.ok(nodes[1].vx > 0);
});

test('computeNetworkEdges links only nearby peers with distance-based strength', () => {
  const nodes = [
    {id: 0, x: 0, y: 0, vx: 0, vy: 0, radius: 2, tone: 'cyan' as const},
    {id: 1, x: 60, y: 80, vx: 0, vy: 0, radius: 2, tone: 'emerald' as const},
    {id: 2, x: 300, y: 300, vx: 0, vy: 0, radius: 2, tone: 'slate' as const},
  ];

  const edges = computeNetworkEdges(nodes, 120);
  assert.equal(edges.length, 1);
  assert.equal(edges[0].fromIndex, 0);
  assert.equal(edges[0].toIndex, 1);
  assert.equal(edges[0].distance, 100);
  assert.ok(Math.abs(edges[0].strength - (1 - 100 / 120)) < 1e-9);
});

test('syncPacketPulses advances pulses along active edges and drops stale ones', () => {
  const edges = [
    {fromIndex: 0, toIndex: 1, distance: 40, strength: 0.7},
    {fromIndex: 1, toIndex: 2, distance: 60, strength: 0.55},
  ];

  const initial = syncPacketPulses([], edges, 0.016, 2);
  assert.equal(initial.length, 2);

  const stepped = syncPacketPulses(
    [
      {fromIndex: 0, toIndex: 1, progress: 0.2, speed: 0.5, tone: 'cyan'},
      {fromIndex: 9, toIndex: 10, progress: 0.4, speed: 0.5, tone: 'emerald'},
    ],
    edges,
    0.04,
    2,
  );

  assert.ok(stepped.some((p) => p.fromIndex === 0 && p.toIndex === 1 && p.progress > 0.2));
  assert.equal(stepped.some((p) => p.fromIndex === 9), false);
});
