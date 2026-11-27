import { founders } from "@/lib/content";
import Reveal from "../Reveal";
import SectionHead from "../SectionHead";
import { ArrowUpRight } from "../Icons";

export default function Founders() {
  return (
    <section id="founders" className="section">
      <div className="container">
        <SectionHead
          index="05"
          label="Our founders"
          title="Handpicked, multi-talented, still in the room."
          lede="The people who sign the work also make the work. Strategy, craft and engineering sit with the founders, not three decks away."
        />

        <div className="founders-grid">
          {founders.map((founder, i) => (
            <Reveal key={founder.name} delay={i * 0.07}>
              <a className="founder" href="#contact">
                <span className="founder-monogram" aria-hidden="true">
                  {founder.initials}
                </span>
                <span className="founder-link">
                  Profile
                  <ArrowUpRight width={11} height={11} />
                </span>
                <h3>{founder.name}</h3>
                <span className="founder-role">{founder.role}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
