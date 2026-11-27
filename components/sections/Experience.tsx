import { industries } from "@/lib/content";
import Reveal from "../Reveal";
import { IndustryIcon } from "../Icons";

export default function Experience() {
  return (
    <section id="experience">
      <div className="band">
        <div className="container band-inner">
          <Reveal>
            <h2>Experience</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Our experience spans across all industries and specialty areas. If you don&rsquo;t
              see what you&rsquo;re looking for, call us — we&rsquo;ll tap into our archives
              dating back to 1998.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="industries-grid">
        {industries.map((industry, i) => (
          <Reveal key={industry.title} className="ind" delay={i * 0.05}>
            <IndustryIcon name={industry.icon} className="ind-icon" />
            <h3>{industry.title}</h3>
            <p>{industry.copy}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
