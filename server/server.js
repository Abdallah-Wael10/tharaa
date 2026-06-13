const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
const PORT = process.env.PORT || 5000

// ── Middleware ──────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:3000' }))
app.use(express.json())

// ── In-memory store (replace with a real DB in production) ──
const contacts = []
const registrations = []

// ── API Routes ──────────────────────────────────────────────

// Health check
app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, role, message } = req.body
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, and message are required' })
  }
  const entry = { id: contacts.length + 1, name, email, role, message, createdAt: new Date().toISOString() }
  contacts.push(entry)
  console.log('📬 New contact:', entry)
  res.status(201).json({ success: true, id: entry.id })
})

// Registration
app.post('/api/register', (req, res) => {
  const { firstName, lastName, email, business, country, goal } = req.body
  if (!firstName || !email || !business) {
    return res.status(400).json({ error: 'firstName, email, and business are required' })
  }
  const entry = { id: registrations.length + 1, firstName, lastName, email, business, country, goal, createdAt: new Date().toISOString() }
  registrations.push(entry)
  console.log('🚀 New registration:', entry)
  res.status(201).json({ success: true, id: entry.id })
})

// Funding calculator
app.post('/api/funding/calculate', (req, res) => {
  const { amount, revenue, age, purpose } = req.body
  if (!amount || !revenue) {
    return res.status(400).json({ error: 'amount and revenue are required' })
  }

  const amt = parseFloat(amount)
  const rev = parseFloat(revenue)
  const ratio = amt / rev

  let eligibility = 'high'
  let products = []

  if (ratio > 2) eligibility = 'low'
  else if (ratio > 1) eligibility = 'medium'

  if (age === 'Under 1 year') {
    products = ['Startup Loan (gov-backed)', 'Business Grant', 'Revenue-Based Finance']
  } else if (eligibility === 'high') {
    products = ['Term Loan', 'Asset Finance', 'Invoice Finance', 'Business Grant', 'Equity Finance']
  } else if (eligibility === 'medium') {
    products = ['Unsecured Loan', 'Revenue-Based Finance', 'Business Grant']
  } else {
    products = ['Business Grant', 'Startup Mentoring Programme']
  }

  res.json({
    eligibility,
    estimatedRate: eligibility === 'high' ? '6–12% APR' : eligibility === 'medium' ? '12–25% APR' : 'Varies',
    recommendedProducts: products,
    matchCount: products.length,
  })
})

// Get stats
app.get('/api/stats', (_, res) => {
  res.json({
    fundingArranged: '£1.5B+',
    businessesServed: '300,000+',
    savingsUnlocked: '£80M+',
    activeInvestors: 500,
    grantSchemes: 10000,
  })
})

// Serve built React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'public')))
  app.get('*', (_, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
  })
}

// ── Start ───────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✦ Tharaa API running on http://localhost:${PORT}`)
  console.log(`  GET  /api/health`)
  console.log(`  POST /api/contact`)
  console.log(`  POST /api/register`)
  console.log(`  POST /api/funding/calculate`)
  console.log(`  GET  /api/stats\n`)
})

module.exports = app
