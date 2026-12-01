// A small router for the driver board, for fabs that need wide traces and gaps (the autorouter of tscircuit draws 0.15 mm).
// Grid search on two layers, with no vias: a connection may change layer only at a plated pad of its own net.
import type { AnyCircuitElement } from "circuit-json";

export interface Rules {
  /** Trace width (mm). */
  width: number;
  /** Smallest gap between copper of different nets (mm). */
  clearance: number;
  /** Smallest gap between a trace and the board edge (mm). */
  edge: number;
}

interface Pad { port: string; x: number; y: number; net: string; w: number; h: number; round: boolean }
type Layer = 0 | 1;
const LAYERS = ["top", "bottom"] as const;
const STEP = 0.1;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;

/** Distance from a point to the copper of a pad (0 inside). */
function padDistance(p: Pad, x: number, y: number): number {
  if (p.round) return Math.max(0, Math.hypot(x - p.x, y - p.y) - p.w / 2);
  return Math.hypot(Math.max(0, Math.abs(x - p.x) - p.w / 2), Math.max(0, Math.abs(y - p.y) - p.h / 2));
}

function segmentDistance(x: number, y: number, a: [number, number], b: [number, number]): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const t = dx || dy ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))) : 0;
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy);
}

interface Routed { net: string; layer: Layer; points: [number, number][]; from: string; to: string }

/** Replaces every trace and via of the circuit with new traces that follow `rules`. Throws if a net cannot be routed. */
export function rerouteBoard(circuit: AnyCircuitElement[], rules: Rules): AnyCircuitElement[] {
  const json = circuit as Any[];
  const board = json.find((e) => e.type === "pcb_board");
  const holes = json.filter((e) => e.type === "pcb_hole");
  const netOfPort = new Map<string, string>();
  for (const port of json.filter((e) => e.type === "pcb_port")) {
    const source = json.find((e) => e.type === "source_port" && e.source_port_id === port.source_port_id);
    netOfPort.set(port.pcb_port_id, source.subcircuit_connectivity_map_key ?? port.pcb_port_id);
  }
  const pads: Pad[] = json.filter((e) => e.type === "pcb_plated_hole").map((h) => ({
    port: h.pcb_port_id, x: h.x, y: h.y, net: netOfPort.get(h.pcb_port_id)!,
    w: h.rect_pad_width ?? h.outer_diameter, h: h.rect_pad_height ?? h.outer_diameter, round: h.rect_pad_width === undefined,
  }));
  const nets = [...new Set(pads.map((p) => p.net))].map((net) => pads.filter((p) => p.net === net)).filter((list) => list.length > 1);

  const halfW = board.width / 2 - rules.edge - rules.width / 2;
  const halfH = board.height / 2 - rules.edge - rules.width / 2;
  const nx = Math.floor((2 * halfW) / STEP) + 1;
  const ny = Math.floor((2 * halfH) / STEP) + 1;
  const px = (i: number) => -halfW + i * STEP;
  const py = (j: number) => -halfH + j * STEP;
  // centre-line distance that keeps the gap; the extra 0.02 mm covers the rounding of the grid
  const toPad = rules.clearance + rules.width / 2 + 0.02;
  const toTrace = rules.clearance + rules.width + 0.02;

  function blockedMap(net: string, layer: Layer, done: Routed[]): Uint8Array {
    const map = new Uint8Array(nx * ny);
    const others = pads.filter((p) => p.net !== net);
    const lines = done.filter((r) => r.net !== net && r.layer === layer);
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const x = px(i);
        const y = py(j);
        const hit =
          others.some((p) => padDistance(p, x, y) < toPad) ||
          holes.some((h) => Math.hypot(x - h.x, y - h.y) < h.hole_diameter / 2 + 0.8 + rules.width / 2) ||
          lines.some((r) => r.points.some((q, k) => k > 0 && segmentDistance(x, y, r.points[k - 1]!, q) < toTrace));
        if (hit) map[j * nx + i] = 1;
      }
    }
    return map;
  }

  /** Shortest path (8 directions, a small price per turn) from a pad to any pad of `targets`, on one layer. */
  function search(from: Pad, targets: Pad[], map: Uint8Array): { points: [number, number][]; to: Pad; cost: number } | null {
    const cost = new Float64Array(nx * ny * 9).fill(Infinity);
    const prev = new Int32Array(nx * ny * 9).fill(-1);
    const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]] as const;
    const heap: [number, number][] = [];
    const push = (c: number, s: number) => {
      heap.push([c, s]);
      for (let k = heap.length - 1; k > 0; ) {
        const up = (k - 1) >> 1;
        if (heap[up]![0] <= heap[k]![0]) break;
        [heap[up], heap[k]] = [heap[k]!, heap[up]!];
        k = up;
      }
    };
    const pop = () => {
      const top = heap[0]!;
      const last = heap.pop()!;
      if (heap.length) {
        heap[0] = last;
        for (let k = 0; ; ) {
          let m = k;
          for (const c of [2 * k + 1, 2 * k + 2]) if (c < heap.length && heap[c]![0] < heap[m]![0]) m = c;
          if (m === k) break;
          [heap[m], heap[k]] = [heap[k]!, heap[m]!];
          k = m;
        }
      }
      return top;
    };
    const si = Math.round((from.x + halfW) / STEP);
    const sj = Math.round((from.y + halfH) / STEP);
    const start = (sj * nx + si) * 9 + 8;
    cost[start] = 0;
    push(0, start);
    while (heap.length) {
      const [c, s] = pop();
      if (c > cost[s]!) continue;
      const cell = Math.floor(s / 9);
      const dir = s % 9;
      const i = cell % nx;
      const j = Math.floor(cell / nx);
      const to = targets.find((t) => Math.hypot(px(i) - t.x, py(j) - t.y) < STEP);
      if (to) {
        const cells: [number, number][] = [];
        for (let k = s; k >= 0; k = prev[k]!) {
          const q = Math.floor(k / 9);
          cells.push([px(q % nx), py(Math.floor(q / nx))]);
        }
        cells.reverse();
        // keep only the corners, and end exactly on the pad centres
        const points = cells.filter((q, k) => {
          const a = cells[k - 1];
          const b = cells[k + 1];
          return !a || !b || Math.abs((q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0])) > 1e-9;
        });
        points[0] = [from.x, from.y];
        points[points.length - 1] = [to.x, to.y];
        return { points, to, cost: c };
      }
      for (let d = 0; d < 8; d++) {
        const a = i + dirs[d]![0];
        const b = j + dirs[d]![1];
        if (a < 0 || b < 0 || a >= nx || b >= ny || map[b * nx + a]) continue;
        const turn = dir === 8 || dir === d ? 0 : Math.min((d - dir + 8) % 8, (dir - d + 8) % 8) === 1 ? 0.2 : 1.5;
        const next = (b * nx + a) * 9 + d;
        const total = c + (d % 2 ? Math.SQRT2 : 1) * STEP + turn;
        if (total < cost[next]!) {
          cost[next] = total;
          prev[next] = s;
          push(total, next);
        }
      }
    }
    return null;
  }

  function routeAll(order: Pad[][]): Routed[] | Pad[] {
    const done: Routed[] = [];
    for (const list of order) {
      const net = list[0]!.net;
      const joined = [list[0]!];
      const waiting = list.slice(1);
      while (waiting.length) {
        let best: { route: Routed; pad: Pad; cost: number } | null = null;
        for (const layer of [0, 1] as Layer[]) {
          const map = blockedMap(net, layer, done);
          for (const pad of waiting) {
            const found = search(pad, joined, map);
            // the bottom layer is a little preferred: the parts sit on the top
            const price = found ? found.cost * (layer === 0 ? 1.05 : 1) : Infinity;
            if (found && (!best || price < best.cost)) best = { route: { net, layer, points: found.points, from: pad.port, to: found.to.port }, pad, cost: price };
          }
        }
        if (!best) return list;
        done.push(best.route);
        joined.push(best.pad);
        waiting.splice(waiting.indexOf(best.pad), 1);
      }
    }
    return done;
  }

  // nets that fail go to the front of the queue and everything is routed again
  let order = [...nets].sort((a, b) => b.length - a.length);
  for (let attempt = 0; attempt < 20; attempt++) {
    const result = routeAll(order);
    if (result.length && "layer" in result[0]!) {
      const routed = result as Routed[];
      const traces = routed.map((r, n) => ({
        type: "pcb_trace", pcb_trace_id: `rota_${n}`, subcircuit_id: board.subcircuit_id,
        connectsTo: [r.from, r.to],
        route: r.points.map((q, k) => ({
          route_type: "wire", x: Number(q[0].toFixed(4)), y: Number(q[1].toFixed(4)), width: rules.width, layer: LAYERS[r.layer],
          ...(k === 0 ? { start_pcb_port_id: r.from } : {}),
          ...(k === r.points.length - 1 ? { end_pcb_port_id: r.to } : {}),
        })),
      }));
      return [...json.filter((e) => e.type !== "pcb_trace" && e.type !== "pcb_via"), ...traces] as AnyCircuitElement[];
    }
    const failed = result as Pad[];
    order = [failed, ...order.filter((list) => list !== failed)];
  }
  throw new Error("não foi possível rotear a placa com estas regras");
}
