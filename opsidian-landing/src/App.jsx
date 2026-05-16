import { useState, useEffect, useRef } from "react";

const CONTACT_EMAIL = "fesoto0392@gmail.com";

function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <path d="M40 8 A32 32 0 0 1 72 40" stroke="#2563EB" strokeWidth="7" strokeLinecap="round"/>
      <path d="M72 40 A32 32 0 0 1 40 72" stroke="#2563EB" strokeWidth="7" strokeLinecap="round"/>
      <path d="M40 72 A32 32 0 0 1 8 40" stroke="#7C3AED" strokeWidth="7" strokeLinecap="round"/>
      <path d="M8 40 A32 32 0 0 1 40 8" stroke="#7C3AED" strokeWidth="7" strokeLinecap="round"/>
      <circle cx="40" cy="40" r="7" fill="#2563EB"/>
      <circle cx="40" cy="40" r="3" fill="#060810"/>
    </svg>
  );
}

function Particles() {
  const particles = [
    { size:3, top:"8%",  left:"6%",  color:"#2563EB", anim:"float1 10s ease-in-out infinite",    op:0.5 },
    { size:2, top:"18%", left:"92%", color:"#7C3AED", anim:"float2 12s ease-in-out infinite",    op:0.4 },
    { size:4, top:"65%", left:"4%",  color:"#2563EB", anim:"float3 14s ease-in-out infinite",    op:0.3 },
    { size:2, top:"80%", left:"94%", color:"#7C3AED", anim:"float1 11s ease-in-out infinite 2s", op:0.5 },
    { size:3, top:"40%", left:"97%", color:"#2563EB", anim:"float2 15s ease-in-out infinite 1s", op:0.3 },
    { size:2, top:"90%", left:"28%", color:"#7C3AED", anim:"float3 13s ease-in-out infinite 3s", op:0.4 },
    { size:4, top:"5%",  left:"50%", color:"#2563EB", anim:"float1 16s ease-in-out infinite 4s", op:0.2 },
    { size:2, top:"55%", left:"2%",  color:"#7C3AED", anim:"float2 11s ease-in-out infinite 2s", op:0.4 },
  ];
  return (
    <>
      {particles.map((p, i) => (
        <div key={i} style={{ position:"fixed", borderRadius:"50%", width:p.size, height:p.size, top:p.top, left:p.left, background:p.color, opacity:p.op, animation:p.anim, pointerEvents:"none", zIndex:0, boxShadow:`0 0 ${p.size*4}px ${p.color}` }} />
      ))}
    </>
  );
}

const MODULOS = [
  { icon:"📋", titulo:"Novedades operativas", desc:"Registro digital de eventos por turno con categorías, resolución y auditoría automática en tiempo real." },
  { icon:"📷", titulo:"Gestión de cámaras", desc:"Inventario completo con GPS, estado operativo, relevamiento de turno y reporte de fallas automático." },
  { icon:"📹", titulo:"CCTV en vivo", desc:"Visualización de streams de cámaras IP directamente en la plataforma, con pantalla completa y multi-cámara." },
  { icon:"📊", titulo:"Reportes automáticos", desc:"Reporte de turno generado automáticamente. Historial por día, semana y métricas de incidencias." },
  { icon:"🗺", titulo:"Mapa operativo", desc:"Visualización geográfica de eventos activos y cerrados con gestión directa desde el mapa." },
  { icon:"📖", titulo:"Bitácora completa", desc:"Registro inmutable de todas las acciones del sistema con filtros avanzados y exportación." },
];

const INDUSTRIAS = [
  { icon:"🏭", titulo:"Plantas industriales y refinerías", desc:"Control 24/7 con novedades por sector, cámaras distribuidas y reportes por turno." },
  { icon:"⛽", titulo:"Redes de estaciones de servicio", desc:"Gestión centralizada de múltiples sucursales con supervisión remota." },
  { icon:"🚢", titulo:"Puertos y terminales", desc:"Registro de movimientos, control de acceso vehicular e incidencias en tiempo real." },
  { icon:"🏢", titulo:"Centros logísticos", desc:"Bitácora digital, guardias por turno y reportes automáticos para clientes." },
];

const PLANES = [
  {
    nombre:"Básico", badge:"STARTER", precio:"A consultar", sub:"Hasta 5 usuarios · 1 sede",
    features:["Novedades operativas","Gestión de cámaras","Reporte de turno","Bitácora básica","PWA mobile"],
    destacado: false,
  },
  {
    nombre:"Professional", badge:"MÁS POPULAR", precio:"A consultar", sub:"Hasta 20 usuarios · Multisede",
    features:["Todo lo del Básico","CCTV en vivo","Mapa operativo","Métricas avanzadas","Personalización de marca","Soporte prioritario"],
    destacado: true,
  },
  {
    nombre:"Enterprise", badge:"ENTERPRISE", precio:"A medida", sub:"Usuarios ilimitados · Multi-tenant",
    features:["Todo lo del Pro","Multi-tenant ilimitado","Integraciones a medida","SLA garantizado","Onboarding dedicado","Acceso API"],
    destacado: false,
  },
];

function ContactForm() {
  const [form, setForm] = useState({ nombre:"", empresa:"", email:"", mensaje:"" });
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setEnviando(true);
    await new Promise(r => setTimeout(r, 1200));
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=Consulta de ${form.empresa} — Opsidian&body=Nombre: ${form.nombre}%0AEmpresa: ${form.empresa}%0AEmail: ${form.email}%0A%0A${form.mensaje}`;
    setEnviado(true);
    setEnviando(false);
  }

  if (enviado) return (
    <div style={{ textAlign:"center", padding:"48px 24px" }}>
      <div style={{ fontSize:"48px", marginBottom:"16px" }}>✅</div>
      <h3 style={{ color:"#e2e8f0", marginBottom:"8px", fontSize:"20px" }}>¡Mensaje enviado!</h3>
      <p style={{ color:"#64748b" }}>Te contactamos en menos de 24 horas.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
        <div>
          <label style={{ display:"block", fontFamily:"'DM Mono',monospace", fontSize:"10px", color:"#64748b", letterSpacing:"0.12em", marginBottom:"6px" }}>NOMBRE</label>
          <input required value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})} placeholder="Tu nombre" style={{ width:"100%", background:"rgba(255,255,255,0.04)", border:"1px solid #1e2330", borderRadius:"8px", padding:"10px 14px", color:"#e2e8f0", fontSize:"14px", outline:"none", boxSizing:"border-box" }} />
        </div>
        <div>
          <label style={{ display:"block", fontFamily:"'DM Mono',monospace", fontSize:"10px", color:"#64748b", letterSpacing:"0.12em", marginBottom:"6px" }}>EMPRESA</label>
          <input required value={form.empresa} onChange={e=>setForm({...form,empresa:e.target.value})} placeholder="Nombre de la empresa" style={{ width:"100%", background:"rgba(255,255,255,0.04)", border:"1px solid #1e2330", borderRadius:"8px", padding:"10px 14px", color:"#e2e8f0", fontSize:"14px", outline:"none", boxSizing:"border-box" }} />
        </div>
      </div>
      <div>
        <label style={{ display:"block", fontFamily:"'DM Mono',monospace", fontSize:"10px", color:"#64748b", letterSpacing:"0.12em", marginBottom:"6px" }}>EMAIL</label>
        <input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="email@empresa.com" style={{ width:"100%", background:"rgba(255,255,255,0.04)", border:"1px solid #1e2330", borderRadius:"8px", padding:"10px 14px", color:"#e2e8f0", fontSize:"14px", outline:"none", boxSizing:"border-box" }} />
      </div>
      <div>
        <label style={{ display:"block", fontFamily:"'DM Mono',monospace", fontSize:"10px", color:"#64748b", letterSpacing:"0.12em", marginBottom:"6px" }}>MENSAJE</label>
        <textarea required rows={4} value={form.mensaje} onChange={e=>setForm({...form,mensaje:e.target.value})} placeholder="Contanos sobre tu operación y cuántos usuarios necesitás..." style={{ width:"100%", background:"rgba(255,255,255,0.04)", border:"1px solid #1e2330", borderRadius:"8px", padding:"10px 14px", color:"#e2e8f0", fontSize:"14px", outline:"none", resize:"vertical", boxSizing:"border-box" }} />
      </div>
      <button type="submit" disabled={enviando} style={{ background:"linear-gradient(135deg,#2563EB,#7C3AED)", color:"#fff", border:"none", borderRadius:"10px", padding:"13px", fontSize:"14px", fontWeight:700, cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif" }}>
        {enviando ? "Enviando..." : "Solicitar demo gratuita →"}
      </button>
    </form>
  );
}

export default function App() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
    setMenuAbierto(false);
  }

  return (
    <div style={{ background:"#060810", color:"#e2e8f0", fontFamily:"'Space Grotesk',sans-serif", minHeight:"100vh", overflowX:"hidden" }}>
      <style>{`
        @keyframes float1 { 0%,100%{transform:translate(0,0)} 33%{transform:translate(16px,-20px)} 66%{transform:translate(-10px,14px)} }
        @keyframes float2 { 0%,100%{transform:translate(0,0)} 33%{transform:translate(-18px,16px)} 66%{transform:translate(12px,-16px)} }
        @keyframes float3 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(20px,18px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:none} }
        @keyframes gridPulse { 0%,100%{opacity:0.03} 50%{opacity:0.07} }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        * { box-sizing: border-box; }
        input::placeholder, textarea::placeholder { color: #334155; }
        input:focus, textarea:focus { border-color: #2563EB66 !important; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
        .nav-link { color:#64748b; text-decoration:none; font-size:14px; cursor:pointer; transition:color 0.15s; }
        .nav-link:hover { color:#e2e8f0; }
        .modulo-card { background:#0d0f14; border:1px solid #1e2330; border-radius:14px; padding:24px; transition:border-color 0.2s,transform 0.2s; }
        .modulo-card:hover { border-color:#2563EB44; transform:translateY(-2px); }
        .industria-card { background:#0d0f14; border:1px solid #1e2330; border-radius:14px; padding:20px 24px; display:flex; align-items:flex-start; gap:14px; transition:border-color 0.2s; }
        .industria-card:hover { border-color:#7C3AED44; }
        .plan-card { background:#0d0f14; border:1px solid #1e2330; border-radius:16px; padding:32px; transition:transform 0.2s; }
        .plan-card:hover { transform:translateY(-3px); }
        .plan-card.destacado { border-color:#2563EB; background:#0a0f1a; }
        @media (max-width: 768px) {
          .hero-h1 { font-size: 32px !important; }
          .grid-3 { grid-template-columns: 1fr !important; }
          .grid-2 { grid-template-columns: 1fr !important; }
          .nav-desktop { display: none !important; }
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <Particles />

      {/* Grilla de fondo */}
      <div style={{ position:"fixed", inset:0, backgroundImage:"linear-gradient(rgba(37,99,235,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.05) 1px,transparent 1px)", backgroundSize:"60px 60px", animation:"gridPulse 6s ease-in-out infinite", pointerEvents:"none", zIndex:0 }} />

      {/* NAV */}
      <nav style={{ position:"sticky", top:0, zIndex:100, background:"rgba(6,8,16,0.9)", backdropFilter:"blur(12px)", borderBottom:"1px solid #1e2330", padding:"0 40px", height:"64px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px", cursor:"pointer" }} onClick={() => scrollTo("hero")}>
          <Logo size={28} />
          <span style={{ fontWeight:700, fontSize:"16px", letterSpacing:"0.1em" }}>OPSIDIAN</span>
        </div>
        <div className="nav-desktop" style={{ display:"flex", alignItems:"center", gap:"28px" }}>
          <span className="nav-link" onClick={() => scrollTo("modulos")}>Módulos</span>
          <span className="nav-link" onClick={() => scrollTo("industrias")}>Industrias</span>
          <span className="nav-link" onClick={() => scrollTo("planes")}>Planes</span>
          <span className="nav-link" onClick={() => scrollTo("contacto")}>Contacto</span>
        </div>
        <button onClick={() => scrollTo("contacto")} style={{ background:"linear-gradient(135deg,#2563EB,#7C3AED)", color:"#fff", border:"none", borderRadius:"8px", padding:"9px 20px", fontSize:"13px", fontWeight:700, cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif" }}>
          Solicitar demo
        </button>
      </nav>

      {/* HERO */}
      <section id="hero" style={{ position:"relative", zIndex:1, textAlign:"center", padding:"100px 40px 80px" }}>
        <div style={{ display:"inline-block", background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.3)", color:"#60a5fa", borderRadius:"20px", padding:"5px 16px", fontFamily:"'DM Mono',monospace", fontSize:"11px", letterSpacing:"0.12em", marginBottom:"28px" }}>
          ▸ Plataforma SaaS · Seguridad Operativa
        </div>
        <h1 className="hero-h1" style={{ fontSize:"54px", fontWeight:700, lineHeight:1.12, color:"#f8fafc", marginBottom:"22px", maxWidth:"720px", margin:"0 auto 22px", animation:"fadeUp 0.6s ease" }}>
          Gestión de seguridad privada{" "}
          <span style={{ background:"linear-gradient(135deg,#2563EB,#7C3AED)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
            inteligente y en tiempo real
          </span>
        </h1>
        <p style={{ fontSize:"18px", color:"#94a3b8", maxWidth:"560px", margin:"0 auto 40px", lineHeight:1.7, animation:"fadeUp 0.6s ease 0.1s both" }}>
          Opsidian centraliza novedades, cámaras, reportes y bitácora en una sola plataforma. Multi-tenant, personalizable y disponible como PWA.
        </p>
        <div style={{ display:"flex", gap:"12px", justifyContent:"center", flexWrap:"wrap", animation:"fadeUp 0.6s ease 0.2s both" }}>
          <button onClick={() => scrollTo("contacto")} style={{ background:"linear-gradient(135deg,#2563EB,#7C3AED)", color:"#fff", border:"none", borderRadius:"10px", padding:"14px 30px", fontSize:"15px", fontWeight:700, cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif" }}>
            Solicitar demo gratuita →
          </button>
          <button onClick={() => scrollTo("modulos")} style={{ background:"transparent", border:"1px solid #1e2330", color:"#94a3b8", borderRadius:"10px", padding:"14px 28px", fontSize:"15px", cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif" }}>
            Ver módulos
          </button>
        </div>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"1px", background:"#1e2330", margin:"70px auto 0", maxWidth:"700px", borderRadius:"14px", overflow:"hidden" }}>
          {[
            { val:"100%", label:"Web · Sin instalación" },
            { val:"Multi-tenant", label:"Un sistema, muchos clientes" },
            { val:"PWA", label:"Funciona en el celular" },
          ].map((s,i) => (
            <div key={i} style={{ background:"#0d0f14", padding:"28px 16px", textAlign:"center" }}>
              <strong style={{ display:"block", fontSize:"24px", fontWeight:700, background:"linear-gradient(135deg,#2563EB,#7C3AED)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:"6px" }}>{s.val}</strong>
              <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"11px", color:"#64748b", letterSpacing:"0.06em" }}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MÓDULOS */}
      <section id="modulos" style={{ position:"relative", zIndex:1, padding:"80px 40px" }}>
        <div style={{ marginBottom:"48px" }}>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"11px", color:"#2563EB", letterSpacing:"0.14em", marginBottom:"12px" }}>MÓDULOS</div>
          <h2 style={{ fontSize:"36px", fontWeight:700, color:"#f8fafc", marginBottom:"12px" }}>Todo lo que necesita tu operación</h2>
          <p style={{ fontSize:"16px", color:"#64748b", maxWidth:"480px", lineHeight:1.7 }}>Cada módulo está diseñado para el trabajo real de una empresa de seguridad privada.</p>
        </div>
        <div className="grid-3" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px" }}>
          {MODULOS.map((m,i) => (
            <div key={i} className="modulo-card">
              <div style={{ fontSize:"32px", marginBottom:"16px" }}>{m.icon}</div>
              <h3 style={{ fontSize:"15px", fontWeight:700, color:"#e2e8f0", marginBottom:"8px" }}>{m.titulo}</h3>
              <p style={{ fontSize:"13px", color:"#64748b", lineHeight:1.6, margin:0 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INDUSTRIAS */}
      <section id="industrias" style={{ position:"relative", zIndex:1, padding:"80px 40px", background:"#0d0f14", borderTop:"1px solid #1e2330", borderBottom:"1px solid #1e2330" }}>
        <div style={{ marginBottom:"48px" }}>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"11px", color:"#7C3AED", letterSpacing:"0.14em", marginBottom:"12px" }}>INDUSTRIAS</div>
          <h2 style={{ fontSize:"36px", fontWeight:700, color:"#f8fafc", marginBottom:"12px" }}>¿Para quién es Opsidian?</h2>
          <p style={{ fontSize:"16px", color:"#64748b", maxWidth:"480px", lineHeight:1.7 }}>Diseñado para empresas de seguridad privada que brindan servicios a grandes operaciones industriales y corporativas.</p>
        </div>
        <div className="grid-2" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:"16px" }}>
          {INDUSTRIAS.map((ind,i) => (
            <div key={i} className="industria-card">
              <div style={{ width:"44px", height:"44px", borderRadius:"12px", background:"rgba(124,58,237,0.1)", border:"1px solid rgba(124,58,237,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"22px", flexShrink:0 }}>{ind.icon}</div>
              <div>
                <h3 style={{ fontSize:"14px", fontWeight:700, color:"#e2e8f0", marginBottom:"6px" }}>{ind.titulo}</h3>
                <p style={{ fontSize:"13px", color:"#64748b", lineHeight:1.5, margin:0 }}>{ind.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DIFERENCIAL */}
      <section style={{ position:"relative", zIndex:1, padding:"80px 40px" }}>
        <div style={{ marginBottom:"48px" }}>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"11px", color:"#2563EB", letterSpacing:"0.14em", marginBottom:"12px" }}>POR QUÉ OPSIDIAN</div>
          <h2 style={{ fontSize:"36px", fontWeight:700, color:"#f8fafc", marginBottom:"12px" }}>El diferencial que importa</h2>
        </div>
        <div className="grid-3" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px" }}>
          {[
            { icon:"🏢", titulo:"Multi-tenant nativo", desc:"Una empresa de seguridad puede gestionar 10 clientes distintos desde un solo panel, cada uno con sus colores, logo y datos independientes." },
            { icon:"📱", titulo:"PWA — sin instalación", desc:"El guardia accede desde el celu sin instalar nada. Funciona offline y se puede agregar a la pantalla de inicio como una app nativa." },
            { icon:"🎨", titulo:"Identidad por cliente", desc:"Cada cliente ve su propio logo, colores y nombre. Opsidian aparece de forma discreta como tecnología detrás, no como marca visible." },
          ].map((d,i) => (
            <div key={i} style={{ background:"linear-gradient(135deg,rgba(37,99,235,0.06),rgba(124,58,237,0.06))", border:"1px solid rgba(37,99,235,0.15)", borderRadius:"14px", padding:"28px" }}>
              <div style={{ fontSize:"32px", marginBottom:"16px" }}>{d.icon}</div>
              <h3 style={{ fontSize:"15px", fontWeight:700, color:"#e2e8f0", marginBottom:"8px" }}>{d.titulo}</h3>
              <p style={{ fontSize:"13px", color:"#64748b", lineHeight:1.6, margin:0 }}>{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PLANES */}
      <section id="planes" style={{ position:"relative", zIndex:1, padding:"80px 40px", background:"#0d0f14", borderTop:"1px solid #1e2330", borderBottom:"1px solid #1e2330" }}>
        <div style={{ marginBottom:"48px" }}>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"11px", color:"#2563EB", letterSpacing:"0.14em", marginBottom:"12px" }}>PLANES</div>
          <h2 style={{ fontSize:"36px", fontWeight:700, color:"#f8fafc", marginBottom:"12px" }}>Precios por cliente</h2>
          <p style={{ fontSize:"16px", color:"#64748b", maxWidth:"480px", lineHeight:1.7 }}>Cada empresa que gestionás es un tenant independiente con su propia configuración y datos.</p>
        </div>
        <div className="grid-3" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px" }}>
          {PLANES.map((p,i) => (
            <div key={i} className={`plan-card ${p.destacado?"destacado":""}`}>
              <div style={{ display:"inline-block", background:p.destacado?"rgba(37,99,235,0.15)":"rgba(255,255,255,0.05)", color:p.destacado?"#60a5fa":"#64748b", borderRadius:"20px", padding:"3px 12px", fontFamily:"'DM Mono',monospace", fontSize:"10px", letterSpacing:"0.1em", marginBottom:"16px" }}>{p.badge}</div>
              <h3 style={{ fontSize:"20px", fontWeight:700, color:"#e2e8f0", marginBottom:"6px" }}>{p.nombre}</h3>
              <div style={{ fontSize:"28px", fontWeight:700, color:"#f8fafc", marginBottom:"4px" }}>{p.precio}</div>
              <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"11px", color:"#64748b", marginBottom:"24px" }}>{p.sub}</div>
              <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:"10px", marginBottom:"28px", padding:0 }}>
                {p.features.map((f,j) => (
                  <li key={j} style={{ fontSize:"13px", color:"#94a3b8", display:"flex", alignItems:"center", gap:"8px" }}>
                    <span style={{ color:"#2563EB", fontWeight:700 }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => scrollTo("contacto")} style={{ width:"100%", background:p.destacado?"linear-gradient(135deg,#2563EB,#7C3AED)":"#1e2330", border:"none", color:p.destacado?"#fff":"#94a3b8", borderRadius:"8px", padding:"11px", fontSize:"13px", fontWeight:700, cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif" }}>
                {p.destacado ? "Solicitar demo →" : "Consultar precio →"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" style={{ position:"relative", zIndex:1, padding:"80px 40px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"60px", maxWidth:"1000px", margin:"0 auto", alignItems:"start" }} className="grid-2">
          <div>
            <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"11px", color:"#2563EB", letterSpacing:"0.14em", marginBottom:"12px" }}>CONTACTO</div>
            <h2 style={{ fontSize:"36px", fontWeight:700, color:"#f8fafc", marginBottom:"16px" }}>¿Listo para digitalizar tu operación?</h2>
            <p style={{ fontSize:"16px", color:"#64748b", lineHeight:1.7, marginBottom:"32px" }}>Pedí una demo gratuita y te mostramos cómo Opsidian se adapta a tu empresa en menos de 24 horas.</p>
            <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
              {[
                { icon:"⚡", texto:"Demo personalizada en 24hs" },
                { icon:"🎨", texto:"Configuramos tu marca y colores" },
                { icon:"👥", texto:"Cargamos tus usuarios y módulos" },
                { icon:"📱", texto:"Capacitación incluida" },
              ].map((item,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:"12px" }}>
                  <div style={{ width:"36px", height:"36px", borderRadius:"8px", background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"16px", flexShrink:0 }}>{item.icon}</div>
                  <span style={{ fontSize:"14px", color:"#94a3b8" }}>{item.texto}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background:"#0d0f14", border:"1px solid #1e2330", borderRadius:"16px", padding:"32px" }}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ position:"relative", zIndex:1, padding:"28px 40px", borderTop:"1px solid #1e2330", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"12px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <Logo size={22} />
          <span style={{ fontWeight:700, fontSize:"14px", letterSpacing:"0.1em" }}>OPSIDIAN</span>
        </div>
        <div style={{ display:"flex", gap:"20px", flexWrap:"wrap" }}>
          {["Módulos","Industrias","Planes","Contacto"].map(l => (
            <span key={l} className="nav-link" onClick={() => scrollTo(l.toLowerCase())} style={{ fontFamily:"'DM Mono',monospace", fontSize:"11px" }}>{l}</span>
          ))}
        </div>
        <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"11px", color:"#334155" }}>© 2026 Opsidian · Todos los derechos reservados</span>
      </footer>
    </div>
  );
}
