import {useEffect, useRef} from 'react';
import {useReducedMotion} from 'motion/react';
import {
  computeNetworkEdges,
  createNetworkNodes,
  getResponsiveNodeCount,
  stepNetworkNodes,
  syncPacketPulses,
  type NetworkNode,
  type PacketPulse,
} from '../utils/networkParticles';

const NODE_COLORS = {
  cyan: 'rgba(192, 38, 211, 0.38)',
  emerald: 'rgba(244, 63, 94, 0.36)',
  slate: 'rgba(19, 21, 23, 0.16)',
} as const;

export function NetworkParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{x: number; y: number; active: boolean}>({
    x: 0,
    y: 0,
    active: false,
  });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const hostSection = canvas.closest('section');
    let width = 0;
    let height = 0;
    let nodes: NetworkNode[] = [];
    let pulses: PacketPulse[] = [];
    let animationFrameId = 0;
    let lastTimestamp = 0;
    let isVisible = true;

    const setupScene = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nodeCount = getResponsiveNodeCount(width, height);
      nodes = createNetworkNodes(width, height, nodeCount, 4207);
      pulses = [];
    };

    const drawFrame = (deltaSeconds: number) => {
      if (!shouldReduceMotion) {
        stepNetworkNodes(nodes, width, height, deltaSeconds);
      }

      const maxEdgeDistance = width < 640 ? 120 : 150;
      const edges = computeNetworkEdges(nodes, maxEdgeDistance);
      if (!shouldReduceMotion) {
        pulses = syncPacketPulses(pulses, edges, deltaSeconds, width < 640 ? 4 : 8);
      }

      canvas.dataset.nodes = String(nodes.length);
      canvas.dataset.edges = String(edges.length);

      context.clearRect(0, 0, width, height);

      const pointer = pointerRef.current;
      const pointerRadiusSq = 180 * 180;

      // Subtle light-canvas topology links
      context.lineWidth = 1;
      for (const edge of edges) {
        const a = nodes[edge.fromIndex];
        const b = nodes[edge.toIndex];
        let alpha = edge.strength * 0.14;

        if (pointer.active) {
          const midX = (a.x + b.x) * 0.5;
          const midY = (a.y + b.y) * 0.5;
          const dx = midX - pointer.x;
          const dy = midY - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerRadiusSq) {
            const boost = 1 - Math.sqrt(distSq) / 180;
            alpha += boost * 0.16;
          }
        }

        const isWarmLink = a.tone === 'emerald' && b.tone === 'emerald';
        context.strokeStyle = isWarmLink
          ? `rgba(244, 63, 94, ${alpha.toFixed(3)})`
          : `rgba(19, 21, 23, ${alpha.toFixed(3)})`;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }

      // Subtle packet pulses traversing peer links
      for (const pulse of pulses) {
        const a = nodes[pulse.fromIndex];
        const b = nodes[pulse.toIndex];
        if (!a || !b) continue;
        const px = a.x + (b.x - a.x) * pulse.progress;
        const py = a.y + (b.y - a.y) * pulse.progress;

        context.fillStyle =
          pulse.tone === 'emerald'
            ? 'rgba(245, 158, 11, 0.72)'
            : 'rgba(192, 38, 211, 0.68)';
        context.beginPath();
        context.arc(px, py, 1.75, 0, Math.PI * 2);
        context.fill();
      }

      // Draw topology nodes
      for (const node of nodes) {
        let radius = node.radius;
        if (pointer.active) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          if (dx * dx + dy * dy < pointerRadiusSq) {
            radius += 0.55;
          }
        }

        context.fillStyle = NODE_COLORS[node.tone];
        context.beginPath();
        context.arc(node.x, node.y, radius, 0, Math.PI * 2);
        context.fill();

        if (node.tone !== 'slate') {
          context.strokeStyle =
            node.tone === 'cyan'
              ? 'rgba(192, 38, 211, 0.14)'
              : 'rgba(244, 63, 94, 0.14)';
          context.lineWidth = 1;
          context.beginPath();
          context.arc(node.x, node.y, radius + 3, 0, Math.PI * 2);
          context.stroke();
        }
      }
    };

    setupScene();
    drawFrame(0);

    const resizeObserver = new ResizeObserver(() => {
      setupScene();
      drawFrame(0);
    });
    resizeObserver.observe(canvas);

    const handlePointerMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        active: true,
      };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    hostSection?.addEventListener('mousemove', handlePointerMove, {passive: true});
    hostSection?.addEventListener('mouseleave', handlePointerLeave);

    const startLoop = () => {
      if (shouldReduceMotion || animationFrameId || !isVisible || document.hidden) {
        return;
      }
      lastTimestamp = 0;
      const renderLoop = (timestamp: number) => {
        if (!isVisible || document.hidden) {
          animationFrameId = 0;
          return;
        }
        if (lastTimestamp === 0) {
          lastTimestamp = timestamp;
        }
        const elapsedMs = timestamp - lastTimestamp;
        if (elapsedMs >= 30) {
          lastTimestamp = timestamp;
          drawFrame(elapsedMs / 1000);
        }
        animationFrameId = window.requestAnimationFrame(renderLoop);
      };
      animationFrameId = window.requestAnimationFrame(renderLoop);
    };

    const stopLoop = () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      {threshold: 0.02},
    );
    intersectionObserver.observe(canvas);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      hostSection?.removeEventListener('mousemove', handlePointerMove);
      hostSection?.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="hero-network-particles"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
    />
  );
}
