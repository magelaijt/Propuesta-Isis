import Reveal from './Reveal';
import SmartImage from './SmartImage';

const CATEGORIES = [
  {
    num: '01',
    title: 'Limpieza & Tónicos',
    brandline: 'Limpia y equilibra',
    image: '/images/prod-limpieza.jpg',
    items: ['Purifying Cleanser', 'Astringent Facial Toner', 'Hydrating Toner', 'Green Tea & Aloe Vera'],
  },
  {
    num: '02',
    title: 'Tratamientos & Serums',
    brandline: 'Resultados visibles',
    image: '/images/prod-serums.jpg',
    items: [
      'Niacinamide Facial Serum',
      'Collagen Retinol Serum',
      'Collagen Retinol Cream',
      'Essential Protect SPF 30',
    ],
  },
  {
    num: '03',
    title: 'Corporal & Cabello',
    brandline: 'Hidrata · Suaviza · Nutre',
    image: '/images/prod-corporal.jpg',
    items: [
      'Body Lotion · Vanilla Rose',
      'Body Lotion · Cherry Blossom',
      'Body Lotion · Lavender Mint',
      'Purple & Hair Bond Conditioner',
    ],
  },
  {
    num: '04',
    title: 'Desde adentro',
    brandline: 'Tu mejor aliado',
    image: '/images/prod-suplementos.jpg',
    items: ['Magnesium Glycinate 1000', 'Vitamin B12', 'Detoxifying Body Scrub', 'Suplementos de bienestar'],
  },
];

export default function Products() {
  return (
    <section className="products" id="productos">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow dark">Cuidado profesional MB Dermik MD</span>
          <h2>Tu rutina, tu mejor versión</h2>
          <p>
            Fórmulas avanzadas con ingredientes selectos que trabajan en armonía para transformar la
            salud y belleza de tu piel y cabello. Ciencia · Calidad · Resultados.
          </p>
        </Reveal>
        <Reveal className="p-cats">
          {CATEGORIES.map((cat) => (
            <article className="p-cat" key={cat.num}>
              <SmartImage
                src={cat.image}
                alt={cat.title}
                className="p-thumb"
                fallback={<span className="p-thumb-empty" aria-hidden="true" />}
              />
              <div className="num">{cat.num}</div>
              <h3>{cat.title}</h3>
              <div className="brandline">{cat.brandline}</div>
              <ul className="p-list">
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
