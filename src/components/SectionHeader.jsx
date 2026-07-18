function SectionHeader({ title, subtitle, id }) {
  return (
    <>
      {id && <span id={id} className="section-anchor" />}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </>
  )
}

export default SectionHeader
