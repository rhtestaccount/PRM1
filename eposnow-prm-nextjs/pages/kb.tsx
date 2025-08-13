import React, { useState } from 'react';
import Layout from '../components/Layout';

const ARTICLES = [
  { id:1, title: 'Getting Started with Epos Now', snippet:'Quickstart and hardware setup tips.'},
  { id:2, title: 'Payments Integration', snippet:'Enable payments in the terminal.'},
  { id:3, title: 'Troubleshooting', snippet:'Network, printer and device issues.'}
];

export default function KB() {
  const [q, setQ] = useState('');
  const results = ARTICLES.filter(a => a.title.toLowerCase().includes(q.toLowerCase()) || a.snippet.toLowerCase().includes(q.toLowerCase()));
  return (
    <Layout>
      <h2>Knowledge Base</h2>
      <input className="input" placeholder="Search articles..." value={q} onChange={(e)=>setQ(e.target.value)} style={{margin:'8px 0 12px'}}/>
      <div className="grid">
        {results.map(a => (
          <div key={a.id} className="card">
            <div style={{fontWeight:600}}>{a.title}</div>
            <div className="note">{a.snippet}</div>
          </div>
        ))}
        {results.length===0 && <div className="note">No articles found.</div>}
      </div>
    </Layout>
  );
}
