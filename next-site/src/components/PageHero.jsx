import Ghost from '@/components/Ghost';

export default function PageHero({ bg, backHref, backLabel, eyebrow, title, lead, watermark }) {
  return (
    <section className="p-hero p-hero--page">
      {bg && <div className="p-hero__bg" style={{ backgroundImage: `url('${bg}')` }} />}
      {watermark && <Ghost light pos="mid-end">{watermark}</Ghost>}
      <div className="wrap p-hero__in">
        <a className="back-link" href={backHref}><span className="ar-back">←</span> <span>{backLabel}</span></a>
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h1 className="h-xl p-hero__title">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
