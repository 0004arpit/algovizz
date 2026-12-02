import { useEffect, useState } from "react";

const values = [2, 1, 5, 3, 4, 7, 6, 2];
const modes = ["Sum", "Min", "Max"] as const;
type Mode = typeof modes[number];
type Interval = [number, number];
interface TreeNode { id: number; lo: number; hi: number; x: number; y: number; parent?: number }

function buildNodes(lo: number, hi: number, id = 1, depth = 0): TreeNode[] {
  const node = { id, lo, hi, parent: id === 1 ? undefined : Math.floor(id / 2), x: 34 + ((lo + hi) / 2) * 63, y: 29 + depth * 49 };
  if (lo === hi) return [node];
  const mid = Math.floor((lo + hi) / 2);
  return [node, ...buildNodes(lo, mid, id * 2, depth + 1), ...buildNodes(mid + 1, hi, id * 2 + 1, depth + 1)];
}

const nodes = buildNodes(0, values.length - 1);
const nodeById = new Map(nodes.map(n => [n.id, n]));

function trace(lo: number, hi: number) {
  const visits: number[] = [];
  function walk(id: number) {
    const node = nodeById.get(id)!;
    visits.push(id);
    if (node.hi < lo || node.lo > hi || (lo <= node.lo && node.hi <= hi)) return;
    walk(id * 2);
    walk(id * 2 + 1);
  }
  walk(1);
  return visits;
}

function aggregate(mode: Mode, lo: number, hi: number) {
  const slice = values.slice(lo, hi + 1);
  if (mode === "Min") return Math.min(...slice);
  return mode === "Max" ? Math.max(...slice) : slice.reduce((a, b) => a + b, 0);
}

export default function HeroTree() {
  const [mode, setMode] = useState<Mode>("Sum");
  const [[lo, hi], setRange] = useState<Interval>([2, 5]);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const visits = trace(lo, hi);
  const end = visits.length;
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => { if (media.matches) setPlaying(false); };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setStep(step === end ? 0 : step + 1), step === end ? 2400 : 900);
    return () => window.clearTimeout(timer);
  }, [playing, step, end]);
  const choose = (range: Interval) => { setRange(range); setStep(0); };
  const visited = visits.slice(0, step + 1);
  const current = step < end ? nodeById.get(visits[step]) : undefined;
  const status = current ? `Visit [${current.lo}, ${current.hi}]` : `Result = ${aggregate(mode, lo, hi)}`;
  return <div className="av-blueprint">
    <div className="av-blueprint-head"><h2>Segment tree</h2><div className="av-mode" aria-label="Aggregation">
      {modes.map(m => <button key={m} aria-pressed={m === mode} onClick={() => {setMode(m); setStep(0);}}>{m}</button>)}
    </div></div>
    <svg className="av-tree-preview" viewBox="0 0 510 207" aria-label="Interactive segment tree. Select a node to query its interval.">
      <defs><pattern id="av-tree-grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="currentColor" strokeOpacity=".1"/></pattern></defs>
      <rect width="510" height="207" fill="url(#av-tree-grid)"/>
      {nodes.map(node => {
        const parent = node.parent && nodeById.get(node.parent);
        return parent && <path key={node.id} className={visited.includes(node.id) ? "av-walked" : ""} d={`M${parent.x} ${parent.y + 11}V${parent.y + 21}H${node.x}V${node.y - 11}`} />;
      })}
      {nodes.map(node => {
        const state = current?.id === node.id ? "current" : !visited.includes(node.id) ? "pending" :
          node.lo >= lo && node.hi <= hi ? "included" : node.hi < lo || node.lo > hi ? "outside" : "split";
        const activate = () => choose([node.lo, node.hi]);
        return <g key={node.id} className="av-preview-node" data-state={state} role="button" tabIndex={0}
          aria-label={`Query interval ${node.lo} to ${node.hi}`} onClick={activate}
          onKeyDown={e => { if (e.key === "Enter" || e.key === " ") {e.preventDefault(); activate();} }}>
          <title>{`Query [${node.lo}, ${node.hi}]`}</title>
          <rect x={node.x - 20} y={node.y - 12} width="40" height="24" rx="3"/>
          <text x={node.x} y={node.y + 4}>{aggregate(mode, node.lo, node.hi)}</text>
          {node.lo === node.hi && <text className="av-leaf-index" x={node.x} y={node.y + 26}>[{node.lo}]</text>}
        </g>;
      })}
    </svg>
    <div className="av-preview-footer">
      <code>{mode.toLowerCase()}({lo}, {hi})</code><span>{status}</span>
      <button aria-label={playing ? "Pause preview" : "Play preview"} onClick={() => setPlaying(!playing)}>{playing ? "Ⅱ" : "▶"}</button>
      <button aria-label="Step preview forward" onClick={() => {setPlaying(false); setStep((step + 1) % (end + 1));}}>→</button>
    </div>
  </div>;
}
