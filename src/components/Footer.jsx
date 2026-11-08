import { siteConfig } from '../config/siteConfig.js';

export default function Footer() {
  const { name, contact, social, demo } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <p className="site-footer__name">{name}</p>
          <address className="site-footer__address">
            {contact.fullAddress}
          </address>
          <a href={social.instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram {social.instagramHandle}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
        <p className="site-footer__legal">
          {demo.isUnofficialConcept
            ? `Unofficial website concept${demo.designerName ? ` by ${demo.designerName}` : ''}. Not affiliated with or endorsed by ${name}. `
            : ''}
          © {year} {demo.isUnofficialConcept ? (demo.designerName || 'the designer') : name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
