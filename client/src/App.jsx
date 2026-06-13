import { Routes, Route, useEffect } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import BusinessLoans from './pages/BusinessLoans'
import Grants from './pages/Grants'
import Equity from './pages/Equity'
import Savings from './pages/Savings'
import About from './pages/About'
import Register from './pages/Register'
import Privacy from './pages/Privacy'

function ScrollToTop() {
  useEffect(() => { window.scrollTo(0, 0) })
  return null
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<><ScrollToTop /><Home /></>} />
          <Route path="/business-loans" element={<><ScrollToTop /><BusinessLoans /></>} />
          <Route path="/grants" element={<><ScrollToTop /><Grants /></>} />
          <Route path="/equity" element={<><ScrollToTop /><Equity /></>} />
          <Route path="/savings" element={<><ScrollToTop /><Savings /></>} />
          <Route path="/about" element={<><ScrollToTop /><About /></>} />
          <Route path="/register" element={<><ScrollToTop /><Register /></>} />
          <Route path="/privacy" element={<><ScrollToTop /><Privacy /></>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
