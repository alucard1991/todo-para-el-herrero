"use client";

import { FormEvent, useMemo, useState } from "react";
import Image from "next/image";

const phone = "523789061570";
const wa = (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const categories = [
  { icon: "⚡", name: "Generadores", text: "Energía para taller, obra y respaldo.", accent: "01" },
  { icon: "✦", name: "Soldadura", text: "Soldadoras, caretas y accesorios.", accent: "02" },
  { icon: "⌁", name: "Herramienta eléctrica", text: "Corte, perforación y acabado.", accent: "03" },
  { icon: "▰", name: "Acero y perfiles", text: "Material para tus proyectos.", accent: "04" },
  { icon: "◉", name: "Consumibles", text: "Discos, electrodos y repuestos.", accent: "05" },
  { icon: "⬡", name: "Pinturas", text: "Recubrimientos y anticorrosivos.", accent: "06" },
];

const products = [
  { sku: "GEN-001", name: "Generador portátil 3,500 W", category: "Generadores", brand: "Truper", price: "$12,999", tag: "Más vendido", art: "generator" },
  { sku: "SOL-001", name: "Soldadora inversora 200 A", category: "Soldadura", brand: "Infra", price: "$6,499", tag: "Destacado", art: "welder" },
  { sku: "COR-001", name: "Esmeril angular 4½ pulg.", category: "Herramienta eléctrica", brand: "DeWalt", price: "$2,199", tag: "En existencia", art: "grinder" },
  { sku: "ACE-001", name: "Perfil PTR 2 × 2 pulg.", category: "Acero y perfiles", brand: "Proveedor local", price: "Cotizar", tag: "Por medida", art: "steel" },
  { sku: "JAR-001", name: "Desbrozadora a gasolina 43 cc", category: "Jardinería", brand: "Truper", price: "$4,299", tag: "En existencia", art: "trimmer" },
  { sku: "PIN-001", name: "Esmalte anticorrosivo 4 L", category: "Pinturas", brand: "Comex", price: "$799", tag: "En existencia", art: "paint" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const filtered = useMemo(() => products.filter(p => {
    const text = `${p.name} ${p.category} ${p.brand}`.toLowerCase();
    return (!search || text.includes(search.toLowerCase())) && (category === "Todos" || p.category === category);
  }), [search, category]);

  function submitQuote(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = `Hola Todo Para El Herrero. Soy ${data.get("name")}. Necesito cotizar: ${data.get("request")}. Mi teléfono es ${data.get("phone")}.`;
    setSent(true);
    window.open(wa(message), "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <aside className="demo-banner" aria-label="Aviso de sitio demostrativo">
        <strong>Sitio demostrativo</strong>
        <span>Productos, precios y existencias pendientes de confirmación.</span>
      </aside>
      <div className="utility">
        <div className="shell utility-inner"><span>⌖ Acatic, Jalisco</span><span>☎ +52 378 906 1570</span><span>◷ Lun–Sáb · 8:00–18:00</span><span className="utility-note">Negocio local familiar</span></div>
      </div>
      <header className="header">
        <div className="shell nav-wrap">
          <a className="brand" href="#inicio" aria-label="Todo Para El Herrero, inicio"><Image src="/logo.jpg" alt="Todo Para El Herrero" width={82} height={82} priority /></a>
          <button className="menu" onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen} aria-label="Abrir menú">{menuOpen ? "×" : "☰"}</button>
          <nav className={menuOpen ? "nav open" : "nav"} aria-label="Navegación principal">
            {["Inicio","Productos","Servicios","Nosotros","Contacto"].map(item => <a key={item} onClick={() => setMenuOpen(false)} href={`#${item.toLowerCase()}`}>{item}</a>)}
          </nav>
          <a className="btn btn-small" href={wa("Hola, quiero pedir una cotización.")} target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-photo" />
        <div className="hero-shade" />
        <div className="shell hero-content">
          <div className="eyebrow"><span />Herramientas · Acero · Equipo</div>
          <h1>Todo lo que necesitas para <em>hacer bien el trabajo.</em></h1>
          <p>Generadores, soldadura, acero, pinturas y equipo para taller, obra y hogar. Buen precio, buena variedad y atención cercana en Acatic.</p>
          <div className="hero-actions">
            <a className="btn" href="#productos">Ver productos <span>↓</span></a>
            <a className="btn btn-ghost" href={wa("Hola, necesito cotizar materiales o herramienta.")} target="_blank" rel="noreferrer">Cotizar por WhatsApp</a>
          </div>
          <div className="trust-row"><b>✓ Precios competitivos</b><b>✓ Atención directa</b><b>✓ Venta residencial y comercial</b></div>
        </div>
      </section>

      <section className="categories section shell" aria-labelledby="cat-title">
        <div className="section-heading"><div><p className="kicker">Explora por categoría</p><h2 id="cat-title">Lo que tu proyecto pide</h2></div><p>Encuentra equipo, materiales y consumibles. Confirma disponibilidad antes de visitar.</p></div>
        <div className="category-grid">{categories.map(c => <button key={c.name} className="category-card" onClick={() => {setCategory(c.name); document.querySelector("#productos")?.scrollIntoView({behavior:"smooth"});}}><span className="card-no">{c.accent}</span><span className="cat-icon">{c.icon}</span><strong>{c.name}</strong><small>{c.text}</small><span className="arrow">→</span></button>)}</div>
      </section>

      <section className="catalog section" id="productos">
        <div className="shell">
          <div className="section-heading light"><div><p className="kicker">Catálogo inicial</p><h2>Productos destacados</h2></div><p>Precios ilustrativos sujetos a confirmación. Escríbenos para validar existencia y recibir una cotización.</p></div>
          <div className="catalog-tools">
            <label className="search"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar producto, categoría o marca…" /></label>
            <select aria-label="Filtrar por categoría" value={category} onChange={e => setCategory(e.target.value)}><option>Todos</option>{[...new Set(products.map(p => p.category))].map(c => <option key={c}>{c}</option>)}</select>
          </div>
          <div className="product-grid">{filtered.map(p => <article className="product" key={p.sku}>
            <div className={`product-art ${p.art}`}><span>{p.category.slice(0,3).toUpperCase()}</span></div>
            <div className="product-body"><div className="product-meta"><span>{p.brand}</span><b>{p.tag}</b></div><h3>{p.name}</h3><p>{p.category} · SKU {p.sku}</p><div className="product-bottom"><strong>{p.price}</strong><a href={wa(`Hola, quiero confirmar precio y disponibilidad de ${p.name} (${p.sku}).`)} target="_blank" rel="noreferrer" aria-label={`Cotizar ${p.name}`}>Cotizar →</a></div></div>
          </article>)}</div>
          {!filtered.length && <p className="no-results">No encontramos ese producto. Intenta otra búsqueda o pregúntanos por WhatsApp.</p>}
          <p className="data-note">* Catálogo demostrativo. Los datos finales se cargarán desde el inventario confirmado del negocio.</p>
        </div>
      </section>

      <section className="service section" id="servicios">
        <div className="shell service-grid"><div className="scrap-visual"><span>AL</span><b>13</b><small>ALUMINIO</small></div><div><p className="kicker">Servicio en tienda</p><h2>¿Tienes aluminio para vender?</h2><p>Recibimos aluminio para reciclaje. Tráelo a la tienda para una evaluación de acuerdo con su tipo, limpieza y peso.</p><div className="service-points"><span>✓ Evaluación en tienda</span><span>✓ Atención directa</span><span>✓ Precio según material</span></div><a className="btn" href={wa("Hola, quiero información sobre la recepción de aluminio para reciclaje.")} target="_blank" rel="noreferrer">Solicitar evaluación</a></div></div>
      </section>

      <section className="about section" id="nosotros"><div className="shell about-grid"><div><p className="kicker">Negocio familiar en crecimiento</p><h2>Más opciones para quienes construyen la región</h2></div><div><p>Todo Para El Herrero nació para ofrecer a herreros, talleres, contratistas y familias de Acatic una mejor combinación de variedad, precio y ubicación.</p><p>Nuestro siguiente paso es acercar el catálogo a municipios y ciudades cercanas, sin perder la atención personal que nos distingue.</p><div className="stats"><div><strong>2.5+</strong><span>años creciendo</span></div><div><strong>8</strong><span>categorías clave</span></div><div><strong>1 a 1</strong><span>atención directa</span></div></div></div></div></section>

      <section className="contact section" id="contacto"><div className="shell contact-grid"><div><p className="kicker">Cuéntanos qué necesitas</p><h2>Cotiza tu próximo proyecto</h2><p>Envíanos el producto, material, medidas o cantidad. Tu solicitud se prepara y se abre directamente en WhatsApp.</p><div className="contact-details"><a href="tel:+523789061570">☎ +52 378 906 1570</a><span>⌖ Calle Gral. Pablo Rodrigues 468, La Españita, 45470 Acatic, Jal.</span><span>◷ Lunes a sábado, 8:00–18:00</span></div></div><form onSubmit={submitQuote}><label>Nombre<input name="name" required placeholder="Tu nombre" /></label><label>Teléfono<input name="phone" required inputMode="tel" placeholder="Tu número" /></label><label>¿Qué necesitas?<textarea name="request" required rows={4} placeholder="Producto, cantidad, medidas o detalles…" /></label><button className="btn" type="submit">Continuar en WhatsApp ↗</button>{sent && <p className="sent">Listo. Tu mensaje se abrió en WhatsApp.</p>}</form></div></section>

      <footer><div className="shell footer-grid"><div className="footer-brand"><Image src="/logo.jpg" alt="" width={100} height={100} /><p>Herramientas, materiales y atención cercana para Acatic y la región.</p></div><div><strong>Explorar</strong><a href="#productos">Productos</a><a href="#servicios">Servicios</a><a href="#nosotros">Nosotros</a></div><div><strong>Visítanos</strong><span>La Españita, Acatic, Jalisco</span><span>Lun–Sáb · 8:00–18:00</span></div><div><strong>Contacto</strong><a href="tel:+523789061570">+52 378 906 1570</a><a href={wa("Hola, quiero más información.")} target="_blank" rel="noreferrer">WhatsApp ↗</a></div></div><div className="shell copyright"><span>© 2026 Todo Para El Herrero</span><span>Precios y existencias sujetos a confirmación.</span></div></footer>
    </main>
  );
}
