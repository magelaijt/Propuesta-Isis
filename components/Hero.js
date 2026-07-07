import Reveal from './Reveal';
import SmartImage from './SmartImage';

const HeroLeaf = (
  <svg className="hero-leaf" viewBox="0 0 400 400" fill="none" aria-hidden="true">
    <path
      d="M40 360 C120 200 240 120 380 90 C260 160 160 220 120 340 C100 388 62 380 40 360Z"
      fill="#22553F"
      opacity=".55"
    />
    <path
      d="M70 360 C150 250 250 200 360 190 C260 230 180 270 140 350 C122 384 90 380 70 360Z"
      fill="#C6A461"
      opacity=".22"
    />
  </svg>
);

export default function Hero() {
  return (
    <>
      <a id="top" />
      <section className="hero">
        <div className="hero-glow" />
        <div className="wrap hero-grid">
          <Reveal className="hero-in">
            <span className="eyebrow">Skincare clínico · La Habana, Cuba</span>
          <h1>
            Ciencia dermatológica
            <br />
            con <em>alma cubana</em>.
          </h1>
          <p className="lede">
            Tratamientos faciales profesionales y cosmética clínica MB Dermik&nbsp;MD, formulados
            para tu piel y explicados como se debe. De nuestra tierra a tu piel.
          </p>
          <div className="hero-cta">
            <a
              className="btn btn-gold"
              href="https://wa.me/5358057340"
              target="_blank"
              rel="noopener"
            >
              Reserva por WhatsApp
            </a>
            <a className="btn btn-ghost" href="#tratamientos">
              Ver tratamientos
            </a>
          </div>
          <div className="hero-meta">
            <div>
              <div className="k">Estudio</div>
              <div className="v">Av. 42 e/ 33 y 35, Playa</div>
            </div>
            <div>
              <div className="k">Instagram</div>
              <div className="v">@feyzant.habana</div>
            </div>
            <div>
              <div className="k">Certificado</div>
              <div className="v">Hecho en USA · Libre de parabenos</div>
            </div>
          </div>
          </Reveal>
          {/* Foto de portada. Si /public/images/hero.jpg no existe, se muestra el gráfico decorativo. */}
          <div className="hero-media">
            <SmartImage
              src="/images/hero.jpg"
              alt="Feyzant — skincare clínico en La Habana"
              className="hero-photo"
              fallback={HeroLeaf}
            />
          </div>
        </div>
      </section>
    </>
  );
}
