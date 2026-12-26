import { useMemo, useState } from 'react'

type Area = {
  id: string
  name: string
  description: string
  count: string
  symbol: string
  tone: string
}

type Equipment = {
  id: string
  title: string
  area: string
  description: string
  status: string
  tone: string
  symbol: string
}

const areas: Area[] = [
  { id: 'microscopia', name: 'Microscopía', description: 'Microscopios, óptica y técnicas de observación.', count: '06 recursos previstos', symbol: '⌕', tone: 'teal' },
  { id: 'hematologia', name: 'Hematología', description: 'Células sanguíneas y analizadores hematológicos.', count: '08 recursos previstos', symbol: '◉', tone: 'coral' },
  { id: 'bioquimica', name: 'Bioquímica clínica', description: 'Equipos, reactivos y análisis bioquímicos.', count: '07 recursos previstos', symbol: '⚗', tone: 'violet' },
  { id: 'microbiologia', name: 'Microbiología', description: 'Cultivos, microorganismos y diagnóstico.', count: '09 recursos previstos', symbol: '✣', tone: 'green' },
  { id: 'inmunologia', name: 'Inmunología', description: 'Respuesta inmune y pruebas inmunológicas.', count: '05 recursos previstos', symbol: '⌁', tone: 'blue' },
  { id: 'uroanalisis', name: 'Uroanálisis', description: 'Evaluación física, química y microscópica.', count: '04 recursos previstos', symbol: '◌', tone: 'amber' },
]

const equipment: Equipment[] = [
  { id: 'microscopio-optico', title: 'Microscopio óptico', area: 'Microscopía', description: 'Explora sus sistemas óptico y mecánico, e identifica cada uno de sus componentes.', status: 'Primer módulo', tone: 'teal', symbol: '⌕' },
  { id: 'analizador-hematologico', title: 'Analizador hematológico', area: 'Hematología', description: 'Conoce los principios generales de un analizador automatizado.', status: 'En preparación', tone: 'coral', symbol: '◉' },
  { id: 'centrifuga', title: 'Centrífuga', area: 'Equipamiento general', description: 'Comprende la separación de componentes mediante fuerza centrífuga.', status: 'Próximamente', tone: 'violet', symbol: '◍' },
]

function MicroscopeDrawing() {
  return (
    <svg className="microscope-drawing" viewBox="0 0 420 360" role="img" aria-label="Ilustración de un microscopio óptico">
      <defs>
        <linearGradient id="scope-metal" x1="0" x2="1"><stop stopColor="#7895aa"/><stop offset=".5" stopColor="#eef6fa"/><stop offset="1" stopColor="#819db2"/></linearGradient>
        <linearGradient id="scope-base" x1="0" x2="1"><stop stopColor="#17354e"/><stop offset="1" stopColor="#416d86"/></linearGradient>
        <filter id="scope-shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="13" stdDeviation="10" floodColor="#061b2c" floodOpacity=".25"/></filter>
      </defs>
      <ellipse cx="216" cy="325" rx="126" ry="15" fill="#69a6b7" opacity=".23"/>
      <g filter="url(#scope-shadow)">
        <path d="M93 294c8-22 27-33 55-35l120 1c33 3 56 16 66 39l-8 13H87z" fill="url(#scope-base)"/>
        <path d="M145 270c7-28 15-57 29-80 15-25 34-40 61-48l18 24c-20 11-34 26-43 47-8 19-14 41-17 65z" fill="url(#scope-metal)" stroke="#7897ad" strokeWidth="3"/>
        <path d="M197 195c18-20 37-31 60-39l18 23c-19 12-30 23-39 41l-36-3z" fill="#b6ccda"/>
        <path d="M248 54c25 2 48 13 64 33l-22 23c-11-12-25-18-42-19z" fill="url(#scope-metal)" stroke="#7897ad" strokeWidth="3"/>
        <path d="m281 95-49 67" stroke="#dbe8f0" strokeWidth="30" strokeLinecap="round"/>
        <path d="m281 95-49 67" stroke="#718fa6" strokeWidth="3" strokeLinecap="round"/>
        <path d="m226 156 28 20-20 25-29-20z" fill="url(#scope-metal)" stroke="#7897ad" strokeWidth="3"/>
        <path d="m204 178 42 27-9 13-44-25z" fill="#34566f"/>
        <path d="m193 210-27 27" stroke="#6b879c" strokeWidth="12" strokeLinecap="round"/>
        <path d="M165 238h65" stroke="#d4e4ed" strokeWidth="12" strokeLinecap="round"/>
        <path d="M178 250h43v13h-43z" fill="url(#scope-metal)" stroke="#718fa6" strokeWidth="2"/>
        <path d="M168 264h65l-8 16h-49z" fill="#d9e7ef" stroke="#819caf" strokeWidth="2"/>
        <path d="M154 282h93" stroke="#dceaf1" strokeWidth="10" strokeLinecap="round"/>
        <circle cx="147" cy="251" r="14" fill="#41647b" stroke="#c2d7e4" strokeWidth="4"/>
        <path d="M280 100 301 77" stroke="#7895aa" strokeWidth="7" strokeLinecap="round"/>
        <path d="m298 65 28-28" stroke="#b8ccda" strokeWidth="18" strokeLinecap="round"/>
        <path d="m312 52 23-22" stroke="#edf5fa" strokeWidth="22" strokeLinecap="round"/>
      </g>
      <g stroke="#43d0c7" strokeWidth="2" fill="none" strokeDasharray="3 5">
        <path d="M320 67h51l19-20"/><path d="M258 178h112l19 21"/><path d="M235 272h136l17 19"/>
      </g>
      <g fill="#7ce2d9" fontSize="10" fontWeight="700" letterSpacing="1"><text x="352" y="39">OCULAR</text><text x="358" y="214">OBJETIVOS</text><text x="358" y="316">PLATINA</text></g>
    </svg>
  )
}

export default function App() {
  const [tab, setTab] = useState<'inicio' | 'catalogo' | 'favoritos'>('inicio')
  const [activeArea, setActiveArea] = useState('Todas')
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState<string[]>(['microscopio-optico'])
  const [selected, setSelected] = useState<Equipment | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const visibleEquipment = useMemo(() => equipment.filter((item) => {
    const term = search.trim().toLowerCase()
    const matchesSearch = !term || `${item.title} ${item.area} ${item.description}`.toLowerCase().includes(term)
    const matchesArea = activeArea === 'Todas' || item.area.toLowerCase().includes(activeArea.toLowerCase())
    const matchesTab = tab !== 'favoritos' || favorites.includes(item.id)
    return matchesSearch && matchesArea && matchesTab
  }), [search, activeArea, tab, favorites])

  const chooseArea = (area: Area) => {
    setActiveArea(area.name)
    setTab('catalogo')
    setMenuOpen(false)
  }

  const toggleFavorite = (id: string) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  return (
    <div className="atlas-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><i/><i/><i/></div>
          <div><strong>ATLAS</strong><span>LABORATORIO CLÍNICO</span></div>
          <button className="close-menu" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú">×</button>
        </div>
        <div className="workspace"><span className="online-dot"/> Espacio de aprendizaje <b>⌄</b></div>
        <p className="nav-label">MENÚ PRINCIPAL</p>
        <button className={`nav-item ${tab === 'inicio' ? 'active' : ''}`} onClick={() => { setTab('inicio'); setActiveArea('Todas'); setMenuOpen(false) }}><span>⌂</span> Inicio</button>
        <button className={`nav-item ${tab === 'catalogo' ? 'active' : ''}`} onClick={() => { setTab('catalogo'); setActiveArea('Todas'); setMenuOpen(false) }}><span>▦</span> Catálogo</button>
        <button className={`nav-item ${tab === 'favoritos' ? 'active' : ''}`} onClick={() => { setTab('favoritos'); setActiveArea('Todas'); setMenuOpen(false) }}><span>♧</span> Mis favoritos <small>{favorites.length}</small></button>
        <p className="nav-label nav-spaced">ESPECIALIDADES</p>
        {areas.map((area) => <button key={area.id} className="nav-item nav-area" onClick={() => chooseArea(area)}><i className={`area-dot ${area.tone}`}/>{area.name}</button>)}
        <div className="sidebar-bottom">
          <div className="progress-card"><div className="progress-title">✧　TU PROGRESO <b>0%</b></div><div className="progress-line"><i/></div><p>Tu recorrido de aprendizaje comienza aquí.</p><button onClick={() => { setTab('catalogo'); setActiveArea('Todas') }}>Comenzar recorrido →</button></div>
          <div className="profile"><div className="avatar">IP</div><div><strong>Estudiante</strong><span>Tecnología Médica</span></div><b>···</b></div>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="crumb"><button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Abrir menú">☰</button><span>Atlas</span><b>›</b><strong>{tab === 'inicio' ? 'Inicio' : tab === 'catalogo' ? 'Catálogo' : 'Mis favoritos'}</strong></div>
          <div className="topbar-actions">
            <label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar equipos, temas..." /><kbd>/</kbd></label>
            <button className="top-icon" aria-label="Notificaciones">♧<i/></button>
            <div className="top-avatar">IP</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome">
            <div><div className="eyebrow"><i/> PLATAFORMA DE APRENDIZAJE</div><h1>{tab === 'favoritos' ? 'Tu biblioteca personal.' : tab === 'catalogo' ? 'Explora el catálogo.' : 'Aprende. Explora. Descubre.'}</h1><p>{tab === 'favoritos' ? 'Aquí encontrarás los recursos que guardes.' : 'Un espacio para descubrir el fascinante mundo del laboratorio clínico.'}</p></div>
            <div className="class-pill"><span>▤</span><div><b>Tu aula digital</b><small>Conocimiento que se puede explorar</small></div></div>
          </section>

          {tab === 'inicio' && <section className="hero">
            <div className="hero-copy"><div className="hero-kicker"><i/> CONOCIMIENTO EN TRES DIMENSIONES</div><h2>El laboratorio,<br/><em>desde otra perspectiva.</em></h2><p>Explora equipos, reconoce sus componentes y comprende cómo funciona cada instrumento del laboratorio clínico.</p><div className="hero-actions"><button className="primary-button" onClick={() => setTab('catalogo')}>Explorar catálogo <span>→</span></button><button className="ghost-button" onClick={() => setSelected(equipment[0])}>▷　Ver cómo funciona</button></div><div className="hero-foot"><span>✓ Contenido académico</span><span>✓ Modelos interactivos</span></div></div>
            <div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><span className="featured-chip">● MODELO DESTACADO</span><div className="scope-visual"><MicroscopeDrawing/></div><span className="callout callout-one">Sistema óptico</span><span className="callout callout-two">Sistema mecánico</span><div className="featured-caption"><div>⌕</div><span><b>Microscopio óptico</b><small>Equipo de observación</small></span><button onClick={() => setSelected(equipment[0])}>↗</button></div></div>
          </section>}

          {tab !== 'favoritos' && <section className="stats">
            <div><span className="stat-icon blue">▦</span><b>06<small>Áreas de especialidad</small></b></div>
            <div><span className="stat-icon teal">▱</span><b>39<small>Recursos planificados</small></b></div>
            <div><span className="stat-icon purple">◎</span><b>3D<small>Aprendizaje visual</small></b></div>
            <div className="stats-note"><span>✧</span><b>Aprende a tu ritmo<small>Explora cada tema cuando quieras.</small></b></div>
          </section>}

          {tab !== 'favoritos' && <section className="section">
            <div className="section-heading"><div><span className="section-eyebrow">ENCUENTRA TU ÁREA</span><h3>Explora por especialidad</h3><p>Conoce las principales áreas del laboratorio clínico.</p></div><button onClick={() => { setTab('catalogo'); setActiveArea('Todas') }}>Ver todas ↗</button></div>
            <div className="area-grid">{areas.map((area) => <button className="area-card" key={area.id} onClick={() => chooseArea(area)}><span className={`area-symbol ${area.tone}`}>{area.symbol}</span><span className="area-copy"><b>{area.name}</b><small>{area.description}</small></span><span className="area-foot"><small>{area.count}</small><i>↗</i></span></button>)}</div>
          </section>}

          <section className="section equipment-section">
            <div className="section-heading"><div><span className="section-eyebrow">BIBLIOTECA INTERACTIVA</span><h3>{tab === 'favoritos' ? 'Tus favoritos' : activeArea === 'Todas' ? 'Modelos para explorar' : activeArea}</h3><p>{tab === 'favoritos' ? 'Una selección de recursos guardados por ti.' : 'Acércate a los equipos y descubre cómo están compuestos.'}</p></div><button className={activeArea !== 'Todas' ? 'filter-on' : ''} onClick={() => setActiveArea(activeArea === 'Todas' ? 'Microscopía' : 'Todas')}>☷　{activeArea === 'Todas' ? 'Filtrar' : 'Limpiar filtro'}</button></div>
            {visibleEquipment.length ? <div className="equipment-grid">{visibleEquipment.map((item) => <article className="equipment-card" key={item.id}>
              <button className={`equipment-art ${item.tone}`} onClick={() => setSelected(item)}><span className="art-grid"/>{item.id === 'microscopio-optico' ? <MicroscopeDrawing/> : <span className="equipment-symbol">{item.symbol}</span>}<small>{item.area}</small></button>
              <div className="equipment-body"><div className="equipment-top"><span className={`status ${item.tone}`}>● {item.status}</span><button className={favorites.includes(item.id) ? 'saved' : ''} onClick={() => toggleFavorite(item.id)} aria-label="Alternar favorito">♡</button></div><span className="equipment-area">{item.area.toUpperCase()}</span><h4>{item.title}</h4><p>{item.description}</p><button className="open-equipment" onClick={() => setSelected(item)}>Explorar equipo <span>→</span></button></div>
            </article>)}</div> : <div className="empty-state"><b>⌕</b><h3>No encontramos recursos</h3><p>Prueba con otro término o cambia el filtro seleccionado.</p><button onClick={() => { setSearch(''); setActiveArea('Todas'); setTab('catalogo') }}>Limpiar búsqueda</button></div>}
          </section>

          <section className="bottom-banner"><span>✧</span><div><b>Este atlas está en construcción.</b><small>Estamos preparando experiencias 3D y contenido académico para ti.</small></div><strong>VERSIÓN INICIAL</strong></section>
          <footer className="footer"><span>© 2026 Atlas de Laboratorio Clínico</span><span>Hecho para aprender y descubrir　✳</span></footer>
        </div>
      </main>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="detail-modal" onClick={(event) => event.stopPropagation()}><button className="modal-x" onClick={() => setSelected(null)}>×</button><div className={`modal-art ${selected.tone}`}>{selected.id === 'microscopio-optico' ? <MicroscopeDrawing/> : <span>{selected.symbol}</span>}</div><span className="section-eyebrow">{selected.area.toUpperCase()}</span><h2>{selected.title}</h2><p>{selected.description}</p><div className="modal-note">✧　La ficha técnica completa y el modelo 3D interactivo se incorporarán en la siguiente etapa.</div><div className="modal-actions"><button className="primary-button" onClick={() => setSelected(null)}>Entendido</button><button className="outline-button" onClick={() => toggleFavorite(selected.id)}>{favorites.includes(selected.id) ? '♥ Guardado' : '♡ Guardar'}</button></div></section></div>}
    </div>
  )
}
