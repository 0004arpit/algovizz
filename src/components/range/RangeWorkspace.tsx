import {useMemo,useState} from "react";
import {Navigate,useParams} from "react-router-dom";
import WorkspaceHeader from "../algorithm/WorkspaceHeader";
import VisualizationControls from "../VisualizationControls";
import {lookupAlgorithm} from "../../data/allAlgorithms";
import {buildRange,runRange,type Mode,type Operation,type Run} from "../../data/algorithms/range/engine";
import {rangeReferences} from "../../data/algorithms/range/reference";
import {useVisualizationPlayer} from "../../hooks/useVisualizationPlayer";
import RangeCanvas from "./RangeCanvas";
import "../../styles/range.css";

const initial=[2,1,5,3,4,7];
const initialMatrix=[[2,1,4],[3,5,2],[1,6,3]];
const actions:Record<string,Operation["kind"][]>={
  "segment-tree":["query","set"], "lazy-segment-tree":["query","add","assign"],
  "persistent-segment-tree":["query","set"],"dynamic-segment-tree":["query","set"],
  "fenwick-tree":["query","add","prefix"],"sparse-table":["query"],"sqrt-decomposition":["query","set","blockAdd"],
  "mos-algorithm":["batch"],"merge-sort-tree":["query"],"difference-array-2d-prefix":["rectangle","add","reconstruct"]
};
const names:Record<Operation["kind"],string>={query:"Range query",set:"Point update",add:"Add",assign:"Assign",blockAdd:"Block add",prefix:"Prefix query",batch:"Query batch",rectangle:"Rectangle query",reconstruct:"Reconstruct"};
function numbers(raw:string):number[]{
  if(!raw.trim()||!/^\s*-?\d+(?:(?:\s*,\s*|\s+)-?\d+)*\s*$/.test(raw)) throw Error("Enter integers separated by commas or spaces.");
  return raw.trim().split(/[,\s]+/).map(Number);
}
function numeric(raw:string) {return /^-?\d+$/.test(raw)?Number(raw):NaN}
function initialRun(slug:string) {
  const build=buildRange(slug,initial);
  if(slug==="dynamic-segment-tree")return build;
  return runRange(build.model,slug==="mos-algorithm"?{kind:"batch",queries:[[1,3],[0,4],[2,5]]}:
    slug==="difference-array-2d-prefix"?{kind:"rectangle",l:0,r:1,top:0,bottom:1}:{kind:"query",l:1,r:3,value:4});
}
export default function RangeWorkspace() {
  const {slug="",tab=""}=useParams();
  if(!Object.prototype.hasOwnProperty.call(actions,slug))return <Navigate to="/range-queries" replace/>;
  if(!["","theory","dry-run","code"].includes(tab))return <Navigate to={"/range-queries/"+slug} replace/>;
  return <Workspace key={slug} slug={slug} tab={tab}/>;
}

function Workspace({slug,tab}:{slug:string;tab:string}){
  const ref=rangeReferences[slug],entry=lookupAlgorithm("/range-queries/"+slug)!;
  const [run,setRun]=useState<Run>(()=>initialRun(slug));
  const [array,setArray]=useState(initial.join(", "));
  const [matrix,setMatrix]=useState(initialMatrix.map(row=>row.join(", ")).join("; "));
  const [upper,setUpper]=useState("1000000000");
  const [mode,setMode]=useState<Mode>(slug==="sparse-table"?"min":"sum");
  const [l,setL]=useState("1"),[r,setR]=useState(slug==="difference-array-2d-prefix"?"2":"3");
  const [top,setTop]=useState("0"),[bottom,setBottom]=useState("1");
  const [value,setValue]=useState("4"),[pairs,setPairs]=useState("1,3; 0,4; 2,5");
  const [version,setVersion]=useState(0),[error,setError]=useState("");
  const [language,setLanguage]=useState<"cpp"|"python">("cpp");
  const states=useMemo(()=>run.steps.map((data,step)=>({data,step,title:data.title,description:data.code})),[run]);
  const player=useVisualizationPlayer(states,900);
  const frame=player.state.data!;
  const dynamic=slug==="dynamic-segment-tree",persistent=slug==="persistent-segment-tree",diff=slug==="difference-array-2d-prefix",mo=slug==="mos-algorithm";
  const options=actions[slug];
  const modes:Mode[]=slug==="segment-tree"?["sum","min","max"]:slug==="sparse-table"?["min","max","gcd"]:[];
  function apply(command:()=>Run) {
    try {
      const next=command();
      setRun(next);player.reset();setError("");
      if(next.model.roots.length!==run.model.roots.length)setVersion(Math.max(0,next.model.roots.length-1));
      return true;
    }catch(err){setError(err instanceof Error?err.message:"Invalid input.");return false}
  }
  function build(selectedMode=mode) {
    if(apply(()=>buildRange(slug,dynamic?[]:numbers(array),{mode:selectedMode,upper:numeric(upper),
      matrix:diff?matrix.split(";").map(numbers):undefined}))) {
      setMode(selectedMode);setVersion(0);
    }
  }
  function execute(kind:Operation["kind"]) {
    apply(()=>{
      const queries=kind==="batch"?pairs.split(";").map(pair=>{
        const parsed=numbers(pair);
        if(parsed.length!==2)throw Error("Each query needs two endpoints.");
        return [parsed[0],parsed[1]] as [number,number];
      }):undefined;
      return runRange(run.model,{kind,l:numeric(l),r:numeric(r),value:numeric(value),version,queries,top:numeric(top),bottom:numeric(bottom)});
    });
  }
  const field=(name:string,text:string,set:(v:string)=>void)=><label>{name}<input type="number" step="1" value={text} onChange={e=>set(e.target.value)}/></label>;
  return <article className="range-workspace"><WorkspaceHeader range base={"/range-queries/"+slug} title={ref.title} category="Range queries" time={entry.time} space={entry.space}/>
    {tab==="theory"?<section className="rq-reading"><h2>Theory &amp; intuition</h2><p>{ref.summary}</p>{[["Invariant",ref.invariant],["When to use it",ref.usage],["Trade-offs",ref.tradeoff],["Time complexity",ref.time],["Space complexity",ref.space]].map(([title,body])=><section key={title}><h3>{title}</h3><p>{body}</p></section>)}</section>:
    tab==="dry-run"?<section className="rq-reading"><h2>Worked dry run</h2><ol>{ref.dryRun.map((line,i)=><li key={i}>{line}</li>)}</ol></section>:
    tab==="code"?<section className="rq-reading"><h2>Reference implementation</h2><div className="rq-lang">{(["cpp","python"] as const).map(lang=><button aria-pressed={language===lang} key={lang} onClick={()=>setLanguage(lang)}>{lang==="cpp"?"C++":"Python"}</button>)}</div><pre><code>{ref[language]}</code></pre></section>:
    <div className="rq-body">
      <section className="rq-config" aria-label="Structure configuration">
        <form onSubmit={e=>{e.preventDefault();build()}}>
        {dynamic?field("Domain upper bound",upper,setUpper):<label className="wide">Input array<input value={array} onChange={e=>setArray(e.target.value)}/></label>}
        {diff&&<label className="wide">Matrix · rows separated by ;<input value={matrix} onChange={e=>setMatrix(e.target.value)}/></label>}
        {modes.length>0&&<label>Aggregate<select value={mode} onChange={e=>build(e.target.value as Mode)}>{modes.map(m=><option key={m}>{m}</option>)}</select></label>}
        <button className="rq-button">Build</button></form>
        <div className="rq-ops">
        {persistent&&<label>Version<select value={version} onChange={e=>setVersion(+e.target.value)}>{run.model.roots.map((id,i)=><option value={i} key={id}>v{i}</option>)}</select></label>}
        {mo?<label className="wide">Queries · L,R pairs<input value={pairs} onChange={e=>setPairs(e.target.value)}/></label>:<>
        {field(options.includes("blockAdd")?"L / index / block":options.includes("set")||slug==="fenwick-tree"?"L / index":"L",l,setL)}{field("R",r,setR)}
        {diff&&<>{field("Top",top,setTop)}{field("Bottom",bottom,setBottom)}</>}
        {(options.length>1||slug==="merge-sort-tree")&&field(slug==="merge-sort-tree"?"Threshold K":"Value",value,setValue)}
        </>}
        <div className="rq-actions">{options.map((k,i)=><button key={k} className={"rq-button "+(i===0?"primary":"")} onClick={()=>execute(k)}>{names[k]}</button>)}</div>
        </div>
        {error&&<p role="alert">{error}</p>}
      </section>
      <div className="rq-grid"><section className="rq-board">
        <div className="rq-caption"><h2>Structure</h2><span>{dynamic?`[0, ${run.model.upper}] · ${frame.nodes.length} allocated`:slug==="fenwick-tree"?"1-indexed":"0-indexed"} · inclusive</span></div>
        <RangeCanvas frame={frame} layoutNodes={run.steps[run.steps.length-1].nodes}/>
        <div className="rq-legend">{(frame.nodes.length?[["Outside","muted"],["Partial","amber"],["Total","green"],...(persistent?[["New","cyan"],["Shared","blue"]]:[])]:[["Active","amber"],["Included","green"]]).map(([label,color])=><span key={label} style={{"--key":"var(--"+color+")"} as React.CSSProperties}>{label}</span>)}</div>
        <VisualizationControls {...player}/>
      </section>
      <aside className="rq-inspector"><div className="rq-caption"><h2>Step inspector</h2><span>{player.currentIndex+1} / {player.total}</span></div>
      <div className="rq-detail"><h3>{frame.title}</h3><pre>{frame.code}</pre><dl>{Object.entries(frame.vars).map(([key,v])=><div key={key}><dt>{key}</dt><dd>{v}</dd></div>)}</dl>
      {run.answer!==undefined&&player.currentIndex===player.total-1&&<p className="rq-answer">Result <output>{Array.isArray(run.answer)?run.answer.join(", "):run.answer}</output></p>}</div>
      <h3 className="rq-timeline-title">Timeline</h3><ol className="rq-timeline">{run.steps.map((step,i)=><li key={i}><button aria-current={i===player.currentIndex?"step":undefined} onClick={()=>{player.pause();player.jumpToStep(i)}}><span>{i+1}</span>{step.title}</button></li>)}</ol>
      </aside></div>
    </div>}
  </article>
}
