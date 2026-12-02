import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { allAlgorithms, categories, type Category } from "../data/allAlgorithms";
import "../styles/home.css";

const categoryNames = Object.keys(categories) as Category[];
const introduction: Record<Category, string> = {
  "range-queries": "Build an index, change a value, and watch which intervals contribute to the answer.",
  arrays: "Trace cumulative sums, moving boundaries, and the decisions made in a single pass.",
  sorting: "Compare the exchanges, partitions, and merges that put a sequence in order.",
  graphs: "Follow a frontier through shortest paths, connectivity, and spanning trees.",
  trees: "Inspect recursive calls and the paths that connect nodes across a hierarchy.",
  strings: "Track prefixes, matches, and repeated patterns one character at a time.",
  "dynamic-programming": "Watch smaller subproblems become entries in a table of optimal solutions.",
};

export default function AlgorithmDirectory({ category }: { category?: Category }) {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [search, setSearch] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const active = category ?? filter;
  const term = search.trim().toLocaleLowerCase();
  const rows = allAlgorithms.filter(entry =>
    (active === "all" || entry.category === active) &&
    [entry.title, categories[entry.category], entry.tier, entry.path].join(" ").toLocaleLowerCase().includes(term)
  );

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey ||
        (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.closest("input, select, textarea")))) return;
      event.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  const title = category ? categories[category] : "Algorithm directory";
  return <section id="directory" className={`av-directory ${category ? "av-category" : ""}`} aria-label={title}>
    {category && <nav aria-label="Breadcrumb" className="av-crumb"><Link to="/">algovizz</Link><span>/</span>{category}</nav>}
    <div className="av-directory-head">
      <div>{category ? <h1>{title}</h1> : <h2>{title}</h2>}
        {category && <p>{introduction[category]}</p>}</div>
      <label className="av-search">
        <svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8" cy="8" r="5"/><path d="m12 12 5 5"/></svg>
        <input type="search" aria-label="Search algorithms" placeholder="Search algorithms…" ref={input} value={search} onChange={e => setSearch(e.target.value)}/>
        <kbd>/</kbd>
      </label>
    </div>
    <nav aria-label="Filter by category" className="av-filters">
      {(["all", ...categoryNames] as const).map(key => {
        const label = key === "all" ? "All algorithms" : categories[key];
        if (category) return <Link key={key} to={key === "all" ? "/#directory" : `/${key}`} aria-current={key === active ? "page" : undefined}>{label}</Link>;
        return <button key={key} type="button" aria-pressed={key === active} onClick={() => setFilter(key)}>{label}</button>;
      })}
    </nav>
    <div className="av-rowlabels" aria-hidden="true"><span>#</span><span>Algorithm / structure</span><span>Category</span><span>Time</span><span>Space</span><span>Tier</span><span/></div>
    <div className="av-rows">
      {rows.map((entry, index) => <Link to={entry.path} key={entry.path} className="av-row" style={{animationDelay: `${Math.min(index, 5) * 22}ms`}}>
        <span className="av-number">{String(allAlgorithms.indexOf(entry) + 1).padStart(2, "0")}</span>
        <strong>{entry.title}</strong>
        <span className="av-catname">{categories[entry.category]}</span>
        <code aria-label={`Time ${entry.time}`}>{entry.time}</code>
        <code aria-label={`Space ${entry.space}`}>{entry.space}</code>
        <span className="av-tier" data-tier={entry.tier} title="Suggested learning tier">{entry.tier}</span>
        <span className="av-goto"><span>Visualize </span>→</span>
      </Link>)}
    </div>
    {rows.length === 0 && <div className="av-empty">No algorithms match “{search}”. <button onClick={() => setSearch("")}>Clear search</button></div>}
    <div className="av-count" role="status">{rows.length} of {allAlgorithms.length} algorithms</div>
  </section>;
}
