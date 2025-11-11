import { motion } from 'framer-motion'
import { Hammer, Users, ClipboardList, DraftingCompass, Zap, Ruler } from 'lucide-react'

const services = [
  { title: 'General Construction', desc: 'End-to-end building solutions with stringent quality control.', icon: Hammer },
  { title: 'Architectural Design', desc: 'Modern, functional designs aligned to your vision.', icon: DraftingCompass },
  { title: 'Project Management', desc: 'On-time delivery with transparent tracking and milestones.', icon: ClipboardList },
  { title: 'Electrical & Plumbing', desc: 'Certified MEP services for safety and reliability.', icon: Zap },
  { title: 'Structural Engineering', desc: 'Robust frameworks and precise calculations.', icon: Ruler },
  { title: 'Renovation & Remodeling', desc: 'Transform spaces with premium finishes.', icon: Users },
]

export default function ServicesSection() {
  return (
    <section className="py-20 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 gradient-text">Our Services</h2>
        <p className="text-xl text-slate-300">Premium construction solutions crafted for excellence</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass-dark rounded-2xl p-6 hover:shadow-premium border border-white/10"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-brand-gold to-brand-goldLight rounded-xl flex items-center justify-center mb-4">
              <s.icon className="w-7 h-7 text-black" />
            </div>
            <h3 className="text-xl font-bold mb-2">{s.title}</h3>
            <p className="text-slate-300">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
