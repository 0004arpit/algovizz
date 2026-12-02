import { useEffect, useMemo, useRef } from "react";
import type {Frame,VisualNode} from "../../data/algorithms/range/engine";

function valueLines(value:string) {
  const items=value.split(", ");
  const lines:string[]=[];
  for(let i=0;i<items.length;i+=4) lines.push(items.slice(i,i+4).join(", "));
  return lines;
}

// Stable positions across the entire trace keep path copies and shared pointers visible.
function placeNodes(nodes:VisualNode[]) {
  const depths=new Map<number,number>();
  const byId=new Map(nodes.map(n=>[n.id,n]));
  function visit(node:VisualNode,depth:number) {
    if(depths.has(node.id)) return;
    depths.set(node.id,depth);
    node.children.forEach(id=>{const child=byId.get(id);if(child) visit(child,depth+1)});
  }
  const childIds=new Set(nodes.flatMap(n=>n.children));
  nodes.filter(n=>!childIds.has(n.id)).forEach(n=>visit(n,0));
  const levels:VisualNode[][]=[];
  for(const node of nodes) (levels[depths.get(node.id)??0]??=[]).push(node);
  const sizes=new Map(nodes.map(n=>{
    const lines=valueLines(n.value);
    const chars=Math.max(String(n.l).length+String(n.r).length+4,...lines.map(l=>l.length));
    return [n.id,{w:Math.max(58,chars*7.5+16),h:34+lines.length*15}];
  }));
  const rowWidths=levels.map(row=>row.reduce((sum,n)=>sum+sizes.get(n.id)!.w+14,0));
  const width=Math.max(520,...rowWidths.map(w=>w+20));
  const positions=new Map<number,{x:number;y:number;w:number;h:number}>();
  let y=24;
  levels.forEach((row,level)=>{
    row.sort((a,b)=>a.l-b.l||a.id-b.id);
    const gap=(width-rowWidths[level]+14*row.length)/(row.length+1);
    let left=gap;
    row.forEach(n=>{
      const {w,h}=sizes.get(n.id)!;
      positions.set(n.id,{x:left+w/2,y,w,h});
      left+=w+gap;
    });
    y+=Math.max(...row.map(n=>sizes.get(n.id)!.h))+36;
  });
  return {positions,width,height:y};
}
export default function RangeCanvas({frame,layoutNodes}:{frame:Frame;layoutNodes:VisualNode[]}) {
  const graph=useMemo(()=>placeNodes(layoutNodes),[layoutNodes]);
  const drawing = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const region = drawing.current;
    if (!region || graph.height < 650) return;
    const newest = [...frame.nodes].reverse().find(node => node.state === "new");
    const active = newest && graph.positions.get(newest.id);
    if (active) region.scrollTop = active.y - region.clientHeight / 2;
  }, [frame, graph]);
  return <div className="rq-drawing" ref={drawing}>
    {frame.nodes.length>0&&<svg className="rq-tree" role="img" aria-label="Intervals, aggregates and child pointers" viewBox={`0 0 ${graph.width} ${graph.height}`} style={{maxWidth:graph.width,minWidth:graph.width*.64}}>
      {frame.nodes.flatMap(n=>n.children.map(id=>{
        const a=graph.positions.get(n.id),b=graph.positions.get(id);
        if(!a||!b)return null;
        return <path key={n.id+"-"+id} className="rq-edge" d={`M${a.x} ${a.y+a.h} C${a.x} ${a.y+a.h+20}, ${b.x} ${b.y-20}, ${b.x} ${b.y}`}/>;
      }))}
      {frame.nodes.map(n=>{
        const box=graph.positions.get(n.id);
        if(!box)return null;
        const {x,y,w,h}=box;
        return <g className="rq-node" data-state={n.state} key={n.id} transform={`translate(${x},${y})`}>
          <title>{`Node ${n.id}, interval [${n.l}, ${n.r}], value ${n.value}`}</title>
          <rect x={-w/2} width={w} height={h} rx="4"/>
          <text className="interval" y="16">[{n.l}, {n.r}]</text>
          {valueLines(n.value).map((line,i)=><text key={i} y={35+i*15}>{line}</text>)}
          {(n.tag||n.version)&&<g className="rq-tag"><rect x="-26" y="-12" width="52" height="15" rx="3"/><text y="-1">{n.tag||n.version}</text></g>}
        </g>;
      })}
    </svg>}
    {frame.rows.map((row,i)=><div className={/^[MP]\[/.test(row.label) ? "rq-row rq-matrix-row" : "rq-row"} key={i}><h4>{row.label}</h4><div className="rq-cells">{row.cells.map((c,j)=><div key={j} className="rq-cell" data-state={c.state}>{c.label!==undefined&&<small>{c.label}</small>}<strong>{c.value}</strong></div>)}</div></div>)}
  </div>
}
