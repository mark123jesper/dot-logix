import { services } from "@/lib/content";
import Reveal from "../Reveal";
import SectionHead from "../SectionHead";
import { ArrowRight, PuzzleGlyph } from "../Icons";

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHead
          index="01"
          label="What we do"
          title="Our creations always serve up something distinct."
          lede="We mix a potent combination of digital marketing strategy with a generous splash of creative juices and blend in technology-focused, customised solutions as a chaser."
        />

        <div className="work-grid">
          {services.map((service, i) => (
            <Reveal key={service.id} className="work-card" delay={i * 0.07}>
              <div className="work-art" aria-hidden="true">
                <span className="work-index">0{i + 1} / 04</span>
                <PuzzleGlyph className="work-glyph" />
              </div>
              <div className="work-body">
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <div className="work-tags">
                  {service.tags.map((tag) => (
                    <span key={tag} className="work-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <a className="work-link" href="#contact">
                  View more
                  <ArrowRight width={13} height={13} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
