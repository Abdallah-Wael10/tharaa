import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import StatsBanner from '../components/StatsBanner'
import CtaBand from '../components/CtaBand'

const EQUITY_TYPES = [
  { icon:'👼', title:'Angel Investment', desc:'High-net-worth individuals who invest personal capital in early-stage businesses, often bringing expertise and networks alongside funding.', tag:'Typical: £25k–£500k', tagCls:'tag-gold' },
  { icon:'🦅', title:'Venture Capital', desc:'Institutional investors backing high-growth companies. We connect you with VC funds matched to your sector, stage, and geography.', tag:'Typical: £500k–£10M+', tagCls:'tag-green' },
  { icon:'👥', title:'Crowdfunding', desc:'Raise from the crowd via equity crowdfunding platforms. Build a community of micro-investors while raising capital.', tag:'Typical: £50k–£5M', tagCls:'tag-info' },
  { icon:'🏛️', title:'Government Equity Schemes', desc:'EIS, SEIS, and SITR offer tax reliefs to investors — making your company far more attractive to angels and funds.', tag:'Tax-efficient', tagCls:'tag-gold' },
  { icon:'🤝', title:'Corporate Venture Capital', desc:'Strategic investment from large corporates looking to partner with or acquire innovative businesses in their sector.', tag:'Strategic value', tagCls:'tag-green' },
  { icon:'💼', title:'Private Equity', desc:'For established businesses seeking growth capital or a management buyout. We introduce you to specialist PE houses.', tag:'MBO / growth capital', tagCls:'tag-gold' },
]

export default function Equity() {
  return (
    <>
      <PageHero
        badge="Equity Finance"
        title="Connect with investors who believe in your vision"
        subtitle="From angel investors to venture capital and crowdfunding — Tharaa matches ambitious businesses with the right equity partners."
        actions={[<Link key="cta" to="/register" className="btn btn-gold btn-lg">Find investors</Link>]}
      />

      <section className="section">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">Equity routes</p>
            <h2>Equity routes we support</h2>
          </div>
          <div className="grid-3">
            {EQUITY_TYPES.map(e => (
              <div key={e.title} style={{ background:'#fff', border:'1.5px solid #EBEBEB', borderRadius:8, padding:28, transition:'all 0.18s' }}>
                <div style={{ fontSize:'2rem', marginBottom:16 }}>{e.icon}</div>
                <h3 style={{ marginBottom:8 }}>{e.title}</h3>
                <p style={{ fontSize:'0.88rem', marginBottom:12 }}>{e.desc}</p>
                <span className={`tag ${e.tagCls}`}>{e.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="grid-2">
            <div style={{ borderRadius:8, background:'#EEF3FE', border:'1.5px solid #c2d4fc', aspectRatio:'4/3', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'5rem' }}>📈</div>
            <div>
              <p className="feature-tag">Is equity right for you?</p>
              <h2>Fuel ambition without the debt burden</h2>
              <p style={{ marginTop:12 }}>Equity finance doesn't require monthly repayments — instead, investors take a stake in your business and share in your success. This makes it ideal for high-growth companies that need significant capital to scale.</p>
              <ul className="feature-list mt-24">
                <li>No monthly repayments — preserve cash for growth</li>
                <li>Investors often bring mentorship, networks, and expertise</li>
                <li>Can be combined with loans and grants for a blended funding mix</li>
                <li>SEIS/EIS tax reliefs make your company highly attractive to investors</li>
              </ul>
              <Link to="/register" className="btn btn-primary mt-32">Start your investor journey</Link>
            </div>
          </div>
        </div>
      </section>

      <StatsBanner stats={[
        { num:'500+', label:'Active investors on our platform' },
        { num:'£250M+', label:'In equity raised for clients' },
        { num:'92%', label:'Of businesses get at least one investor introduction' },
      ]} />

      <CtaBand title="Find your perfect investor match" subtitle="Create your free profile and get introduced to matched investors within days." btnLabel="Get started →" btnTo="/register" />
    </>
  )
}
