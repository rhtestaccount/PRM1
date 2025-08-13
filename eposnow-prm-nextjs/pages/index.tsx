import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { loadState } from '../lib/store';

export default function Home() {
  const [state, setState] = useState(loadState());

  useEffect(() => {
    setState(loadState());
  }, []);

  return (
    <Layout>
      <h1 style={{margin:'12px 0'}}>Dashboard</h1>
      <div className="grid" style={{gridTemplateColumns:'repeat(4,1fr)'}}>
        <div className="stat"><div className="note">Open Deals</div><div style={{fontSize:24, fontWeight:700}}>4</div></div>
        <div className="stat"><div className="note">Lead Referrals</div><div style={{fontSize:24, fontWeight:700}}>7</div></div>
        <div className="stat"><div className="note">Certifications</div><div style={{fontSize:24, fontWeight:700}}>3</div></div>
        <div className="stat"><div className="note">Your Points</div><div style={{fontSize:24, fontWeight:700}}>{state.points}</div></div>
      </div>

      <div className="grid" style={{gridTemplateColumns:'1fr 1fr', marginTop:12}}>

        <div className="card">

          <h3 style={{marginTop:0}}>Leaderboard</h3>

          <ol className="leader">

            {state.leaderboard.map((l, i) => (

              <li key={i}>{l.name} - {l.points} pts</li>

            ))}

          </ol>

        </div>

        <div className="card">

          <h3 style={{marginTop:0}}>Recent Activity</h3>

          <ul>

            {state.recent.map((r,i) => (<li key={i}>{r}</li>))}

            {state.recent.length===0 && <li className="note">No recent activity yet.</li>}

          </ul>

        </div>

      </div>

    </Layout>

  );

}
