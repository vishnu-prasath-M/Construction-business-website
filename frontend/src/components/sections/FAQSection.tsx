import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'Do you provide turnkey construction?', a: 'Yes, we manage the full lifecycle from design to handover.' },
  { q: 'Are estimates free?', a: 'Yes, consultations and basic estimates are provided free of charge.' },
  { q: 'Do you handle approvals?', a: 'We coordinate permits, compliance, and statutory approvals as needed.' },
  { q: 'What are your payment terms?', a: 'Milestone-based payments aligned to transparent progress updates.' },
]

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="py-20 container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 gradient-text">FAQ</h2>
        <p className="text-xl text-slate-300">Answers to common questions</p>
      </div>
      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="glass-dark rounded-xl border border-white/10">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left"
            >
              <span className="font-semibold">{f.q}</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${open === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-5 pb-4 text-slate-300"
                >
                  {f.a}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}
