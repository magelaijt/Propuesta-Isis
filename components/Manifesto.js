import Reveal from './Reveal';

export default function Manifesto() {
  return (
    <section className="manifesto" aria-label="Manifiesto">
      <Reveal className="wrap">
        <div className="badge">&ldquo;</div>
        <p className="q">
          Lo que Google te responde en 3 segundos,{' '}
          <em>nosotros te lo explicamos como debe ser.</em> Skincare clínico, con criterio y sin
          promesas vacías.
        </p>
      </Reveal>
    </section>
  );
}
