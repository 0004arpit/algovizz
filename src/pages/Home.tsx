import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import AlgorithmDirectory from "../components/AlgorithmDirectory";
import HeroTree from "../components/HeroTree";
import { allAlgorithms, categories } from "../data/allAlgorithms";
import "../styles/home.css";

const ticker = [
  ["Persistent segment tree", "O(log n)"], ["Lazy segment tree", "O(log n)"],
  ["Mo’s algorithm", "O((n + q)√n)"], ["Tarjan SCC", "O(V + E)"],
  ["Sparse table query", "O(1)"], ["Fenwick tree", "O(log n)"],
];

export default function Home() {
  const { hash } = useLocation();
  const directory = useRef<HTMLDivElement>(null);
  useEffect(() => { if (hash === "#directory") directory.current?.scrollIntoView(); }, [hash]);

  return <div className="av-home">
    <section className="av-hero" aria-labelledby="av-hero-title">
      <div className="av-intro">
        <div className="av-stat"><i aria-hidden="true"/>{allAlgorithms.length} algorithms <span>/</span> {Object.keys(categories).length} categories</div>
        <h1 id="av-hero-title">Algorithms,<br/><em>in motion.</em></h1>
        <p>Follow the pointers, inspect the state, and see exactly how competitive programming algorithms work.</p>
        <div className="av-ctas"><Link to="/range-queries">Explore Range Queries <span>↗</span></Link><a href="#directory" onClick={() => directory.current?.scrollIntoView()}>Browse Algorithms <span>↓</span></a></div>
        <Link className="av-ide-link" to="/ide"><b aria-hidden="true">&lt;/&gt;</b> Open Practice IDE <span>→</span></Link>
      </div>
      <HeroTree />
    </section>
    <div className="av-ticker" aria-label="Algorithm complexities">
      <div className="av-ticker-track">{[0, 1].map(copy => <div key={copy} aria-hidden={copy === 1} className="av-ticker-set">
        {ticker.map(([name, time]) => <span key={name}><i aria-hidden="true"/> {name} <code>{time}</code></span>)}
      </div>)}</div>
    </div>
    <div ref={directory}><AlgorithmDirectory /></div>
  </div>;
}
