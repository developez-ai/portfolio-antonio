const proyectos = [
  {
    nombre: 'ReservaLocal',
    estado: 'Producto propio',
    descripcion:
      'App de reservas y citas online para negocios locales: peluquerías, clínicas, fisios, talleres o estética. El cliente elige servicio, profesional, día y hora libre; el negocio gestiona su agenda, bloquea huecos y ve estadísticas de ocupación.',
    detalle: 'Personalizable por negocio con nombre, sector y colores. Demo funcional sin coste de servidor.',
    tags: ['React', 'Vite', 'Reservas online', 'Negocios locales'],
    acento: 'teal',
    enlaces: [
      { texto: 'Ver demo en vivo', url: 'https://developez-ai.github.io/reservalocal/' },
      { texto: 'Código en GitHub', url: 'https://github.com/developez-ai/reservalocal' },
    ],
  },
  {
    nombre: 'Gym Rutinas',
    estado: 'Producto propio',
    descripcion:
      'Aplicación web para gimnasios: rutinas de entrenamiento por atleta, registro de progreso y marcas personales, ranking del gimnasio y módulo de citas de fisioterapia con agenda para el fisio.',
    detalle: 'Roles de administrador, entrenador, atleta y fisio. Marca configurable para cada gimnasio cliente.',
    tags: ['React', 'Supabase', 'PWA', 'Citas fisio'],
    acento: 'amber',
  },
  {
    nombre: 'Demo web — Taberna El Molino',
    estado: 'Demo de práctica',
    descripcion:
      'Página de demostración para un bar de tapas de La Carlota: carta y menú del día, galería, reseñas, ubicación y botón de llamada. Pensada para que un negocio local se vea bien en el móvil.',
    detalle: 'Proyecto de práctica para mostrar cómo quedaría la web de un negocio real de la zona.',
    tags: ['Web local', 'Carta digital', 'Móvil primero'],
    acento: 'coral',
  },
  {
    nombre: 'Demo web — Clínica Dental Hidalgo Roldán',
    estado: 'Demo de práctica',
    descripcion:
      'Página de demostración premium para una clínica dental de próxima apertura: servicios, equipo, primera visita, ubicación y llamada a la acción para pedir cita.',
    detalle: 'Proyecto de práctica orientado a clínicas y negocios de salud que empiezan.',
    tags: ['Web local', 'Salud', 'Captación de citas'],
    acento: 'blue',
  },
  {
    nombre: 'Macro examen ILERNA',
    estado: 'Herramienta de estudio',
    descripcion:
      'Aplicación interactiva de test con más de 600 preguntas de las asignaturas de DAW, por materia o mezcladas, con corrección, penalización por fallos y versión sin conexión para el móvil.',
    detalle: 'Hecha para estudiar en cualquier sitio, también sin internet.',
    tags: ['JavaScript', 'Test interactivo', 'Offline'],
    acento: 'violet',
  },
];

const servicios = [
  {
    titulo: 'Web sencilla para tu negocio',
    texto:
      'Una página clara y rápida con tus servicios, horarios, fotos, ubicación y botón de llamada o WhatsApp. Sin complicaciones y pensada para el móvil.',
  },
  {
    titulo: 'Reservas y citas online',
    texto:
      'Que tus clientes reserven solos a cualquier hora y tú veas la agenda ordenada, con huecos bloqueables y menos llamadas para apuntar citas.',
  },
  {
    titulo: 'Presencia en Google y reseñas',
    texto:
      'Ficha de Google cuidada y sistema sencillo con código QR para que los clientes contentos dejen reseña y te encuentren antes que a la competencia.',
  },
  {
    titulo: 'Mantenimiento y soporte',
    texto:
      'Actualizaciones, cambios de carta u horarios, copias y ayuda técnica cuando algo falla. Un trato cercano, en persona si estás por la zona.',
  },
];

const habilidades = [
  'JavaScript',
  'React',
  'HTML y CSS',
  'Git y GitHub',
  'Supabase',
  'Soporte técnico y helpdesk',
  'Windows y hardware',
  'Redes básicas',
  'Ofimática',
];

export default function App() {
  return (
    <div className="page">
      <header className="nav">
        <a className="brand" href="#inicio" aria-label="Inicio">
          <span className="brand-mark">A</span>
          <span>
            Antonio Lopez Hidalgo
            <small>Desarrollo web · Soporte IT</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Secciones">
          <a href="#proyectos">Proyectos</a>
          <a href="#servicios">Servicios</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a className="nav-cta" href="#contacto">Contacto</a>
        </nav>
      </header>

      <main id="inicio">
        <section className="hero">
          <p className="eyebrow">La Carlota · Córdoba · Trabajo en remoto y en la zona</p>
          <h1>Webs y herramientas digitales para negocios locales, sin complicarte la vida.</h1>
          <p className="hero-text">
            Soy Antonio Jesus Lopez Hidalgo, técnico de sistemas microinformáticos y redes con
            matrícula, y estudiante del Grado Superior de Desarrollo de Aplicaciones Web (DAW).
            Construyo páginas web, sistemas de reservas y aplicaciones sencillas que ayudan a
            negocios de la zona a captar clientes y organizarse mejor.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#proyectos">Ver proyectos</a>
            <a className="button ghost" href="#contacto">Pedir presupuesto sin compromiso</a>
          </div>
          <ul className="hero-facts" aria-label="Datos clave">
            <li><strong>SMR</strong><span>con matrícula de honor</span></li>
            <li><strong>DAW</strong><span>en curso, ILERNA online</span></li>
            <li><strong>React</strong><span>JavaScript y web moderna</span></li>
          </ul>
        </section>

        <section id="proyectos" className="section">
          <div className="section-head">
            <p className="eyebrow">Trabajo propio y demos</p>
            <h2>Proyectos</h2>
            <p>
              Productos que he construido y demos de práctica para negocios de la zona. Las demos
              están etiquetadas como tales: sirven para ver el resultado antes de encargar nada.
            </p>
          </div>
          <div className="grid projects">
            {proyectos.map((p) => (
              <article className={`card project ${p.acento}`} key={p.nombre}>
                <div className="card-top">
                  <h3>{p.nombre}</h3>
                  <span className="badge">{p.estado}</span>
                </div>
                <p>{p.descripcion}</p>
                <p className="detail">{p.detalle}</p>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {p.enlaces && (
                  <div className="card-links">
                    {p.enlaces.map((e) => (
                      <a key={e.url} href={e.url} target="_blank" rel="noreferrer">
                        {e.texto} ↗
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="servicios" className="section alt">
          <div className="section-head">
            <p className="eyebrow">Para negocios de La Carlota y alrededores</p>
            <h2>Servicios</h2>
            <p>
              Empiezo por lo que más falta hace: que te encuentren, que te llamen y que reserven.
              Precios claros desde el principio y sin permanencias raras.
            </p>
          </div>
          <div className="grid services">
            {servicios.map((s, i) => (
              <article className="card service" key={s.titulo}>
                <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="sobre-mi" className="section about">
          <div className="section-head">
            <p className="eyebrow">Sobre mí</p>
            <h2>Técnico informático que está dando el salto al desarrollo web</h2>
          </div>
          <div className="about-grid">
            <div>
              <p>
                Tengo el Grado Medio de Sistemas Microinformáticos y Redes con matrícula y desde
                febrero de 2026 curso online el Grado Superior de DAW en ILERNA. Mi base es el
                soporte técnico —ordenadores, redes, usuarios— y ahora la estoy uniendo con el
                desarrollo web con JavaScript y React.
              </p>
              <p>
                Me gusta construir cosas que se usan: una app de rutinas para un gimnasio, un
                sistema de reservas para negocios locales o una herramienta de estudio que funciona
                sin internet. Busco proyectos y empleo IT compatibles con seguir estudiando, en
                remoto o cerca de La Carlota.
              </p>
              <ul className="skills" aria-label="Habilidades">
                {habilidades.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <ol className="timeline">
              <li>
                <span>2026 — hoy</span>
                <strong>Grado Superior DAW, ILERNA online</strong>
                <p>Desarrollo de aplicaciones web: JavaScript, React, bases de datos y despliegue.</p>
              </li>
              <li>
                <span>Proyectos propios</span>
                <strong>ReservaLocal y Gym Rutinas</strong>
                <p>Productos web reutilizables para negocios locales y gimnasios.</p>
              </li>
              <li>
                <span>Formación previa</span>
                <strong>Grado Medio SMR con matrícula</strong>
                <p>Sistemas microinformáticos y redes, con prácticas en tienda de informática.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="contacto" className="section contact">
          <p className="eyebrow">Contacto</p>
          <h2>¿Hablamos de tu negocio o de un puesto IT?</h2>
          <p>
            Escríbeme y te respondo con una propuesta clara: qué haría, cuánto costaría y en qué
            plazo. Sin compromiso.
          </p>
          <div className="hero-actions center">
            <a className="button primary" href="mailto:developez@hotmail.com">
              developez@hotmail.com
            </a>
            <a
              className="button ghost"
              href="https://github.com/developez-ai"
              target="_blank"
              rel="noreferrer"
            >
              GitHub: developez-ai
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>Antonio Jesus Lopez Hidalgo · La Carlota (Córdoba)</p>
        <p>Desarrollo web y soporte IT para negocios locales.</p>
      </footer>
    </div>
  );
}
