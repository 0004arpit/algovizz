import { useEffect } from "react";

type Controls = {
  currentIndex:number; total:number; isPlaying:boolean; speed:number;
  play:()=>void; pause:()=>void; previous:()=>void; next:()=>void;
  jumpToStep:(index:number)=>void; setSpeed:(delay:number)=>void;
};
export default function VisualizationControls(p:Controls) {
  const {play,pause,previous,next,isPlaying,total}=p;
  useEffect(()=>{
    function shortcut(e:KeyboardEvent) {
      if (!total || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey ||
        (e.target instanceof Element && e.target.closest("input,textarea,select,[contenteditable=true],button,a,summary"))) return;
      if (!["ArrowLeft","ArrowRight"," "].includes(e.key)) return;
      e.preventDefault();
      if(e.key==="ArrowLeft") previous(); else if(e.key==="ArrowRight") next(); else if(isPlaying) pause(); else play();
    }
    window.addEventListener("keydown",shortcut);
    return ()=>window.removeEventListener("keydown",shortcut);
  },[total,play,pause,previous,next,isPlaying]);
  const rate=Math.round(900/p.speed*100)/100;
  return <section className="trace-controls" aria-label="Playback controls">
    <label className="trace-seek"><span>Step {total?p.currentIndex+1:0} / {total}</span><input aria-label="Timeline" type="range" min="0" max={Math.max(0,total-1)} value={p.currentIndex} onChange={e=>{pause();p.jumpToStep(+e.target.value)}}/></label>
    <div className="trace-buttons"><button aria-label="Reset" onClick={()=>{pause();p.jumpToStep(0)}}>↺</button>
    <button aria-label="Step back" disabled={!p.currentIndex} onClick={previous}>←</button>
    <button className="play" disabled={total<2} onClick={isPlaying?pause:play}>{isPlaying?"Pause":"Play"}</button>
    <button aria-label="Step forward" disabled={p.currentIndex>=total-1} onClick={next}>→</button>
    <label>Speed <input aria-label="Speed" type="range" min=".25" max="3" step=".25" value={rate} onChange={e=>p.setSpeed(900/+e.target.value)}/><output>{rate}×</output></label></div>
  </section>
}
