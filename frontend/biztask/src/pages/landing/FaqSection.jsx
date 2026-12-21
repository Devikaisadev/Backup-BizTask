import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '../../data/biztaskData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mx-auto max-w-[760px] py-20 md:py-[120px]" id="faq">
      <div className="mx-auto max-w-[760px] px-6">
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 font-body text-[13px] font-semibold tracking-[0.16em] text-muted uppercase">
            Frequently asked questions
          </p>
          <h2 className="mt-0 font-display text-[clamp(32px,4vw,48px)] font-bold leading-[1.1] tracking-[-0.02em] text-ink">
            Questions, answered.
          </h2>
        </motion.div>

        <div>
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="border-t border-line last:border-b">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[18px] font-semibold text-ink transition-colors hover:text-black"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <motion.span
                    className="inline-block text-[26px] font-light leading-none text-muted"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="max-w-[620px] pb-6 text-[15px] text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
