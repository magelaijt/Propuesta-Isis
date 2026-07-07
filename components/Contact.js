import Logo from './Logo';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section className="contact" id="contacto">
      <div className="wrap">
        <Reveal className="c-info">
          <span className="eyebrow dark">Visítanos</span>
          <h2>Feyzant Habana</h2>
          <div className="c-rows">
            <div className="c-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <div>
                <div className="k">Estudio</div>
                <div className="v">Av. 42 e/ 33 y 35, Playa · La Habana</div>
              </div>
            </div>
            <div className="c-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
              </svg>
              <div>
                <div className="k">WhatsApp</div>
                <div className="v">+53 5 805 7340</div>
              </div>
            </div>
            <div className="c-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              <div>
                <div className="k">Instagram</div>
                <div className="v">@feyzant.habana</div>
              </div>
            </div>
            <div className="c-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <div>
                <div className="k">Reservas</div>
                <div className="v">Cita previa por WhatsApp</div>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal className="c-card">
          <Logo />
          <h3>Agenda tu valoración</h3>
          <p>Cuéntanos sobre tu piel y te armamos un plan clínico a tu medida.</p>
          <a className="btn btn-gold" href="https://wa.me/5358057340" target="_blank" rel="noopener">
            Escribir por WhatsApp
          </a>
          <a
            className="btn btn-ghost light"
            href="https://instagram.com/feyzant.habana"
            target="_blank"
            rel="noopener"
          >
            Ver Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
