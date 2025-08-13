import React, { useState } from 'react';
import Layout from '../components/Layout';
import { awardPoints } from '../lib/store';

export default function Deals() {
  const [form, setForm] = useState({ dealName: '', contactName: '', contactEmail: '', contactPhone: '', description: '' });
  const [status, setStatus] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string,string>>({});

  const validate = () => {
    const e: Record<string,string> = {};
    if (!form.dealName.trim()) e.dealName = 'Deal name required';
    if (!form.contactName.trim()) e.contactName = 'Contact name required';
    if (!form.contactEmail.trim()) e.contactEmail = 'Contact email required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) e.contactEmail = 'Enter a valid email';
    if (!form.contactPhone.trim()) e.contactPhone = 'Contact phone required';
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) return setErrors(e);
    setErrors({}); setStatus('Submitting...');
    try {
      // Placeholder real submission: will email when SMTP is configured. For now it simulates success.
      const res = await fetch('/api/deals', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(form)});
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      awardPoints(50, `Deal registered: ${form.dealName}`);
      setStatus('Deal registered. +50 pts');
      setForm({ dealName: '', contactName: '', contactEmail: '', contactPhone: '', description: '' });
    } catch (err:any) {
      setStatus('Error: ' + err.message);
    }
  };

  return (
    <Layout>
      <h2>Deal Registration</h2>
      <form onSubmit={submit} className="card" style={{maxWidth:820}}>
        <div style={{marginBottom:10}}>
          <label className="note">Deal Name *</label>
          <input className="input" value={form.dealName} onChange={(e)=>setForm({...form, dealName:e.target.value})} />
          {errors.dealName && <div style={{color:'#b91c1c'}}>{errors.dealName}</div>}
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:10}}>
          <div>
            <label className="note">Contact Name *</label>
            <input className="input" value={form.contactName} onChange={(e)=>setForm({...form, contactName:e.target.value})} />
            {errors.contactName && <div style={{color:'#b91c1c'}}>{errors.contactName}</div>}
          </div>
          <div>
            <label className="note">Contact Email *</label>
            <input className="input" type="email" value={form.contactEmail} onChange={(e)=>setForm({...form, contactEmail:e.target.value})} />
            {errors.contactEmail && <div style={{color:'#b91c1c'}}>{errors.contactEmail}</div>}
          </div>
        </div>
        <div style={{marginBottom:10}}>
          <label className="note">Contact Phone *</label>
          <input className="input" value={form.contactPhone} onChange={(e)=>setForm({...form, contactPhone:e.target.value})} />
          {errors.contactPhone && <div style={{color:'#b91c1c'}}>{errors.contactPhone}</div>}
        </div>
        <div style={{marginBottom:10}}>
          <label className="note">Description</label>
          <textarea className="textarea" rows={4} value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})} />
        </div>
        <div style={{display:'flex', alignItems:'center', gap:8}}>
          <button className="btn">Submit Deal</button>
          <button type="button" className="btn secondary" onClick={()=>{setForm({ dealName:'', contactName:'', contactEmail:'', contactPhone:'', description:''}); setErrors({}); setStatus(null);}}>Reset</button>
          {status && <div style={{marginLeft:8, color: status.startsWith('Error') ? '#b91c1c' : '#065f46'}}>{status}</div>}
        </div>
        <div className="note" style={{marginTop:8}}><strong>Note:</strong> Points are added locally and reflected on the Dashboard Leaderboard.</div>
      </form>
    </Layout>
  );
}
