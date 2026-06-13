import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'

const VALUES = [
  { icon:'🔎', title:'Transparency', desc:'We always disclose how we\'re paid and make sure you understand every product before you commit.' },
  { icon:'🤝', title:'Partnership', desc:'We succeed when you succeed. Our advisors are incentivised to find the right fit, not just any fit.' },
  { icon:'💡', title:'Innovation', desc:'We continuously invest in technology to surface better matches, faster, with less friction for you.' },
]

const REGIONS = ['🇬🇧 United Kingdom','🇮🇪 Ireland','🇺🇸 United States','🇨🇦 Canada','🇦🇺 Australia','🇿🇦 South Africa']

export default function About() {
  const [form, setForm] = useState({ name:'', email:'', role:'Business owner', message:'' })
  const [sent, setSent] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
    } catch(_) {}
    setSent(true)
  }

  return (
    <>
      <PageHero
        badge="About us"
        title="We're on a mission to level the playing field for business finance"
        subtitle="Tharaa was founded because access to capital shouldn't depend on who you know or which bank you happen to use."
      />

      {/* STORY */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <p className="feature-tag">Our story</p>
              <h2>Born from frustration with broken business finance</h2>
              <p style={{ marginTop:12 }}>Our founders spent years watching brilliant businesses fail — not for lack of ambition, but because they couldn't navigate the fragmented, opaque world of business finance. Banks said no without explanation. Grants were buried in government websites. Investors were impossible to reach.</p>
              <p style={{ marginTop:16 }}>Tharaa was built to change that. Today we're one of the region's leading business finance platforms, with offices in London, Dubai, New York, Toronto, Sydney, and Cape Town.</p>
            </div>
            <div style={{ borderRadius:8, background:'#F9F3E3', border:'1.5px solid #EDD689', aspectRatio:'4/3', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'5rem' }}>🌍</div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center mb-56">
            <p className="feature-tag">Our principles</p>
            <h2>What we stand for</h2>
          </div>
          <div className="grid-3">
            {VALUES.map(v => (
              <div key={v.title} style={{ background:'#fff', border:'1.5px solid #EBEBEB', borderRadius:8, padding:28, textAlign:'center' }}>
                <div style={{ fontSize:'2.5rem', marginBottom:16 }}>{v.icon}</div>
                <h3 style={{ marginBottom:10 }}>{v.title}</h3>
                <p style={{ fontSize:'0.9rem' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADVISORS */}
      <section className="section" id="advisors">
        <div className="container">
          <div className="grid-2">
            <div style={{ borderRadius:8, background:'#E6F4EE', border:'1.5px solid #a3d9bc', aspectRatio:'4/3', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'5rem' }}>🤝</div>
            <div>
              <p className="feature-tag">For advisors & accountants</p>
              <h2>Partner with Tharaa and add value to every client</h2>
              <p style={{ marginTop:12 }}>Hundreds of accounting firms, IFAs, and business advisors use Tharaa to offer funding and savings services to their clients — at no cost to them.</p>
              <ul className="feature-list mt-24">
                <li>White-label client portal branded to your practice</li>
                <li>Earn referral fees on successful funding placements</li>
                <li>Dedicated partner support team and training</li>
                <li>Access the full funding market from one platform</li>
              </ul>
              <a href="#contact" className="btn btn-primary mt-32">Become a partner</a>
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL */}
      <section className="section bg-light">
        <div className="container text-center">
          <p className="feature-tag">Global presence</p>
          <h2 className="mb-16">A global footprint</h2>
          <p className="lead mb-40">Tharaa operates across six countries, helping businesses access funding in local markets.</p>
          <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:12 }}>
            {REGIONS.map(r => (
              <div key={r} style={{ background:'#fff', border:'1.5px solid #EBEBEB', borderRadius:6, padding:'16px 28px', fontWeight:700, fontSize:'0.9rem', color:'#141414' }}>{r}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="container" style={{ maxWidth:700 }}>
          <div className="text-center mb-56">
            <p className="feature-tag">Get in touch</p>
            <h2>Contact Tharaa</h2>
            <p className="lead mt-16">Whether you're a business, advisor, or partner — we'd love to hear from you.</p>
          </div>
          {sent ? (
            <div style={{ textAlign:'center', padding:'48px 40px', background:'#E6F4EE', border:'1.5px solid #a3d9bc', borderRadius:8 }}>
              <div style={{ fontSize:'3rem', marginBottom:16 }}>✅</div>
              <h3 style={{ marginBottom:8 }}>Message sent!</h3>
              <p>We'll be in touch within one business day.</p>
            </div>
          ) : (
            <form className="form-card" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your name</label>
                <input type="text" placeholder="Jane Smith" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
              </div>
              <div className="form-group">
                <label>Email address</label>
                <input type="email" placeholder="jane@company.com" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
              </div>
              <div className="form-group">
                <label>I am a...</label>
                <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
                  <option>Business owner</option>
                  <option>Accountant / Advisor</option>
                  <option>Broker</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="How can we help?" required value={form.message} onChange={e=>setForm({...form,message:e.target.value})} />
              </div>
              <button type="submit" className="btn btn-primary btn-lg btn-full">Send message</button>
            </form>
          )}
        </div>
      </section>

      <CtaBand tag="Join Tharaa" title="Join the Tharaa community" subtitle="300,000+ businesses trust us to find their funding. You're next." btnLabel="Get started free →" btnTo="/register" />
      <div id="careers" />
    </>
  )
}
