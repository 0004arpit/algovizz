import { useEffect,useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../styles/header.css";

const links = [["/arrays","Arrays"],["/sorting","Sorting"],["/graphs","Graphs"],["/trees","Trees"],["/strings","Strings"],["/dynamic-programming","DP"],["/range-queries","Range queries"]];
export default function Header() {
  const [dark,setDark]=useState(document.documentElement.dataset.theme === "dark");
  const [open,setOpen]=useState(false);
  const location=useLocation();
  useEffect(()=>setOpen(false),[location.pathname]);
  function toggleTheme() {
    const theme=dark?"light":"dark";
    document.documentElement.dataset.theme=theme;
    try {localStorage.setItem("algovizz-theme",theme)} catch { /* Storage is optional. */ }
    setDark(!dark);
  }
  return <header className="sitebar"><div className="sitebar-inner">
    <Link to="/" className="wordmark"><span className="brand-bars" aria-hidden="true"><i/><i/><i/></span>algovizz</Link>
    <button className="nav-menu" aria-expanded={open} aria-controls="site-nav" onClick={()=>setOpen(!open)}>Library ▾</button>
    <nav id="site-nav" className={open?"expanded":""} aria-label="Categories">{links.map(([path,name])=><NavLink key={path} to={path}>{name}</NavLink>)}</nav>
    <div className="site-actions"><button type="button" aria-label={dark?"Switch to light theme":"Switch to dark theme"} title={dark?"Light theme":"Dark theme"} onClick={toggleTheme}>{dark?"☀":"☾"}</button><Link to="/ide"><span aria-hidden="true">〈/〉 </span> IDE</Link></div>
  </div></header>
}
