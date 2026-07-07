import Logo from './Logo';

export default function SiteHeader() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="Feyzant Dermatology">
          <Logo />
          <span className="word">Feyzant</span>
        </a>
        <nav className="nav-links">
          <a href="#tratamientos">Tratamientos</a>
          <a href="#terroir">Ingredientes</a>
          <a href="#productos">Productos</a>
          <a href="#contacto">Ubicación</a>
        </nav>
        <a
          className="btn btn-gold nav-cta"
          href="https://wa.me/5358057340"
          target="_blank"
          rel="noopener"
        >
          Reservar
        </a>
      </div>
    </header>
  );
}
