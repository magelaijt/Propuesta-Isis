import Logo from './Logo';

export default function SiteFooter() {
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <a className="brand" href="#top">
          <Logo />
          <span className="word">Feyzant</span>
        </a>
        <small>Skincare clínico de Cuba · La Habana · © 2026 Feyzant Dermatology</small>
        <small>
          <a href="https://wa.me/5358057340" target="_blank" rel="noopener">
            WhatsApp
          </a>{' '}
          ·{' '}
          <a href="https://instagram.com/feyzant.habana" target="_blank" rel="noopener">
            Instagram
          </a>
        </small>
      </div>
    </footer>
  );
}
