import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import StatsBanner from '../components/StatsBanner'
import CtaBand from '../components/CtaBand'
import Accordion from '../components/Accordion'

const LOAN_TYPES = [
  { icon:'🏦', title:'Term Loans', desc:'Borrow a lump sum repaid over a fixed term. Ideal for planned investments, refits, or business acquisitions.', tag:'6 months – 10 years', tagCls:'tag-gold' },
  { icon:'🔒', title:'Secured Loans', desc:'Use business or personal assets as security to unlock higher loan amounts and lower interest rates.', tag:'Higher limits available', tagCls:'tag-gold' },
  { icon:'⚡', title:'Unsecured Loans', desc:'No collateral needed. Quick decisions with funds in your account within 24–48 hours in many cases.', tag:'Fast turnaround', tagCls:'tag-green' },
  { icon:'🔄', title:'Working Capital Loans', desc:'Bridge cash flow gaps, cover seasonal dips, or fund day-to-day operations without disrupting growth.', tag:'Flexible terms', tagCls:'tag-gray', id:'working' },
  { icon:'🧾', title:'Invoice Finance', desc:'Release cash tied up in unpaid invoices. Get up to 90% of invoice value within 24 hours of issue.', tag:'Up to 90% advance', tagCls:'tag-gold' },
  { icon:'🚀', title:'Startup Loans', desc:'Government-backed loans of up to £25,000 for new businesses. Comes with free business mentoring.', tag:'Gov-backed scheme', tagCls:'tag-green', id:'startup' },
  { icon:'🏗️', title:'Asset Finance', desc:'Finance equipment, vehicles, or machinery without the upfront cost. Spread payments over the asset\'s useful life.', tag:'Preserve cash flow', tagCls:'tag-gray' },
  { icon:'🏠', title:'Commercial Mortgages', desc:'Buy or refinance business premises. We compare deals from specialist commercial lenders and high-street banks.', tag:'10–25 year terms', tagCls:'tag-gold' },
  { icon:'💳', title:'Revenue-Based Finance', desc:'Repay as a percentage of monthly revenue. Great for businesses with strong recurring income but limited assets.', tag:'Repay at your pace', tagCls:'tag-green' },
]

const STEPS = [
  { n:'1', title:'Tell us about your business', desc:'Complete a short profile — under 5 minutes. No credit check at this stage.' },
  { n:'2', title:'See your matches', desc:'View personalised loan offers from our panel of 200+ lenders, ranked by suitability.' },
  { n:'3', title:'Apply & get support', desc:'Apply with one click. Your dedicated advisor guides you through any queries or documentation.' },
  { n:'4', title:'Receive funds', desc:'Once approved, funds can land in as little as 24 hours.' },
]

const FAQ = [
  { q:'Will applying affect my credit score?', a:'Our initial matching process uses a soft credit search, which does not affect your credit score. A hard search only occurs when you formally apply to a specific lender.' },
  { q:'How quickly can I get funded?', a:'Some unsecured lenders can transfer funds within 24 hours of approval. Secured and larger loans typically take 1–4 weeks depending on due diligence requirements.' },
  { q:'Do I need to be profitable to apply?', a:'Not always. Many lenders assess cash flow and growth trajectory rather than pure profitability. Startups may qualify for government-backed schemes even without trading history.' },
  { q:'Is Tharaa a lender?', a:'No. Tharaa is a credit broker. We introduce businesses to our panel of lenders and finance providers, but we do not lend money ourselves. This means we can compare the whole market for you.' },
  { q:'What is the minimum/maximum loan available?', a:'Our panel supports loans from £1,000 up to £20 million depending on the product and lender. Most small business loans range between £10,000 and £500,000.' },
]

export default function BusinessLoans() {
  return (
    <>
      <PageHero
        badge="Business Loans"
        title="Find the right business loan for your needs"
        subtitle="Compare loans from 200+ lenders — secured, unsecured, asset finance, invoice finance, and more. One application, multiple offers."
        actions={[
          <Link key="cta" to="/register" className="btn btn-gold btn-lg">Check my eligibility</Link>,
          <a key="scroll" href="#types" className="btn btn-outline-white">See loan types ↓</a>
        ]}
      />

      {/* LOAN TYPES */}
      <section className="section" id="types">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">Loan products</p>
            <h2>Loan types we can help with</h2>
          </div>
          <div className="grid-3">
            {LOAN_TYPES.map(l => (
              <div key={l.title} id={l.id} className="product-card" style={{ background:'#fff', border:'1.5px solid #EBEBEB', borderRadius:8, padding:28, transition:'all 0.18s' }}>
                <div style={{ fontSize:'2rem', marginBottom:16 }}>{l.icon}</div>
                <h3 style={{ marginBottom:8 }}>{l.title}</h3>
                <p style={{ fontSize:'0.88rem', marginBottom:12 }}>{l.desc}</p>
                <span className={`tag ${l.tagCls}`}>{l.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">Process</p>
            <h2>Getting a business loan with Tharaa</h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24 }} className="steps-grid">
            {STEPS.map(s => (
              <div key={s.n} style={{ textAlign:'center' }}>
                <div style={{ width:56, height:56, borderRadius:4, background:'#000', color:'#C9A84C', fontSize:'1.2rem', fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>{s.n}</div>
                <h4 style={{ marginBottom:8 }}>{s.title}</h4>
                <p style={{ fontSize:'0.87rem' }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:700px){.steps-grid{grid-template-columns:1fr 1fr!important}}`}</style>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">Why Tharaa</p>
            <h2>Tharaa vs. going direct to a bank</h2>
          </div>
          <div style={{ overflowX:'auto' }}>
            <table className="compare-table">
              <thead><tr>
                <th>Feature</th>
                <th>Tharaa</th>
                <th>High Street Bank</th>
              </tr></thead>
              <tbody>
                {[
                  ['Access to multiple lenders','✓ 200+ lenders','✗ One lender only'],
                  ['Soft credit check to browse','✓ No hard check','✗ Hard check upfront'],
                  ['Time to first offer','✓ Under 5 minutes','✗ Days to weeks'],
                  ['Dedicated advisor','✓ Included free','✗ Relationship manager (variable)'],
                  ['Grants & equity alongside loans','✓ All in one place','✗ Not offered'],
                  ['Cost to apply','✓ Free','Free (but time cost is high)'],
                ].map(([f,t,b]) => (
                  <tr key={f}>
                    <td>{f}</td>
                    <td><span className="check">{t}</span></td>
                    <td><span className={b.startsWith('✗') ? 'cross' : ''}>{b}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-light">
        <div className="container" style={{ maxWidth:760 }}>
          <div className="text-center mb-56">
            <p className="feature-tag">FAQ</p>
            <h2>Frequently asked questions</h2>
          </div>
          <Accordion items={FAQ} />
        </div>
      </section>

      <CtaBand title="Ready to compare business loans?" subtitle="It's free, fast, and doesn't affect your credit score." btnLabel="Check my eligibility →" btnTo="/register" />
    </>
  )
}
