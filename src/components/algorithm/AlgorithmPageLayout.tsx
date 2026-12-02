import { Outlet,useLocation } from "react-router-dom";
import { AlgorithmModuleData } from "../../types/AlgorithmModule";
import {lookupAlgorithm} from "../../data/allAlgorithms";
import WorkspaceHeader from "./WorkspaceHeader";
import "../../styles/algorithm-module.css";

export default function AlgorithmPageLayout({data}:{data:AlgorithmModuleData}) {
  const {pathname}=useLocation();
  const base="/"+pathname.split("/").filter(Boolean).slice(0,2).join("/");
  const meta=lookupAlgorithm(base);
  return <div className="algo-module-container">
    <WorkspaceHeader base={base} title={data.title} category={data.category} time={meta?.time} space={meta?.space}/>
    <div className="algo-module-content"><Outlet context={data}/></div>
  </div>
}
