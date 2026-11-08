import { useState } from 'react';
import Photo from './Photo.jsx';
import { menuCategories } from '../config/menuData.js';
import { images } from '../config/images.js';

// Favorites are the featured items in the Signature Drinks category of menuData.js.
const favorites = (menuCategories.find((c) => c.id === 'signature')?.items ?? []).filter(
  (item) => item.featured
);

export default function Favorites() {
  const [active, setActive] = useState(0);

  return (
    <section id="favorites" className="favorites" aria-labelledby="favorites-title">
      <div className="container">
        <header className="favorites__head">
          <p className="eyebrow">Our Favorites</p>
          <h2 id="favorites-title" className="favorites__title">
            Four ways to start the day.
          </h2>
        </header>

        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-lg-6">
            <div className="favorites__stage">
              {favorites.map((item, i) => (
                <Photo
                  key={item.name}
                  className={`favorites__photo${i === active ? ' is-active' : ''}`}
                  {...images.favorites[item.imageKey]}
                />
              ))}
            </div>
          </div>

          <div className="col-lg-6">
            <ol className="favorites__list">
              {favorites.map((item, i) => (
                <li key={item.name} className={`favorites__item${i === active ? ' is-active' : ''}`}>
                  <button
                    type="button"
                    className="favorites__btn"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                  >
                    <span className="favorites__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="favorites__name">{item.name}</span>
                      <span className="favorites__desc">{item.description}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <a className="link-arrow favorites__more" href="#menu">
              See the full menu <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
