import { useState } from 'react'
export default function Accordion({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div key={i} className="accordion-item">
          <button className="accordion-header" onClick={() => setOpen(open === i ? null : i)}>
            {item.q}
            <span style={{ fontSize:'1.4rem', color:'#AFAFAF', marginLeft:16 }}>{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <div className="accordion-body">{item.a}</div>}
        </div>
      ))}
    </div>
  )
}
