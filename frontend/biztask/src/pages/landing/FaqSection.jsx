import { useState } from 'react';
import { FAQS } from '../../data/landingData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq" id="faq">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <div className="faq-head">
          <p className="kicker">Frequently asked questions</p>
          <h2>Questions, answered.</h2>
        </div>

        <div>
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span
                    className="faq-plus"
                    style={{
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="faq-body">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
