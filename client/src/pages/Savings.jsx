import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import StatsBanner from '../components/StatsBanner'
import CtaBand from '../components/CtaBand'

const CATEGORIES = [
  { icon:'🛡️', title:'Business Insurance', desc:"Public liability, professional indemnity, employers' liability, and more — compared from leading insurers." },
  { icon:'🏦', title:'Business Bank Accounts', desc:'From challenger banks to traditional high-street accounts — find the best features and lowest fees for your business.' },
  { icon:'💳', title:'Business Credit Cards', desc:'Rewards, low APR, or high credit limits — we help you find a card that matches your spending patterns.' },
  { icon:'⚡', title:'Business Energy', desc:'Gas and electricity tariff comparisons for SMEs. Switch in minutes and start saving on your next bill.' },
]

export default function Savings() {
  return (
    <>
      <PageHero
        badge="Save & Compare"
        title="Stop overpaying on business expenses"
        subtitle="We compare business insurance, bank accounts, credit cards, and energy tariffs to find you the best deals. Our customers save an average of £4,200 per year."
        actions={[<Link key="cta" to="/register" className="btn btn-gold btn-lg">See my savings</Link>]}
      />

      <section className="section">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">Categories</p>
            <h2>What we can help you save on</h2>
          </div>
          <div className="grid-4">
            {CATEGORIES.map(c => (
              <div key={c.title} style={{ background:'#fff', border:'1.5px solid #EBEBEB', borderRadius:8, padding:28, textAlign:'center', transition:'all 0.18s' }}>
                <div style={{ fontSize:'2.5rem', marginBottom:16 }}>{c.icon}</div>
                <h3 style={{ marginBottom:8 }}>{c.title}</h3>
                <p style={{ fontSize:'0.88rem', marginBottom:16 }}>{c.desc}</p>
                <Link to="/register" className="btn btn-outline btn-sm btn-full">Compare</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="grid-2">
            <div>
              <p className="feature-tag">Why compare with Tharaa?</p>
              <h2>One profile, every saving opportunity</h2>
              <p style={{ marginTop:12 }}>Most comparison sites only cover consumer products. Tharaa is built for businesses — meaning we compare the right business-grade products, with pricing that reflects your actual usage and risk profile.</p>
              <ul className="feature-list mt-24">
                <li>Business-specific comparisons — not consumer tools repurposed</li>
                <li>Your Tharaa profile pre-fills applications automatically</li>
                <li>We monitor your renewals and alert you when a better deal appears</li>
                <li>£80M+ already saved for our customer base</li>
              </ul>
              <Link to="/register" className="btn btn-primary mt-32">Start saving now</Link>
            </div>
            <div style={{ borderRadius:8, background:'#E6F4EE', border:'1.5px solid #a3d9bc', aspectRatio:'4/3', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'5rem' }}>💰</div>
          </div>
        </div>
      </section>

      <StatsBanner stats={[
        { num:'£80M+', label:'Saved for Tharaa customers' },
        { num:'£4,200', label:'Average annual saving per business' },
        { num:'48 hours', label:'Average time to switch' },
      ]} />

      <CtaBand title="Find out how much your business could save" subtitle="It takes two minutes to check. No obligation." btnLabel="See my savings →" btnTo="/register" />
    </>
  )
}
