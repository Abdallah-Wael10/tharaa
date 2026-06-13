export default function StatsBanner({ stats }) {
  return (
    <div style={{ background:'#000', padding:'64px 0' }}>
      <div className="container">
        <div className="grid-3" style={{ textAlign:'center' }}>
          {stats.map(({ num, label }) => (
            <div key={label}>
              <div style={{ fontSize:'2.8rem', fontWeight:800, color:'#C9A84C', letterSpacing:'-0.03em' }}>{num}</div>
              <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.4)', marginTop:8, textTransform:'uppercase', letterSpacing:'0.08em' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
