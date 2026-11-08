import { siteConfig } from '../config/siteConfig.js';

export default function Visit() {
  const { contact, hours, hoursNote, social, maps, demo } = siteConfig;

  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <p className="eyebrow">Visit Us</p>
            <h2 id="visit-title" className="visit__title">
              Come say buenas.
            </h2>

            <address className="visit__address">
              {contact.street}
              <br />
              {contact.city}, {contact.state} {contact.zip}
            </address>
            <a className="link-arrow" href={maps.directionsUrl} target="_blank" rel="noopener noreferrer">
              Get directions <span aria-hidden="true">→</span>
              <span className="visually-hidden"> (opens Google Maps in a new tab)</span>
            </a>

            <h3 className="visit__label">Hours</h3>
            <dl className="visit__hours">
              {hours.map((h) => (
                <div key={h.days} className="visit__hours-row">
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            {demo.showReviewFlags && <p className="visit__note">{hoursNote}</p>}

            <h3 className="visit__label">Say hello</h3>
            <p className="visit__contact">
              <a href={contact.phoneHref}>{contact.phone}</a>
              <br />
              <a href={social.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram {social.instagramHandle}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </p>
          </div>

          <div className="col-lg-7">
            {maps.showEmbed && (
              <iframe
                className="visit__map"
                title={`Map showing ${siteConfig.name} at ${contact.fullAddress}`}
                src={maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
