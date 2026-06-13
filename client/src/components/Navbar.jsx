import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/business-loans', label: 'Business Loans' },
  { to: '/grants', label: 'Grants' },
  { to: '/equity', label: 'Equity Finance' },
  { to: '/savings', label: 'Save & Compare' },
  { to: '/about', label: 'About' },
]

const styles = {
  navbar: { position:'sticky', top:0, zIndex:1000, background:'#fff', borderBottom:'1px solid #EBEBEB' },
  inner: { display:'flex', alignItems:'center', justifyContent:'space-between', height:72 },
  logo: { display:'flex', alignItems:'center', gap:10, fontSize:'1.4rem', fontWeight:900, color:'#000', letterSpacing:'-0.04em', textDecoration:'none' },
  logoIcon: { width:32, height:32, background:'#000', borderRadius:4, display:'flex', alignItems:'center', justifyContent:'center', color:'#C9A84C', fontSize:'1rem', fontWeight:900, flexShrink:0 },
  links: { display:'flex', gap:32, listStyle:'none' },
  actions: { display:'flex', alignItems:'center', gap:16 },
  signin: { fontSize:'0.9rem', fontWeight:600, color:'#545454', cursor:'pointer' },
  hamburger: { display:'none', flexDirection:'column', gap:5, cursor:'pointer', background:'none', border:'none', padding:4 },
  bar: { width:24, height:2, background:'#000', borderRadius:1, display:'block' },
  mobileMenu: { borderTop:'1px solid #EBEBEB', background:'#fff', padding:'16px 24px 24px', display:'flex', flexDirection:'column' },
  mobileLink: { fontSize:'0.95rem', fontWeight:600, color:'#545454', padding:'12px 0', borderBottom:'1px solid #EBEBEB', display:'block' },
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const activeStyle = { color: '#000' }

  return (
    <nav style={styles.navbar}>
      <div className="container">
        <div style={styles.inner}>
          <Link to="/" style={styles.logo}>
            <div style={styles.logoIcon}>ث</div>
            Tharaa
          </Link>

          <ul style={styles.links} className="nav-links-desktop">
            {NAV_LINKS.map(l => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to==='/'} style={({isActive}) => ({ fontSize:'0.9rem', fontWeight:600, color: isActive ? '#000' : '#545454', transition:'color 0.18s' })}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div style={styles.actions} className="nav-actions-desktop">
            <span style={styles.signin}>Sign in</span>
            <Link to="/register" className="btn btn-primary btn-sm">Get started</Link>
          </div>

          <button style={styles.hamburger} onClick={() => setOpen(!open)} aria-label="Menu" className="hamburger-btn">
            <span style={styles.bar}/>
            <span style={styles.bar}/>
            <span style={styles.bar}/>
          </button>
        </div>

        {open && (
          <div style={styles.mobileMenu}>
            {NAV_LINKS.map(l => (
              <Link key={l.to} to={l.to} style={styles.mobileLink} onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
            <Link to="/register" style={{...styles.mobileLink, color:'#C9A84C', borderBottom:'none', marginTop:8}} onClick={() => setOpen(false)}>
              Get started →
            </Link>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 820px) {
          .nav-links-desktop, .nav-actions-desktop { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        @media (min-width: 821px) {
          .hamburger-btn { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
