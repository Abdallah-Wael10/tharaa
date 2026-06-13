import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import StatsBanner from '../components/StatsBanner'
import CtaBand from '../components/CtaBand'

const GRANT_TYPES = [
  { icon:'🏛️', title:'Government Grants', desc:'National and devolved government schemes supporting innovation, net zero, job creation, and regional development.' },
  { icon:'🔬', title:'R&D & Innovation Grants', desc:'Innovate UK, Horizon Europe, and sector-specific awards for businesses developing new products and technologies.' },
  { icon:'🌱', title:'Green & Sustainability Grants', desc:'Funding for energy efficiency, EV fleet transition, renewable installations, and sustainable supply chains.' },
  { icon:'📍', title:'Regional Development Grants', desc:'Local enterprise partnerships and devolved funds targeting businesses in specific regions or enterprise zones.' },
  { icon:'👩‍💼', title:'Diversity & Inclusion Grants', desc:'Dedicated funding streams for female founders, ethnic-minority-led businesses, and social enterprises.' },
  { icon:'🌍', title:'Export & Trade Grants', desc:'Support for businesses looking to expand internationally, access new markets, or attend trade missions.' },
]

export default function Grants() {
  return (
    <>
      <PageHero
        badge="Business Grants"
        title="Free funding for your business — grants you won't repay"
        subtitle="We search thousands of grant opportunities so you don't have to. Tell us about your business and we'll surface the most relevant, open grants right now."
        actions={[<Link key="cta" to="/register" className="btn btn-gold btn-lg">Find my grants</Link>]}
      />

      <section className="section">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">Grant categories</p>
            <h2>Types of grants available</h2>
            <p className="lead mt-16" style={{ maxWidth:560, margin:'16px auto 0' }}>Grants exist for almost every business type, sector, and location. Here's a flavour of what we cover.</p>
          </div>
          <div className="grid-3">
            {GRANT_TYPES.map(g => (
              <div key={g.title} style={{ background:'#fff', border:'1.5px solid #EBEBEB', borderRadius:8, padding:28, transition:'all 0.18s' }}>
                <div style={{ fontSize:'2rem', marginBottom:16 }}>{g.icon}</div>
                <h3 style={{ marginBottom:8 }}>{g.title}</h3>
                <p style={{ fontSize:'0.88rem', marginBottom:16 }}>{g.desc}</p>
                <Link to="/register" style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:'0.82rem', fontWeight:700, color:'#000' }}>Explore →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="grid-2">
            <div>
              <p className="feature-tag">Why use Tharaa for grants?</p>
              <h2>The grant maze — solved</h2>
              <p style={{ marginTop:12 }}>There are over 10,000 active grant schemes in the UK at any one time. They open and close without notice. Eligibility criteria are complex. Applications are time-consuming.</p>
              <ul className="feature-list mt-24">
                <li>We monitor thousands of schemes in real time and alert you to relevant openings</li>
                <li>Our eligibility matching eliminates wasted applications</li>
                <li>Expert grant writers available to strengthen your application</li>
                <li>No win, no fee on most grant application support packages</li>
              </ul>
              <Link to="/register" className="btn btn-primary mt-32">Start for free</Link>
            </div>
            <div style={{ borderRadius:8, background:'#F9F3E3', border:'1.5px solid #EDD689', aspectRatio:'4/3', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'5rem' }}>🏆</div>
          </div>
        </div>
      </section>

      <StatsBanner stats={[
        { num:'10,000+', label:'Grant schemes monitored' },
        { num:'£120M+', label:'In grants secured for clients' },
        { num:'87%', label:'Of businesses matched to at least one grant' },
      ]} />

      <section className="section testimonials-bg">
        <div className="container" style={{ maxWidth:700, textAlign:'center' }}>
          <p className="feature-tag">Success story</p>
          <h2 style={{ marginBottom:40 }}>What grant recipients say</h2>
          <div style={{ background:'#fff', border:'1.5px solid #EBEBEB', borderRadius:8, padding:'32px 24px', maxWidth:600, margin:'0 auto' }}>
            <div style={{ color:'#C9A84C', fontSize:'1rem', marginBottom:12, letterSpacing:2 }}>★★★★★</div>
            <p style={{ fontSize:'0.92rem', color:'#545454', marginBottom:20, lineHeight:1.75 }}>
              "We were matched with grants we didn't even realise were available. Tharaa's team guided the entire application process. We received £38,000 in grant funding that we used to hire two new engineers."
            </p>
            <div style={{ display:'flex', alignItems:'center', gap:12, justifyContent:'center' }}>
              <div style={{ width:40, height:40, borderRadius:4, background:'#000', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, color:'#C9A84C', fontSize:'0.82rem' }}>SC</div>
              <div style={{ textAlign:'left' }}>
                <div style={{ fontWeight:700, fontSize:'0.87rem', color:'#141414' }}>Sarah C., Tech Startup Founder</div>
                <div style={{ fontSize:'0.76rem', color:'#AFAFAF' }}>March 2026</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="See which grants you qualify for today" subtitle="Free to check — no commitment required." btnLabel="Find my grants →" btnTo="/register" />
    </>
  )
}
