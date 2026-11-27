import { marqueeWords } from "@/lib/content";

export default function Marquee() {
  const items = [...marqueeWords, ...marqueeWords];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((word, i) => (
          <span className="marquee-item" key={`${word}-${i}`}>
            {word}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
