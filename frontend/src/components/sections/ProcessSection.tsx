import { motion } from 'framer-motion'
import { PencilRuler, DraftingCompass, Calculator, Wrench, CheckCircle } from 'lucide-react'

const steps = [
  { title: 'Planning', icon: PencilRuler },
  { title: 'Design', icon: DraftingCompass },
  { title: 'Estimation', icon: Calculator },
  { title: 'Execution', icon: Wrench },
  { title: 'Handover', icon: CheckCircle },
]

export default function ProcessSection() {
  return (
    <section className="py-20 container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 gradient-text">Our Process</h2>
        <p className="text-xl text-slate-300">Clear, SaaS-style progression for transparency</p>
      </div>
      <div className="max-w-5xl mx-auto">
        <div className="relative">
          <div className="absolute left-0 right-0 top-8 h-1 bg-white/10" />
          <div className="grid grid-cols-5 gap-4 relative">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-gold to-brand-goldLight text-black flex items-center justify-center shadow-premium">
                  <s.icon className="w-7 h-7" />
                </div>
                <div className="mt-3 font-semibold">{s.title}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
