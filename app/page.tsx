'use client';

import { useEffect, useMemo, useState } from "react";

type Story = {
  id: string; title: string; description: string; image: string | null;
  date: string | null; credit: string | null; sourceUrl: string | null; kind: string;
};

export default function Home() {
  const [items, setItems] = useState<Story[]>([]);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/dvids");
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Tidak dapat memuat DVIDS.");
      setItems(data.items || []); setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Terjadi kesalahan.");
    } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);
  const filtered = useMemo(() => items.filter(x =>
    `${x.title} ${x.description} ${x.kind}`.toLowerCase().includes(query.toLowerCase())
  ), [items, query]);

  return <main>
    <header className="topbar">
      <a className="brand" href="#"><span className="mark">AS</span><span>AEROSTRIKE<span className="muted"> HUB</span></span></a>
      <nav><a href="#latest">Latest</a><a href="#about">About</a><a href="https://www.dvidshub.net/search/2.0" target="_blank" rel="noreferrer">DVIDS source ↗</a></nav>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">MILITARY AVIATION · DEFENSE · MEDIA</p>
        <h1>THE WORLD OF<br/><em>MILITARY AVIATION.</em></h1>
        <p className="intro">Explore military imagery, video and stories. Discover the latest media published by DVIDS, with source credits and links.</p>
        <a className="primary" href="#latest">EXPLORE LATEST MEDIA <span>↘</span></a>
      </div>
      <div className="hero-image"><div className="image-label">DEFENSE MEDIA / OPEN SOURCE</div></div>
    </section>

    <section id="latest" className="feed">
      <div className="section-head"><div><p className="eyebrow">LIVE FROM DVIDS</p><h2>Latest <em>updates</em></h2></div>
        <button onClick={load} disabled={loading}>{loading ? "UPDATING…" : "↻ REFRESH"}</button>
      </div>
      <div className="search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search aircraft, operations, locations…" /></div>
      {error && <div className="notice"><b>Connection setup needed</b><p>{error}</p><p>Tambahkan API key dan pastikan endpoint/parameter sesuai dokumentasi DVIDS sebelum situs dipublikasikan.</p></div>}
      {loading && <p className="state">Loading DVIDS media…</p>}
      {!loading && !error && filtered.length === 0 && <p className="state">Belum ada item yang cocok. Coba kata pencarian lain.</p>}
      <div className="grid">
        {filtered.map(item => <article className="tile" key={item.id}>
          <a className="thumb" href={item.sourceUrl || "https://www.dvidshub.net/search/2.0"} target="_blank" rel="noreferrer">
            {item.image ? <img src={item.image} alt={item.title} loading="lazy"/> : <div className="no-image">AEROSTRIKE<br/>HUB</div>}
            <span className="type">{item.kind}</span>
          </a>
          <div className="tile-copy"><p className="date">{item.date || "DVIDS MEDIA"}</p><h3>{item.title}</h3>
            {item.description && <p className="desc">{item.description.slice(0,180)}{item.description.length>180?"…":""}</p>}
            <div className="credit">{item.credit ? `CREDIT: ${item.credit}` : "SOURCE: DVIDS"} <a href={item.sourceUrl || "https://www.dvidshub.net/search/2.0"} target="_blank" rel="noreferrer">VIEW SOURCE ↗</a></div>
          </div>
        </article>)}
      </div>
    </section>

    <section id="about" className="about"><p className="eyebrow">ABOUT THIS PROJECT</p><h2>Independent discovery.<br/><em>Original source credit.</em></h2><p>AeroStrike Hub is an independent discovery interface. Media remains attributed to its original DVIDS source. Usage rights and attribution requirements must be checked for each item before reuse or commercial publication.</p></section>
    <footer><b>AEROSTRIKE HUB</b><span>INDEPENDENT MILITARY MEDIA DISCOVERY · NOT AN OFFICIAL U.S. DEPARTMENT OF DEFENSE WEBSITE</span></footer>
  </main>;
}
