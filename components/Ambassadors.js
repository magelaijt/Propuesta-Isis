import Reveal from './Reveal';
import SmartImage from './SmartImage';

const AMBASSADORS = [
  {
    initial: 'I',
    name: 'Isis',
    role: 'Embajadora · Belleza y bienestar',
    ig: '@iscosmetiks · @feyzant.habana',
    image: '/images/isis.jpg',
  },
  {
    initial: 'Y',
    name: 'Yilian',
    role: 'Apasionada por el cuidado de la piel',
    ig: 'Skincare clínico Feyzant',
    image: '/images/yilian.jpg',
  },
];

export default function Ambassadors() {
  return (
    <section className="amb" aria-label="Embajadoras">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Rostros de la marca</span>
          <h2>Nuestras embajadoras</h2>
          <p>Belleza y bienestar que se viven y se recomiendan.</p>
        </Reveal>
        <Reveal className="amb-grid">
          {AMBASSADORS.map((a) => (
            <article className="amb-card" key={a.name}>
              <SmartImage
                src={a.image}
                alt={a.name}
                className="amb-av amb-av--photo"
                fallback={<div className="amb-av">{a.initial}</div>}
              />
              <div>
                <h3>{a.name}</h3>
                <div className="role">{a.role}</div>
                <div className="ig">{a.ig}</div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
