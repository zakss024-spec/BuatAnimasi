"use client";

import { useState } from "react";
import { Sparkles, Film, Box, WandSparkles, ChevronDown, Play, Clock3, Download, Plus, LockKeyhole, Menu } from "lucide-react";

const styles = ["Blocky 3D", "Simple 3D", "Cute Cartoon", "Low Poly"];
const examples = [
  { title: "Petualangan di desa", prompt: "Buat animasi 3D blocky tentang seorang anak yang berlari melewati desa, menyapa warga, lalu mengejar layangan yang terbang." },
  { title: "Balapan lucu", prompt: "Dua karakter hewan mengendarai mobil kecil di jalan kota, melewati pepohonan dan penonton yang bersorak." },
  { title: "Misteri hutan", prompt: "Sekelompok teman menjelajahi hutan blocky, menemukan gua bercahaya, dan seekor makhluk lucu muncul dari balik pohon." },
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Blocky 3D");
  const [ratio, setRatio] = useState("9:16");
  const [duration, setDuration] = useState("15 detik");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  async function generate() {
    if (prompt.trim().length < 12) { setNotice("Prompt minimal 12 karakter."); return; }
    setBusy(true); setNotice("Memeriksa kesiapan mesin generasi...");
    try {
      const response = await fetch("/api/generations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          style: style === "Blocky 3D" ? "blocky-3d" : style === "Simple 3D" ? "simple-3d" : style === "Cute Cartoon" ? "cute-cartoon" : "low-poly",
          aspectRatio: ratio,
          durationSeconds: Number.parseInt(duration, 10),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setNotice(result.message || "Generate belum tersedia.");
        return;
      }
      setNotice("Pekerjaan diterima: " + result.job.id);
    } catch {
      setNotice("Tidak bisa menghubungi server. Periksa koneksi lalu coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark"><Box size={21}/></span><span>Buat<span className="green">Animasi</span><small>3D STORY GENERATOR</small></span></a>
      <div className="side-label">WORKSPACE</div>
      <a className="nav active" href="#"><WandSparkles size={17}/> Buat animasi</a>
      <a className="nav" href="#how"><Film size={17}/> Cara kerja</a>
      <div className="side-bottom"><div className="credit-card"><div className="credit-title">KREDIT GENERATE</div><div className="credit-number">5 <span>/ 5</span></div><div className="credit-caption">Paket Free · demo tampilan</div><div className="credit-track"><i/></div></div><div className="profile"><div className="avatar">Z</div><div><b>Guest User</b><small>Free plan</small></div><ChevronDown size={15}/></div></div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="mobile-brand"><Menu size={19}/> Buat<span className="green">Animasi</span></div><div className="top-right"><span className="status-dot"/> GENERATION STUDIO <button className="signin">Masuk / Daftar</button></div></header>
      <div className="content">
        <div className="eyebrow"><span/> AI-POWERED 3D STORYTELLING</div>
        <h1>Ubah imajinasimu<br/><span className="green">menjadi animasi 3D.</span></h1>
        <p className="intro">Ceritakan adegan yang ada di pikiranmu. BuatAnimasi merancang karakter, dunia, aksi, dan kamera menjadi satu video.</p>
        <div className="generator-grid">
          <section className="panel prompt-panel">
            <div className="panel-head"><div><span className="step">01</span><b>CERITAKAN ANIMASIMU</b></div><span className="tiny-tag">TEXT TO ANIMATION</span></div>
            <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Contoh: Buat animasi blocky 3D tentang seekor kucing yang mengendarai sepeda melewati kota kecil. Ada NPC berjalan, mobil melintas, burung terbang, dan kamera mengikuti dari samping..."/>
            <div className="prompt-foot"><span>{prompt.length} karakter</span><button className="sample" onClick={()=>setPrompt(examples[0].prompt)}>Coba contoh prompt ↗</button></div>
            <div className="divider"/>
            <div className="panel-head"><div><span className="step">02</span><b>ATUR GAYA VIDEO</b></div></div>
            <div className="field-label">GAYA VISUAL</div><div className="style-options">{styles.map(s=><button key={s} onClick={()=>setStyle(s)} className={style===s?"choice selected":"choice"}>{s}</button>)}</div>
            <div className="settings-row"><div><div className="field-label">RASIO VIDEO</div><div className="segmented">{["9:16","16:9","1:1"].map(v=><button className={ratio===v?"on":""} onClick={()=>setRatio(v)} key={v}>{v}</button>)}</div></div><div><div className="field-label">DURASI TARGET</div><div className="segmented">{["10 detik","15 detik","30 detik"].map(v=><button className={duration===v?"on":""} onClick={()=>setDuration(v)} key={v}>{v}</button>)}</div></div></div>
            <button className="generate" onClick={generate} disabled={busy}><Sparkles size={18}/>{busy?"Menyiapkan...":"Generate animasi"}<span>→</span></button>
            {notice && <div className="notice">{notice}</div>}
            <p className="fineprint"><LockKeyhole size={12}/> Kredit hanya digunakan saat mesin generasi benar-benar memulai pekerjaan.</p>
          </section>
          <aside className="right-column">
            <section className="preview panel"><div className="preview-top"><b>PREVIEW STUDIO</b><span className="live"><i/> READY</span></div><div className="preview-scene"><div className="scene-sun"/><div className="scene-cloud cloud-a"/><div className="scene-cloud cloud-b"/><div className="scene-hill hill-a"/><div className="scene-hill hill-b"/><div className="block-house"><i/><b/></div><div className="block-tree tree-a"><i/><b/></div><div className="block-tree tree-b"><i/><b/></div><div className="block-person"><i/><b/><em/></div><div className="scene-road"/><div className="road-line"/></div><div className="preview-caption"><span><Box size={14}/> BLOCKY WORLD PREVIEW</span><span>DEMO SCENE</span></div><div className="preview-bottom"><div><b>Scene preview</b><small>Contoh tampilan gaya visual, bukan hasil generate.</small></div><button aria-label="Preview"><Play size={16}/></button></div></section>
            <section className="panel output-panel"><div className="panel-head"><div><span className="step">03</span><b>OUTPUT VIDEO</b></div></div><div className="output-empty"><div className="output-icon"><Film size={22}/></div><b>Belum ada animasi</b><span>Hasil video akan muncul di sini setelah mesin AI terhubung.</span></div><div className="output-meta"><span><Clock3 size={13}/> {duration}</span><span><Download size={13}/> MP4</span></div></section>
          </aside>
        </div>
        <section className="examples" id="how"><div className="examples-head"><div><div className="field-label">MULAI DARI IDE</div><h2>Butuh inspirasi?</h2></div><span>PILIH CONTOH PROMPT <Plus size={13}/></span></div><div className="example-list">{examples.map((e,i)=><button className="example" key={e.title} onClick={()=>setPrompt(e.prompt)}><span className="example-no">0{i+1}</span><span><b>{e.title}</b><small>{e.prompt}</small></span><span className="arrow">↗</span></button>)}</div></section>
        <footer>BUATANIMASI <span>·</span> AI 3D CARTOON GENERATOR <span className="footer-right">BUILT FOR STORIES</span></footer>
      </div>
    </section>
  </main>;
}
