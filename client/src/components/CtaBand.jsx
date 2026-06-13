import { Link } from 'react-router-dom'
export default function CtaBand({ tag, title, subtitle, btnLabel, btnTo }) {
  return (
    <div style={{ background:'#000', padding:'80px 0', textAlign:'center' }}>
      <div className="container">
        {tag && <p className="feature-tag">{tag}</p>}
        <h2 style={{ color:'#fff', marginBottom:16, marginTop: tag ? 8 : 0 }}>{title}</h2>
        {subtitle && <p style={{ color:'rgba(255,255,255,0.5)', marginBottom:32, fontSize:'1.05rem' }}>{subtitle}</p>}
        <Link to={btnTo} className="btn btn-gold btn-lg">{btnLabel}</Link>
      </div>
    </div>
  )
}
