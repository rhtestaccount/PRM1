import React, { useState } from 'react';
import Layout from '../components/Layout';
import { awardPoints } from '../lib/store';

export default function Leads() {
  const [form, setForm] = useState({ company: '', contact: '', email: '', notes: '' });
  const [status, setStatus] = useState<string | null>(null);

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!form.company || !form.contact || !form.email) return setStatus('Please complete required fields');
    setStatus('Submitting...');
    try {
      const res = await fetch('/api/leads', { method: 'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form)});
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      awardPoints(25, `Lead referred: ${form.company}`);
      setStatus('Lead referred. +25 pts');
      setForm({ company:'', contact:'', email:'', notes:'' });
    } catch (err:any) {
      setStatus('Error: ' + err.message);
    }
  };

  return (
    <Layout>
      <h2>Lead Referral</h2>
      <form onSubmit={submit} className="card" style={{maxWidth:820}}>
        <div style={{marginBottom:10}}>
          <label className="note">Company *</label>
          <input className="input" value={form.company} onChange={(e)=>setForm({...form, company:e.target.value})} />
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:10}}>
          <div>
            <label className="note">Contact Name *</label>
            <input className="input" value={form.contact} onChange={(e)=>setForm({...form, contact:e.target.value})} />
          </div>
          <div>
            <label className="note">Email *</label>
            <input className="input" type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
          </div>
        </div>
        <div style={{marginBottom:10}}>
          <label className="note">Notes</label>
          <textarea className="textarea" rows={3} value={form.notes} onChange={(e)=>setForm({...form, notes:e.target.value})} />
        </div>
        <div style={{display:'flex', alignItems:'center', gap:8}}>
          <button className="btn">Refer Lead</button>
          <button type="button" className="btn secondary" onClick={()=>{setForm({ company:'', contact:'', email:'', notes:'' }); setStatus(null);}}>Reset</button>
          {status && <div style={{marginLeft:8, color: status.startsWith('Error') ? '#b91c1c' : '#065f46'}}>{status}</div>}
        </div>
      </form>
    </Layout>
  );
}
