// import Photo from './Photo.jsx';
import { siteConfig } from '../config/siteConfig.js';
// import { images } from '../config/images.js';

export default function Hero() {
  const { contact, hours, eyebrow, tagline, name } = siteConfig;
  const [firstWord, ...rest] = name.split(' ');
  const firstLine = `${firstWord} ${rest[0] ?? ''}`.trim();
  const secondLine = rest.slice(1).join(' ');

  return (
    // <section id="home" className="hero" aria-label="Welcome">
    //   <Photo className="hero__photo" priority {...images.hero} />
    //   <div className="hero__scrim" aria-hidden="true" />

    <section id="home" className="hero" aria-label="Welcome">

      <div className="container hero__content">
        <p className="hero__eyebrow">{eyebrow}</p>
        <h1 className="hero__title">
          <span>{firstLine}</span>
          <span>{secondLine}</span>
        </h1>
        <p className="hero__tagline">{tagline}</p>

        <div className="hero__footer">
          <a className="hero__link" href="#menu">
            Explore Our Menu <span aria-hidden="true">→</span>
          </a>
          <p className="hero__meta">
            {contact.street}, {contact.city} · {hours[0].days}, {hours[0].time}
          </p>
        </div>
      </div>
    </section>
  );
}
