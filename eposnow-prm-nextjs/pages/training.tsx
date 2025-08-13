import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';

type Module = { id:number; title:string; url?:string; progress:number };

const DEFAULT: Module[] = [
  { id:1, title:'Epos Now Product Overview', url:'https://www.youtube.com/embed/dQw4w9WgXcQ', progress:100 },
  { id:2, title:'Payments & Security', url:'https://www.youtube.com/embed/dQw4w9WgXcQ', progress:40 },
  { id:3, title:'Installation & Support', url:'https://www.youtube.com/embed/dQw4w9WgXcQ', progress:10 }
];

const KEY = 'epos_training';

export default function Training() {
  const [mods, setMods] = useState<Module[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      setMods(raw ? JSON.parse(raw) : DEFAULT);
    } catch { setMods(DEFAULT); }
  }, []);

  const save = (next: Module[]) => { setMods(next); localStorage.setItem(KEY, JSON.stringify(next)); };
  const mark = (id:number) => save(mods.map(m => m.id===id ? { ...m, progress:100 } : m));

  return (
    <Layout>
      <h2>Onboarding & Training</h2>
      <div className="grid">
        {mods.map(m => (
          <div key={m.id} className="card" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <div>
              <div style={{fontWeight:600}}>{m.title}</div>
              <div className="note">Progress: {m.progress}%</div>
            </div>
            <div style={{display:'flex', gap:8}}>
              <button className="btn secondary" onClick={()=>mark(m.id)}>Mark Complete</button>
              {m.url && <a className="btn" href={m.url} target="_blank" rel="noreferrer">Launch</a>}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
