import { Link } from 'react-router-dom'

const s = {
  footer: { background:'#141414', borderTop:'3px solid #C9A84C', padding:'64px 0 32px', color:'rgba(255,255,255,0.55)' },
  grid: { display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:40, marginBottom:48 },
  logo: { display:'flex', alignItems:'center', gap:10, fontSize:'1.3rem', fontWeight:900, color:'#fff', letterSpacing:'-0.04em', textDecoration:'none', marginBottom:16 },
  logoIcon: { width:28, height:28, background:'#C9A84C', borderRadius:4, display:'flex', alignItems:'center', justifyContent:'center', color:'#000', fontSize:'0.85rem', fontWeight:900 },
  brandText: { fontSize:'0.86rem', lineHeight:1.75, color:'rgba(255,255,255,0.35)' },
  colTitle: { color:'rgba(255,255,255,0.9)', marginBottom:20, fontSize:'0.74rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'0.1em' },
  linkList: { listStyle:'none' },
  linkItem: { marginBottom:12 },
  link: { fontSize:'0.86rem', color:'rgba(255,255,255,0.4)', transition:'color 0.18s' },
  legal: { maxWidth:680, fontSize:'0.74rem', color:'rgba(255,255,255,0.22)', lineHeight:1.7, marginTop:16 },
  bottom: { borderTop:'1px solid rgba(255,255,255,0.07)', paddingTop:24, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16, fontSize:'0.8rem' },
}

const FUNDING = [
  ['/business-loans','Business Loans'],['/grants','Business Grants'],['/equity','Equity Finance'],
  ['/business-loans','Working Capital'],['/business-loans','Startup Loans'],
]
const SAVINGS = [
  ['/savings','Business Insurance'],['/savings','Bank Accounts'],['/savings','Credit Cards'],['/savings','Energy Bills'],
]
const COMPANY = [
  ['/about','About Tharaa'],['/about','Careers'],['/about','Contact Us'],['/privacy','Privacy Policy'],['/privacy','Terms & Conditions'],
]

function Col({ title, items }) {
  return (
    <div>
      <h4 style={s.colTitle}>{title}</h4>
      <ul style={s.linkList}>
        {items.map(([to,label]) => (
          <li key={label} style={s.linkItem}>
            <Link to={to} style={s.link} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='rgba(255,255,255,0.4)'}>{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer style={s.footer}>
      <div className="container">
        <div style={s.grid} className="footer-resp-grid">
          <div>
            <Link to="/" style={s.logo}>
              <div style={s.logoIcon}>ث</div>
              Tharaa
            </Link>
            <p style={s.brandText}>Tharaa connects businesses with funding, savings, and financial tools — all in one platform. We act as a credit broker, not a lender.</p>
          </div>
          <Col title="Funding" items={FUNDING} />
          <Col title="Save & Compare" items={SAVINGS} />
          <Col title="Company" items={COMPANY} />
        </div>
        <div style={s.legal}>
          Tharaa Limited acts as a credit broker, not a lender. We introduce applicants to a panel of lenders, equity funds, and grant agencies. We may receive commission from finance providers upon successful placement. All finance is subject to status and eligibility. Applicants must be 18 or over.
        </div>
        <div style={s.bottom}>
          <span>© Tharaa 2026. All rights reserved.</span>
          <span style={{color:'#C9A84C', fontWeight:700}}>FCA Authorised Credit Broker</span>
        </div>
      </div>
      <style>{`
        @media(max-width:900px) { .footer-resp-grid { grid-template-columns: 1fr 1fr !important; } }
        @media(max-width:600px) { .footer-resp-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  )
}
