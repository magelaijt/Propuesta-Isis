import Reveal from './Reveal';

const TREATMENTS = [
  {
    title: 'Ácidos Faciales',
    sub: 'Peeling Químico',
    text: 'Renueva, trata y transforma la piel con seguridad, revelando una textura luminosa y uniforme.',
    icon: (
      <>
        <rect x="19" y="4" width="10" height="9" rx="2" />
        <path d="M17 13h14v27a4 4 0 0 1-4 4H21a4 4 0 0 1-4-4V13Z" />
        <path d="M17 26h14" />
      </>
    ),
  },
  {
    title: 'Biofusion',
    sub: 'Plasma Rico en Plaquetas',
    text: 'Bioestimula, regenera y revitaliza la piel desde el interior con tu propia biología.',
    icon: (
      <>
        <rect x="9" y="8" width="8" height="32" rx="3" />
        <rect x="20" y="8" width="8" height="32" rx="3" />
        <rect x="31" y="8" width="8" height="32" rx="3" />
        <path d="M9 20h8M20 24h8M31 18h8" />
      </>
    ),
  },
  {
    title: 'Fibroblast',
    sub: 'Tensado sin bisturí',
    text: 'Tecnología de plasma para tensar, reafirmar y rejuvenecer la piel de forma no invasiva.',
    icon: (
      <>
        <path d="M32 8l8 8-20 20-8 2 2-8L34 10" />
        <path d="M8 40h16" />
      </>
    ),
  },
  {
    title: 'Master Class · Acné',
    sub: 'Formación especializada',
    text: 'Entiende, trata y controla el acné de forma efectiva y segura, en cabina y en casa.',
    icon: (
      <>
        <circle cx="24" cy="24" r="17" />
        <circle cx="18" cy="21" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="30" cy="21" r="1.6" fill="currentColor" stroke="none" />
        <path d="M17 31c4 4 10 4 14 0" />
      </>
    ),
  },
  {
    title: 'Master Class · Anti Edad',
    sub: 'Longevidad de la piel',
    text: 'Estrategias avanzadas para prevenir y tratar el envejecimiento cutáneo con evidencia.',
    icon: (
      <>
        <circle cx="24" cy="24" r="17" />
        <path d="M24 12v4M24 32v4M12 24h4M32 24h4" />
        <circle cx="24" cy="24" r="6" />
      </>
    ),
  },
  {
    title: 'Master Class · Rosácea',
    sub: 'Trastornos vasculares',
    text: 'Diagnóstico y protocolos especializados para pieles sensibles y reactivas.',
    icon: (
      <>
        <path d="M24 42V24" />
        <path d="M24 24c-6 0-11-4-11-10 6 0 11 4 11 10Z" />
        <path d="M24 20c6 0 11-4 11-10-6 0-11 4-11 10Z" />
      </>
    ),
  },
];

export default function Treatments() {
  return (
    <section className="treatments" id="tratamientos">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Tratamientos en cabina</span>
          <h2>Protocolos clínicos para cada piel</h2>
          <p>
            Procedimientos y formaciones dirigidos por especialistas, con tecnología y seguridad
            como estándar.
          </p>
        </Reveal>
        <Reveal className="t-grid">
          {TREATMENTS.map((t) => (
            <article className="t-card" key={t.title}>
              <svg
                className="t-ico"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                {t.icon}
              </svg>
              <h3>{t.title}</h3>
              <div className="sub">{t.sub}</div>
              <p>{t.text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
