"use client";

import { FormEvent, useMemo, useState } from "react";
import Image from "next/image";

const phone = "523789061570";
const wa = (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const categories = [
  { icon: "⚡", name: "Generadores", text: "Energía para taller, obra y respaldo.", accent: "01" },
  { icon: "✦", name: "Soldadura", text: "Soldadoras, caretas y accesorios.", accent: "02" },
  { icon: "⌁", name: "Herramienta eléctrica", text: "Corte, perforación y acabado.", accent: "03" },
  { icon: "▰", name: "Acero y perfiles", text: "Material para proyectos exigentes.", accent: "04" },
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

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;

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
    setSent(true);
    window.open(wa(`Hola Todo Para El Herrero. Soy ${data.get("name")}. Necesito cotizar: ${data.get("request")}. Mi teléfono es ${data.get("phone")}.`), "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <aside className="demo-banner"><strong>Vista previa</strong><span>Catálogo y precios demostrativos · No es el sitio publicado</span></aside>

      <header className="header">
        <div className="shell nav-wrap">
          <a className="brand" href="#inicio" aria-label="Todo Para El Herrero, inicio">
            <Image src="/logo.jpg" alt="Todo Para El Herrero" width={74} height={74} priority />
            <span><b>Todo Para</b><strong>El Herrero</strong></span>
          </a>
          <div className="nav-location"><i />Acatic, Jal. <small>20.7805° N</small></div>
          <button className="menu" onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen} aria-label="Abrir menú">{menuOpen ? "×" : "MENÚ"}</button>
          <nav className={menuOpen ? "nav open" : "nav"} aria-label="Navegación principal">
            {["Inicio", "Productos", "Servicios", "Nosotros", "Contacto"].map((item, i) => <a key={item} onClick={() => setMenuOpen(false)} href={`#${item.toLowerCase()}`}><small>0{i + 1}</small>{item}</a>)}
          </nav>
          <a className="nav-quote" href={wa("Hola, quiero pedir una cotización.")} target="_blank" rel="noreferrer">Cotizar <Arrow diagonal /></a>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-photo" />
        <div className="hero-grid" />
        <div className="shell hero-content">
          <div className="hero-topline"><span>Equipo profesional / Materiales / Servicio</span><span className="availability"><i />Abierto Lun—Sáb</span></div>
          <h1>Hecho para<br /><span>el trabajo</span><br /><em>bien hecho.</em></h1>
          <div className="hero-bottom">
            <p>Herramientas, acero y equipo de alto desempeño para quienes construyen, reparan y hacen que las cosas sucedan.</p>
            <div className="hero-actions">
              <a className="btn" href="#productos">Explorar catálogo <Arrow /></a>
              <a className="text-link" href={wa("Hola, necesito cotizar materiales o herramienta.")} target="_blank" rel="noreferrer">Hablar con un experto <Arrow diagonal /></a>
            </div>
          </div>
          <div className="hero-index"><span>TPH—001</span><span>Acatic / Jalisco / MX</span><span>Desliza para explorar ↓</span></div>
        </div>
      </section>

      <div className="ticker" aria-label="Especialidades"><div>ACERO <i>✦</i> POTENCIA <i>✦</i> PRECISIÓN <i>✦</i> TRABAJO <i>✦</i> RESISTENCIA <i>✦</i> ACERO <i>✦</i> POTENCIA <i>✦</i> PRECISIÓN <i>✦</i></div></div>

      <section className="categories section shell" aria-labelledby="cat-title">
        <div className="section-heading">
          <div className="section-code">[ 01—CATEGORÍAS ]</div>
          <div><p className="kicker">Todo lo que exige tu proyecto</p><h2 id="cat-title">Equipo que<br /><em>responde.</em></h2></div>
          <p>Selección confiable para el taller, la obra y el hogar. Elige una categoría para filtrar el catálogo.</p>
        </div>
        <div className="category-grid">{categories.map(c => <button key={c.name} className="category-card" onClick={() => { setCategory(c.name); document.querySelector("#productos")?.scrollIntoView({ behavior: "smooth" }); }}>
          <span className="card-no">/{c.accent}</span><span className="cat-icon">{c.icon}</span><strong>{c.name}</strong><small>{c.text}</small><span className="circle-arrow"><Arrow diagonal /></span>
        </button>)}</div>
      </section>

      <section className="catalog section" id="productos">
        <div className="catalog-mark" aria-hidden="true">CATÁLOGO</div>
        <div className="shell catalog-inner">
          <div className="section-heading light">
            <div className="section-code">[ 02—SELECCIÓN ]</div>
            <div><p className="kicker">Listos para trabajar</p><h2>Productos<br /><em>destacados.</em></h2></div>
            <p>Precios ilustrativos sujetos a confirmación. Valida existencias y recibe atención directa por WhatsApp.</p>
          </div>
          <div className="catalog-tools">
            <label className="search"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar producto, categoría o marca" /></label>
            <select aria-label="Filtrar por categoría" value={category} onChange={e => setCategory(e.target.value)}><option>Todos</option>{[...new Set(products.map(p => p.category))].map(c => <option key={c}>{c}</option>)}</select>
            <span className="result-count">{String(filtered.length).padStart(2, "0")} resultados</span>
          </div>
          <div className="product-grid">{filtered.map((p, i) => <article className="product" key={p.sku}>
            <div className={`product-art ${p.art}`}><span className="product-number">0{i + 1}</span><div className="tool-shape"><i /></div><span className="product-status">{p.tag}</span></div>
            <div className="product-body"><div className="product-meta"><span>{p.brand}</span><b>{p.sku}</b></div><h3>{p.name}</h3><p>{p.category}</p><div className="product-bottom"><strong>{p.price}</strong><a href={wa(`Hola, quiero confirmar precio y disponibilidad de ${p.name} (${p.sku}).`)} target="_blank" rel="noreferrer" aria-label={`Cotizar ${p.name}`}>Cotizar <Arrow diagonal /></a></div></div>
          </article>)}</div>
          {!filtered.length && <p className="no-results">No encontramos ese producto. Intenta otra búsqueda o pregúntanos por WhatsApp.</p>}
          <p className="data-note">* Catálogo demostrativo. La información final se sincronizará con el inventario confirmado.</p>
        </div>
      </section>

      <section className="service section" id="servicios">
        <div className="shell service-grid">
          <div className="service-visual"><div className="metal-ring"><span>AL</span><b>13</b><small>26.982</small></div><p>Material recuperable<br />Recurso reutilizable</p></div>
          <div className="service-copy"><div className="section-code">[ 03—SERVICIO ]</div><p className="kicker">Reciclaje responsable</p><h2>Tu aluminio<br />todavía tiene<br /><em>valor.</em></h2><p>Recibimos aluminio para reciclaje. Tráelo a la tienda para una evaluación directa según su tipo, limpieza y peso.</p>
            <div className="service-points"><span><b>01</b> Evaluación en tienda</span><span><b>02</b> Atención directa</span><span><b>03</b> Precio según material</span></div>
            <a className="btn dark" href={wa("Hola, quiero información sobre la recepción de aluminio para reciclaje.")} target="_blank" rel="noreferrer">Solicitar evaluación <Arrow diagonal /></a>
          </div>
        </div>
      </section>

      <section className="about section" id="nosotros"><div className="shell about-grid">
        <div className="about-title"><div className="section-code">[ 04—NOSOTROS ]</div><p className="kicker">Negocio local. Ambición grande.</p><h2>Construimos con<br />la misma fuerza<br /><em>que tú.</em></h2></div>
        <div className="about-copy"><p className="lead">Todo Para El Herrero nació para acercar mejores opciones a quienes construyen la región.</p><p>Atendemos a herreros, talleres, contratistas y familias de Acatic con una combinación simple: variedad, precio justo y atención personal.</p><div className="stats"><div><strong>2.5+</strong><span>Años creciendo</span></div><div><strong>08</strong><span>Categorías clave</span></div><div><strong>1:1</strong><span>Atención directa</span></div></div></div>
      </div></section>

      <section className="contact section" id="contacto"><div className="shell contact-grid">
        <div><div className="section-code">[ 05—CONTACTO ]</div><p className="kicker">Hagamos que suceda</p><h2>¿Qué vas a<br /><em>construir?</em></h2><p>Comparte el producto, material, medidas o cantidad. Preparamos tu solicitud y continuamos directamente por WhatsApp.</p><div className="contact-details"><a href="tel:+523789061570">+52 378 906 1570 <Arrow diagonal /></a><span>Calle Gral. Pablo Rodrigues 468<br />La Españita, 45470 Acatic, Jal.</span><span>Lunes—Sábado / 8:00—18:00</span></div></div>
        <form onSubmit={submitQuote}><div className="form-head"><span>Solicitud de cotización</span><b>TPH / FORM—01</b></div><label><span>01 / Nombre</span><input name="name" required placeholder="Escribe tu nombre" /></label><label><span>02 / Teléfono</span><input name="phone" required inputMode="tel" placeholder="Tu número de contacto" /></label><label><span>03 / ¿Qué necesitas?</span><textarea name="request" required rows={4} placeholder="Producto, cantidad, medidas o detalles" /></label><button className="btn" type="submit">Continuar en WhatsApp <Arrow diagonal /></button>{sent && <p className="sent">Listo. Tu mensaje se abrió en WhatsApp.</p>}</form>
      </div></section>

      <footer><div className="shell footer-top"><a className="footer-logo" href="#inicio"><Image src="/logo.jpg" alt="Todo Para El Herrero" width={86} height={86} /><span>Todo Para<br /><b>El Herrero</b></span></a><p>Equipo y materiales para<br />hacer bien el trabajo.</p><a className="back-top" href="#inicio">Volver arriba ↑</a></div><div className="shell footer-grid"><div><strong>Mapa</strong><a href="#productos">Productos</a><a href="#servicios">Servicios</a><a href="#nosotros">Nosotros</a></div><div><strong>Ubicación</strong><span>La Españita<br />Acatic, Jalisco</span></div><div><strong>Contacto</strong><a href="tel:+523789061570">+52 378 906 1570</a><a href={wa("Hola, quiero más información.")} target="_blank" rel="noreferrer">WhatsApp ↗</a></div><div className="footer-stamp"><span>FUERZA</span><span>PRECISIÓN</span><span>TRABAJO</span></div></div><div className="shell copyright"><span>© 2026 Todo Para El Herrero</span><span>Sitio demostrativo / Acatic, MX</span><span>Precios y existencias sujetos a confirmación</span></div></footer>
    </main>
  );
}
