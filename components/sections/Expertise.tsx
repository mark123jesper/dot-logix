import { expertise } from "@/lib/content";
import Reveal from "../Reveal";
import SectionHead from "../SectionHead";

export default function Expertise() {
  return (
    <section id="expertise" className="section">
      <div className="container">
        <SectionHead
          index="04"
          label="Expertise"
          title="We serve up mouthwatering work."
          lede="The kind that keeps customers at the table until closing time — strategy, creative and technology built together instead of bolted on."
        />

        <div className="expertise-grid">
          {expertise.map((column, i) => (
            <Reveal key={column.title} className="exp-col" delay={i * 0.07}>
              <span className="exp-num">0{i + 1}</span>
              <h3>{column.title}</h3>
              <ul>
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
