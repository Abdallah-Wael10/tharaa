import { useState } from 'react'
import { Link } from 'react-router-dom'
import StatsBanner from '../components/StatsBanner'
import CtaBand from '../components/CtaBand'

const FUNDING_CARDS = [
  { cls:'loans', icon:'💷', title:'Business Loans', desc:'Compare secured and unsecured loans from mainstream banks and alternative lenders. Fast decisions, competitive rates.', to:'/business-loans', cta:'Explore loans' },
  { cls:'grants', icon:'🏆', title:'Business Grants', desc:'Access thousands of grant opportunities including government schemes, innovation awards, and regional funds.', to:'/grants', cta:'Find grants' },
  { cls:'equity', icon:'📈', title:'Equity Finance', desc:'Connect with angel investors, venture capital, and crowdfunding platforms ready to back ambitious businesses.', to:'/equity', cta:'Raise equity' },
  { cls:'savings', icon:'🔄', title:'Save & Compare', desc:'Cut costs on insurance, banking, credit cards, and energy. Our comparison tools find the best deals automatically.', to:'/savings', cta:'Start saving' },
]

const STEPS = [
  { n:'1', title:'Create your profile', desc:'Tell us about your business in minutes. Connect your accounting software for richer matches.' },
  { n:'2', title:'Get matched', desc:'Our algorithm surfaces the most relevant loans, grants, and savings for your specific situation.' },
  { n:'3', title:'Apply with ease', desc:'Apply to multiple products simultaneously using a single smart application. No repetitive forms.' },
  { n:'4', title:'Get funded', desc:'Track progress in real time. Our expert team supports you from application to funds in your account.' },
]

const REVIEWS = [
  { initials:'EK', name:'Eimee K.', date:'May 2026', text:'"Tharaa matched us with a grant we had no idea existed. Within three weeks we had £45,000 in our account. Incredibly easy to use and the team were brilliant."' },
  { initials:'JC', name:'Joe C.', date:'May 2026', text:'"Rather than spending countless hours approaching lenders individually, Tharaa handled everything. Our advisor was responsive and guided us through every step."' },
  { initials:'VB', name:'V. Boddice, FCCA', date:'April 2026', text:'"As an accountant, Tharaa has made it so easy to help my clients access funding. The team goes above and beyond to get agreements over the line."' },
]

function FundingCard({ cls, icon, title, desc, to, cta }) {
  return (
    <div className={`funding-card ${cls}`} style={{ background:'#fff', border:'1.5px solid #EBEBEB', borderRadius:8, padding:'32px 24px', textAlign:'center', transition:'all 0.18s', cursor:'pointer' }}>
      <div style={{ width:60, height:60, borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', fontSize:'1.6rem', background: cls==='loans'?'#F9F3E3': cls==='grants'?'#E6F4EE': cls==='equity'?'#EEF3FE': '#F6F6F6' }}>{icon}</div>
      <h3 style={{ marginBottom:8 }}>{title}</h3>
      <p style={{ fontSize:'0.88rem' }}>{desc}</p>
      <Link to={to} className="btn btn-outline btn-sm mt-16 btn-full">{cta}</Link>
    </div>
  )
}

function ReviewCard({ initials, name, date, text }) {
  return (
    <div style={{ background:'#fff', borderRadius:8, border:'1.5px solid #EBEBEB', padding:'32px 24px' }}>
      <div style={{ color:'#C9A84C', fontSize:'1rem', marginBottom:12, letterSpacing:2 }}>★★★★★</div>
      <p style={{ fontSize:'0.9rem', color:'#545454', marginBottom:16, lineHeight:1.75 }}>{text}</p>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ width:40, height:40, borderRadius:4, background:'#000', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, color:'#C9A84C', fontSize:'0.82rem' }}>{initials}</div>
        <div>
          <div style={{ fontWeight:700, fontSize:'0.87rem', color:'#141414' }}>{name}</div>
          <div style={{ fontSize:'0.76rem', color:'#AFAFAF' }}>{date}</div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [form, setForm] = useState({ amount:'', revenue:'', age:'', purpose:'' })

  return (
    <>
      {/* HERO */}
      <section style={{ background:'#000', padding:'96px 0 80px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-40%', right:'-5%', width:700, height:700, background:'radial-gradient(circle, rgba(201,168,76,0.10) 0%, transparent 65%)', pointerEvents:'none' }} />
        <div className="container">
          <div className="grid-2" style={{ gap:64 }}>
            <div>
              <span style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(201,168,76,0.12)', color:'#C9A84C', border:'1px solid rgba(201,168,76,0.25)', fontSize:'0.74rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', padding:'6px 14px', borderRadius:4, marginBottom:20 }}>
                ✦ The smarter way to fund your business
              </span>
              <h1 style={{ color:'#fff', marginBottom:20 }}>Your business deserves better finance</h1>
              <p className="lead" style={{ color:'rgba(255,255,255,0.6)', marginBottom:40 }}>
                Tharaa matches your business with loans, grants, equity, and savings products from hundreds of providers — in minutes, not months.
              </p>
              <div style={{ display:'flex', gap:16, flexWrap:'wrap', marginBottom:48 }}>
                <Link to="/register" className="btn btn-gold btn-lg">Get started free</Link>
                <Link to="/business-loans" className="btn btn-outline-white btn-lg">Explore funding</Link>
              </div>
              <div style={{ display:'flex', gap:40, flexWrap:'wrap', paddingTop:32, borderTop:'1px solid rgba(255,255,255,0.1)' }}>
                {[['£1.5B+','Funding completed'],['300k+','Businesses served'],['£80M+','Savings unlocked']].map(([n,l]) => (
                  <div key={l}>
                    <div style={{ fontSize:'1.9rem', fontWeight:800, color:'#C9A84C', letterSpacing:'-0.03em' }}>{n}</div>
                    <div style={{ fontSize:'0.74rem', color:'rgba(255,255,255,0.4)', marginTop:4, textTransform:'uppercase', letterSpacing:'0.06em' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* FORM CARD */}
            <div className="form-card">
              <h3>What's your funding goal?</h3>
              <div className="form-group">
                <label>How much funding do you need?</label>
                <input type="number" placeholder="£ Amount" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} />
              </div>
              <div className="form-group">
                <label>Annual revenue</label>
                <input type="number" placeholder="£ Annual turnover" value={form.revenue} onChange={e=>setForm({...form,revenue:e.target.value})} />
              </div>
              <div className="form-group">
                <label>Business age</label>
                <select value={form.age} onChange={e=>setForm({...form,age:e.target.value})}>
                  <option value="">Select...</option>
                  <option>Under 1 year</option>
                  <option>1–2 years</option>
                  <option>2–5 years</option>
                  <option>5+ years</option>
                </select>
              </div>
              <div className="form-group">
                <label>Funding purpose</label>
                <select value={form.purpose} onChange={e=>setForm({...form,purpose:e.target.value})}>
                  <option value="">Select...</option>
                  <option>Business expansion</option>
                  <option>Cash flow</option>
                  <option>Equipment purchase</option>
                  <option>Property</option>
                  <option>Startup capital</option>
                </select>
              </div>
              <Link to="/register" className="btn btn-primary btn-lg btn-full">View my funding options →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FUNDING TYPES */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">What we offer</p>
            <h2>All the funding you need, in one place</h2>
            <p className="lead mt-16" style={{ maxWidth:540, margin:'16px auto 0' }}>
              From loans to grants to equity — Tharaa surfaces the best-fit options for your business.
            </p>
          </div>
          <div className="grid-4">
            {FUNDING_CARDS.map(c => <FundingCard key={c.title} {...c} />)}
          </div>
        </div>
      </section>

      <StatsBanner stats={[
        { num:'300,000+', label:'Businesses supported globally' },
        { num:'£1.5 Billion', label:'In funding arranged' },
        { num:'£80 Million+', label:'Saved for our customers' },
      ]} />

      {/* VIRTUAL CFO */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div style={{ borderRadius:8, background:'#000', border:'1.5px solid #000', aspectRatio:'4/3', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'8rem', color:'#C9A84C', fontWeight:900 }}>ث</div>
            <div>
              <p className="feature-tag">Your virtual CFO</p>
              <h2>All your financial matches, in one platform</h2>
              <p style={{ marginTop:12, marginBottom:16 }}>Tharaa acts like a CFO for your business, proactively matching you to the right products at the right time — without the six-figure salary.</p>
              <ul className="feature-list">
                <li>Get matched with funding options based on your real financial data</li>
                <li>Compare rates from 200+ lenders, investors, and grant bodies</li>
                <li>Track applications and manage everything from one dashboard</li>
                <li>Receive alerts when new grants or loans open that match your profile</li>
              </ul>
              <Link to="/register" className="btn btn-primary mt-32">Get started free</Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">How it works</p>
            <h2>From sign-up to funded in four steps</h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24 }} className="steps-grid">
            {STEPS.map((s, i) => (
              <div key={s.n} style={{ textAlign:'center', position:'relative' }}>
                <div style={{ width:56, height:56, borderRadius:4, background:'#000', color:'#C9A84C', fontSize:'1.2rem', fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>{s.n}</div>
                <h4 style={{ marginBottom:8 }}>{s.title}</h4>
                <p style={{ fontSize:'0.87rem' }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:700px){.steps-grid{grid-template-columns:1fr 1fr!important}}`}</style>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-bg">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">Customer stories</p>
            <h2>Trusted by thousands of businesses</h2>
          </div>
          <div className="grid-3">
            {REVIEWS.map(r => <ReviewCard key={r.name} {...r} />)}
          </div>
        </div>
      </section>

      {/* FOR ADVISORS */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <p className="feature-tag">For advisors & accountants</p>
              <h2>Grow your practice with Tharaa</h2>
              <p style={{ marginTop:12 }}>Offer funding and savings services to your clients without extra headcount. Tharaa gives you a white-label portal, dedicated support, and commission on successful placements.</p>
              <ul className="feature-list mt-24">
                <li>Branded client portal — looks and feels like your own</li>
                <li>Access to the full funding market, not just one bank</li>
                <li>Earn referral fees when clients are funded</li>
                <li>Ongoing deal management — we chase so you don't have to</li>
              </ul>
              <Link to="/about" className="btn btn-primary mt-32">Partner with Tharaa</Link>
            </div>
            <div style={{ borderRadius:8, background:'#F9F3E3', border:'1.5px solid #EDD689', aspectRatio:'4/3', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'5rem' }}>🤝</div>
          </div>
        </div>
      </section>

      <CtaBand tag="Join Tharaa today" title="Ready to grow your business?" subtitle="Join 300,000+ businesses already using Tharaa. It's free to get started." btnLabel="Get started for free →" btnTo="/register" />
    </>
  )
}
