import { useEffect, useRef, useState } from 'react';
import { menuCategories } from '../config/menuData.js';
import { siteConfig } from '../config/siteConfig.js';

const formatPrice = (price) => (typeof price === 'number' ? `$${price.toFixed(2)}` : null);

function MenuItem({ item, review }) {
  const price = formatPrice(item.price);
  return (
    <li className="menu-item">
      <div className="menu-item__row">
        <h4 className="menu-item__name">{item.name}</h4>
        {price && (
          <>
            <span className="menu-item__leader" aria-hidden="true" />
            <span className="menu-item__price">{price}</span>
          </>
        )}
        {!price && review && <span className="flag">Price TBC</span>}
        {review && item.needsReview && <span className="flag">Confirm</span>}
      </div>
      {item.description && <p className="menu-item__desc">{item.description}</p>}
    </li>
  );
}

export default function Menu() {
  const review = siteConfig.demo.showReviewFlags;
  const categories = menuCategories.filter((c) => review || c.items.length > 0);
  const [active, setActive] = useState(categories[0]?.id);
  const tabListRef = useRef(null);

  // Highlight the tab for the category currently in view.
  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(`menu-${c.id}`))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id.replace('menu-', ''));
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [categories.length]);

  // Keep the active tab visible in the scrolling tab bar (mobile).
  useEffect(() => {
    const tab = tabListRef.current?.querySelector('[aria-current="true"]');
    if (tab && tabListRef.current) {
      const list = tabListRef.current;
      list.scrollTo({
        left: tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2,
        behavior: 'smooth',
      });
    }
  }, [active]);

  return (
    <section id="menu" className="menu" aria-labelledby="menu-title">
      <div className="container menu__head">
        <p className="eyebrow">The Menu</p>
        <h2 id="menu-title" className="menu__title">
          Coffee, pastries &amp; good bites.
        </h2>
        {review && <p className="menu__note">{siteConfig.menuReviewNote}</p>}
      </div>

      <nav className="menu__tabs" aria-label="Menu categories">
        <div className="container">
          <ul className="menu__tablist" ref={tabListRef}>
            {categories.map((c) => (
              <li key={c.id}>
                <a
                  className="menu__tab"
                  href={`#menu-${c.id}`}
                  aria-current={active === c.id ? 'true' : undefined}
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="container">
        {categories.map((c) => (
          <section key={c.id} id={`menu-${c.id}`} className="menu__category" aria-labelledby={`menu-${c.id}-title`}>
            <div className="row g-3 g-lg-5">
              <div className="col-lg-4">
                <h3 id={`menu-${c.id}-title`} className="menu__cat-title">
                  {c.name}
                </h3>
                {c.blurb && <p className="menu__cat-blurb">{c.blurb}</p>}
              </div>
              <div className="col-lg-8">
                {c.items.length > 0 ? (
                  <ul className="menu__items">
                    {c.items.map((item) => (
                      <MenuItem key={item.name} item={item} review={review} />
                    ))}
                  </ul>
                ) : (
                  <p className="menu__empty">Matcha Latte</p>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
