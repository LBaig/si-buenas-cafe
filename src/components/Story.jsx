import Photo from './Photo.jsx';
import { siteConfig } from '../config/siteConfig.js';
import { images } from '../config/images.js';

export default function Story() {
  const { story, demo } = siteConfig;

  return (
    <section id="story" className="story" aria-labelledby="story-title">
      <div className="container">
        <div className="row align-items-end gx-0">
          <div className="col-lg-7">
            <Photo className="story__photo" {...images.story} />
          </div>
          <div className="col-lg-5">
            <div className="story__copy">
              <p className="eyebrow">{story.eyebrow}</p>
              <h2 id="story-title" className="story__title">
                {story.heading}
              </h2>
              {story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="story__quote">{story.quote}</p>
              {demo.showReviewFlags && <p className="story__review">{story.reviewNote}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
