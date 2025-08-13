import React from 'react';
import Link from 'next/link';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{minHeight:'100vh', display:'flex', flexDirection:'column'}}>
      <header className="topbar">
        <div className="container" style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
          <div style={{display:'flex', alignItems:'center', gap:12}}>
            <div className="brand">EN</div>
            <div>
              <div style={{fontWeight:700}}>Epos Now Partner Portal</div>
              <div className="note">Partner Relationship Management</div>
            </div>
          </div>
          <div className="note">Demo Partner • Demo Reseller</div>
        </div>
      </header>
      <div style={{display:'flex', flex:1}}>
        <aside className="sidebar">
          <nav style={{padding:12}}>
            <div style={{marginBottom:6}}><Link href="/" className="navbtn">Dashboard</Link></div>
            <div style={{marginBottom:6}}><Link href="/deals" className="navbtn">Deal Registration</Link></div>
            <div style={{marginBottom:6}}><Link href="/leads" className="navbtn">Lead Referral</Link></div>
            <div style={{marginBottom:6}}><Link href="/kb" className="navbtn">Knowledge Base</Link></div>
            <div style={{marginBottom:6}}><Link href="/training" className="navbtn">Training</Link></div>
            <div style={{marginBottom:6}}><Link href="/marketing" className="navbtn">Joint Marketing</Link></div>
          </nav>
        </aside>
        <main className="container" style={{flex:1}}>
          {children}
        </main>
      </div>
    </div>
  );
}
