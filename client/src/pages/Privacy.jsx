import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'

const SECTIONS = [
  { title:'1. Who we are', body:'Tharaa Limited ("Tharaa", "we", "us") is committed to protecting and respecting your privacy. This policy explains how we collect, use, and protect your personal data when you use our platform.' },
  { title:'2. Data we collect', body:'We collect information you provide directly (name, email, business details), data from integrated accounting software (with your explicit consent), usage data from the platform, and technical data such as IP address and browser type.' },
  { title:'3. How we use your data', body:'We use your data to match you with appropriate funding and savings products, to communicate with you about your applications, to improve our platform, and to comply with our legal and regulatory obligations as an FCA-authorised credit broker.' },
  { title:'4. Sharing your data', body:'We share your data with lenders, investors, and grant bodies only when you choose to apply to a specific product. We do not sell your data to third parties for marketing purposes.' },
  { title:'5. Your rights', body:'You have the right to access, rectify, or delete your personal data at any time. To exercise these rights, contact us at privacy@tharaa.com.' },
]

const TERMS = [
  { title:'1. Services', body:'Tharaa provides a business finance comparison and matching platform. We act as a credit broker, not a lender. We do not provide financial advice; all information is provided for guidance only.' },
  { title:'2. Eligibility', body:'You must be at least 18 years old and a representative of a legitimately trading business to use our services. Guarantees and indemnities may be required by lenders.' },
  { title:'3. Commission disclosure', body:'We receive commission from finance providers (typically a fixed fee or percentage of the amount you receive) upon successful placement. We always disclose this and it does not affect the products we recommend to you.' },
  { title:'4. Intellectual property', body:'All content on the Tharaa platform, including text, logos, and software, is the intellectual property of Tharaa Limited and may not be reproduced without written permission.' },
  { title:'5. Complaints', body:'If you are unhappy with any aspect of our service, please contact complaints@tharaa.com. We aim to resolve all complaints within 8 weeks. If unresolved, you may refer your complaint to the Financial Ombudsman Service.' },
]

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy & Terms" subtitle="Last updated: June 2026" />
      <section className="section">
        <div className="container" style={{ maxWidth:760 }}>
          <h2 style={{ marginBottom:32 }}>Privacy Policy</h2>
          {SECTIONS.map(s => (
            <div key={s.title} style={{ marginBottom:32 }}>
              <h3 style={{ marginBottom:12 }}>{s.title}</h3>
              <p style={{ lineHeight:1.8 }}>{s.body}</p>
            </div>
          ))}
          <hr style={{ border:'none', borderTop:'1px solid #EBEBEB', margin:'48px 0' }} />
          <h2 id="terms" style={{ marginBottom:32 }}>Terms & Conditions</h2>
          {TERMS.map(s => (
            <div key={s.title} style={{ marginBottom:32 }}>
              <h3 style={{ marginBottom:12 }}>{s.title}</h3>
              <p style={{ lineHeight:1.8 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Any questions? We're here to help." btnLabel="Contact us →" btnTo="/about" />
    </>
  )
}
