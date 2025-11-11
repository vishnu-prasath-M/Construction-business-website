import { motion } from 'framer-motion'
import { ShieldCheck, Award, Clock, ThumbsUp } from 'lucide-react'

const items = [
  { icon: ShieldCheck, title: 'Trusted Quality', desc: 'ISO-grade processes and rigorous site supervision.' },
  { icon: Award, title: 'Premium Materials', desc: 'Top brand cement, steel, and finishes for longevity.' },
  { icon: Clock, title: 'On-Time Delivery', desc: 'Milestone-driven execution with transparent updates.' },
  { icon: ThumbsUp, title: 'Customer First', desc: 'Clear communication, fair pricing, and zero surprises.' },
]

export default function WhyChooseUsSection() {
  return (
    <section className="py-20 container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 gradient-text">Why Choose Us</h2>
        <p className="text-xl text-slate-300">Premium delivery with measurable excellence</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass-dark rounded-2xl p-6 border border-white/10"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold font-semibold mb-4">
              <it.icon className="w-4 h-4" />
              <span>Premium</span>
            </div>
            <h3 className="text-xl font-bold mb-2">{it.title}</h3>
            <p className="text-slate-300">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
