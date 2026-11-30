export default function PageIntro({ eyebrow, title, description, children }) {
  return <section className="page-intro">
    <div><p className="page-intro-label">{eyebrow}</p><h2>{title}</h2><p className="page-intro-description">{description}</p></div>
    {children || <span className="page-intro-art" aria-hidden="true">{'</>'}</span>}
  </section>;
}
