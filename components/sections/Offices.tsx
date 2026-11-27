import { offices } from "@/lib/content";
import Reveal from "../Reveal";
import SectionHead from "../SectionHead";
import { ArrowUpRight } from "../Icons";

export default function Offices() {
  return (
    <section id="offices" className="section">
      <div className="container">
        <SectionHead
          index="02"
          label="Our offices"
          title="Four cities, one studio."
          lede="Come visit us in Union Square NYC, Washington DC, Nashville TN, or in our very own city of Metro Manila."
        />

        <div className="offices-grid">
          {offices.map((office, i) => (
            <Reveal key={office.city} className="office" delay={i * 0.06}>
              <div className="office-top">
                <h3 className="office-city">{office.city}</h3>
                <span className="office-region">{office.region}</span>
              </div>
              <p className="office-address">{office.address}</p>
              <span className="office-tel">
                PH {office.phone} · eFax {office.fax}
              </span>
              <span className="office-arrow" aria-hidden="true">
                <ArrowUpRight width={22} height={22} />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
