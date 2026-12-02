import { Link,NavLink } from "react-router-dom";

type Props={base:string;category:string;title:string;time?:string;space?:string;range?:boolean};
export default function WorkspaceHeader({base,category,title,time,space,range}:Props) {
  const [,categorySlug,slug]=base.split("/");
  const tabs=[["Visualizer",range?"":"visualizer"],["Theory & Intuition","theory"],["Dry Run","dry-run"],["Code","code"]];
  if(!range) tabs.push(["Overview","overview"]);
  return <header className="workspace-title">
    <div className="crumb"><Link to="/">algovizz</Link> / <Link to={"/"+categorySlug}>{categorySlug}</Link> / <span>{slug}</span></div>
    <div className="workspace-heading"><h1>{title}</h1><div className="costs" aria-label={category+" complexity"}>{time&&<span>Time <b>{time}</b></span>}{space&&<span>Space <b>{space}</b></span>}</div></div>
    <nav aria-label="Algorithm sections">{tabs.map(([label,part])=><NavLink end key={label} to={part?base+"/"+part:base}>{label}</NavLink>)}</nav>
  </header>
}
