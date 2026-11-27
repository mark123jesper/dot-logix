import Reveal from "./Reveal";

type SectionHeadProps = {
  index: string;
  label: string;
  title: string;
  lede?: string;
};

export default function SectionHead({ index, label, title, lede }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span className="eyebrow-rule" />
          {label}
        </p>
        <Reveal>
          <h2 className="section-title">{title}</h2>
        </Reveal>
      </div>
      {lede ? (
        <Reveal delay={0.08}>
          <p className="section-lede">{lede}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
