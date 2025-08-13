import React, { useEffect, useRef, useState } from 'react';
import Layout from '../components/Layout';

export default function Marketing() {
  const [baseImg, setBaseImg] = useState<string | null>(null);
  const [epos, setEpos] = useState(true);
  const [partnerLogo, setPartnerLogo] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => { redraw(); }, [baseImg, epos, partnerLogo]);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>, setter: (v:string)=>void) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setter(reader.result as string);
    reader.readAsDataURL(file);
  };

  const redraw = () => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const images: {img: HTMLImageElement, x:number, y:number, w?:number, h?:number}[] = [];

    canvas.width = 1200; canvas.height = 675; // 16:9
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,canvas.width, canvas.height);

    function add(src:string, x:number, y:number, w?:number, h?:number) {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => { images.push({img, x, y, w, h}); resolve(); };
        img.src = src;
      });
    }

    (async () => {
      if (baseImg) await add(baseImg, 0, 0, canvas.width, canvas.height);
      if (epos) {
        // Simple Epos Now mark
        const mark = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='60'><rect width='300' height='60' fill='#111827'/><text x='20' y='40' font-family='Arial' font-size='28' fill='white'>Epos Now</text></svg>`);
        await add(mark, 30, 30, 300, 60);
      }
      if (partnerLogo) await add(partnerLogo, 30, 110, 220, 60);

      // draw all
      images.forEach(({img,x,y,w,h}) => { if (w && h) ctx.drawImage(img, x, y, w, h); else ctx.drawImage(img, x, y); });
    })();
  };

  const download = () => {
    const canvas = canvasRef.current; if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a'); a.href = url; a.download = 'eposnow-cobranded.png'; a.click();
  };

  return (
    <Layout>
      <h2>Joint Marketing</h2>
      <div className="grid" style={{gridTemplateColumns:'340px 1fr'}}>
        <div className="card">
          <div style={{fontWeight:600, marginBottom:8}}>Assets</div>
          <div className="note" style={{marginBottom:8}}>Upload a base image and (optionally) your partner logo for co-branding.</div>
          <div style={{display:'grid', gap:8}}>
            <div><input type="file" accept="image/*" onChange={(e)=>onFile(e, setBaseImg as any)} /></div>
            <div><input type="file" accept="image/*" onChange={(e)=>onFile(e, setPartnerLogo as any)} /></div>
            <label style={{display:'flex', alignItems:'center', gap:8}}><input type="checkbox" checked={epos} onChange={(e)=>setEpos(e.target.checked)} /> Show Epos Now Logo</label>
            <button className="btn" onClick={download}>Download Co-branded</button>
          </div>
        </div>
        <div className="card">
          <div style={{fontWeight:600, marginBottom:8}}>Preview</div>
          <canvas ref={canvasRef} style={{width:'100%', border:'1px solid #e5e7eb', borderRadius:8}}/>
        </div>
      </div>
    </Layout>
  );
}
