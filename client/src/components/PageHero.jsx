export default function PageHero({ badge, title, subtitle, actions }) {
  return (
    <section style={{
      background: '#000', color: '#fff',
      padding: '80px 0 64px',
      borderBottom: '3px solid #C9A84C',
    }}>
      <div className="container">
        {badge && <span className="tag tag-gold mb-16" style={{display:'inline-flex'}}>{badge}</span>}
        <h1 style={{ color: '#fff', marginBottom: 16, marginTop: badge ? 12 : 0, maxWidth: 720 }}>{title}</h1>
        {subtitle && <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem', maxWidth: 620 }}>{subtitle}</p>}
        {actions && <div style={{ display:'flex', gap:16, marginTop:32, flexWrap:'wrap' }}>{actions}</div>}
      </div>
    </section>
  )
}
