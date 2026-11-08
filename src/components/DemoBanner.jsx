import { siteConfig } from '../config/siteConfig.js';

export default function DemoBanner() {
  if (!siteConfig.demo.isUnofficialConcept) return null;
  return (
    <div className="demo-banner" role="note">
      {siteConfig.demo.bannerText}
    </div>
  );
}
