import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', business:'', country:'United Kingdom', goal:'Business loan' })
  const [done, setDone] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await fetch('/api/register', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
    } catch(_) {}
    setDone(true)
  }

  if (done) return (
    <section style={{ minHeight:'calc(100vh - 72px)', display:'flex', alignItems:'center', justifyContent:'center', background:'#F6F6F6', padding:'60px 24px' }}>
      <div style={{ textAlign:'center', background:'#fff', border:'1.5px solid #EBEBEB', borderRadius:8, padding:'48px 40px', maxWidth:480 }}>
        <div style={{ fontSize:'3rem', marginBottom:16 }}>🎉</div>
        <h2 style={{ marginBottom:12 }}>Welcome to Tharaa!</h2>
        <p style={{ marginBottom:32 }}>Your account is being set up. Check your email for next steps.</p>
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </div>
    </section>
  )

  return (
    <section style={{ background:'#F6F6F6', minHeight:'calc(100vh - 72px)', display:'flex', alignItems:'center', padding:'60px 0' }}>
      <div className="container">
        <div style={{ maxWidth:560, margin:'0 auto' }}>
          <div className="text-center mb-40">
            <span style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(201,168,76,0.12)', color:'#C9A84C', border:'1px solid rgba(201,168,76,0.25)', fontSize:'0.74rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', padding:'6px 14px', borderRadius:4, marginBottom:16 }}>
              ✦ Join 300,000+ businesses
            </span>
            <h1 style={{ marginTop:16, fontSize:'2rem' }}>Create your free account</h1>
            <p className="lead mt-16">Get matched with funding, grants, and savings in under 5 minutes. No credit check to browse.</p>
          </div>
          <form className="form-card" onSubmit={handleSubmit}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
              <div className="form-group">
                <label>First name</label>
                <input type="text" placeholder="Jane" required value={form.firstName} onChange={e=>setForm({...form,firstName:e.target.value})} />
              </div>
              <div className="form-group">
                <label>Last name</label>
                <input type="text" placeholder="Smith" required value={form.lastName} onChange={e=>setForm({...form,lastName:e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label>Business email</label>
              <input type="email" placeholder="jane@business.com" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
            </div>
            <div className="form-group">
              <label>Business name</label>
              <input type="text" placeholder="Smith & Co Ltd" required value={form.business} onChange={e=>setForm({...form,business:e.target.value})} />
            </div>
            <div className="form-group">
              <label>Country</label>
              <select value={form.country} onChange={e=>setForm({...form,country:e.target.value})}>
                <option>United Kingdom</option>
                <option>Ireland</option>
                <option>United States</option>
                <option>Canada</option>
                <option>Australia</option>
                <option>South Africa</option>
              </select>
            </div>
            <div className="form-group">
              <label>What are you looking for?</label>
              <select value={form.goal} onChange={e=>setForm({...form,goal:e.target.value})}>
                <option>Business loan</option>
                <option>Grant funding</option>
                <option>Equity investment</option>
                <option>Save on business expenses</option>
                <option>Multiple options</option>
              </select>
            </div>
            <button type="submit" className="btn btn-gold btn-lg btn-full">Create free account →</button>
            <p style={{ textAlign:'center', marginTop:16, fontSize:'0.83rem', color:'#AFAFAF' }}>
              By signing up you agree to our <Link to="/privacy" style={{ color:'#C9A84C', fontWeight:600 }}>Terms of Use</Link> and <Link to="/privacy" style={{ color:'#C9A84C', fontWeight:600 }}>Privacy Policy</Link>.
            </p>
          </form>
          <p style={{ textAlign:'center', marginTop:20, fontSize:'0.9rem' }}>
            Already have an account? <span style={{ color:'#000', fontWeight:700, cursor:'pointer' }}>Sign in</span>
          </p>
        </div>
      </div>
    </section>
  )
}
