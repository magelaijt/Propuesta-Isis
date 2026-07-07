import Reveal from './Reveal';

export default function Terroir() {
  return (
    <section className="terroir" id="terroir">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow dark">De nuestra tierra a tu piel</span>
          <h2 className="terroir-title">Ingredientes que conocemos de toda la vida</h2>
          <p className="terroir-lede">
            Lo nuestro, en su forma más pura: frutas nobles del patio cubano convertidas en
            cosmética clínica.
          </p>
          <div className="ing">
            <h3>
              Guayaba <span>Renueva · Ilumina</span>
            </h3>
            <p>
              Fruta noble del patio cubano, ahora convertida en aceite que{' '}
              <em>renueva, ilumina y desintoxica</em> la piel desde la primera aplicación.
            </p>
          </div>
          <div className="ing">
            <h3>
              Aguacate <span>Nutre · Repara</span>
            </h3>
            <p>
              Hidratación profunda con un ingrediente de toda la vida.{' '}
              <em>Suaviza, nutre y devuelve elasticidad</em> sin dejar residuos.
            </p>
          </div>
        </Reveal>
        <Reveal className="jar">
          <div className="kicker">Detoxifying Body Scrub</div>
          <h3>Guava &amp; Avocado Oil</h3>
          <div className="sz">Keeps skin smooth &amp; healthy · 4 oz / 120 g</div>
          <div className="certs">
            <span className="cert">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
              Hecho en USA
            </span>
            <span className="cert">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M6 6l12 12" />
              </svg>
              Libre de parabenos
            </span>
            <span className="cert">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M6 6l12 12" />
              </svg>
              Libre de sulfatos
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
