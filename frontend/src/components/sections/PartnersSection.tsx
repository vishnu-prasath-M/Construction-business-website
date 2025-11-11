import { motion } from 'framer-motion'

const logos = [
  { name: 'UltraTech', url: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/UltraTech_Cement_logo.svg' },
  { name: 'JSW Steel', url: 'https://upload.wikimedia.org/wikipedia/commons/9/99/JSW_steel_logo.svg' },
  { name: 'Asian Paints', url: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Asian_Paints_logo.svg' },
  { name: 'TATA Steel', url: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Tata_Logo.svg' },
]

export default function PartnersSection() {
  return (
    <section className="py-20 container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 gradient-text">Materials & Partners</h2>
        <p className="text-xl text-slate-300">We trust only the best brands</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
        {logos.map((l, i) => (
          <motion.div
            key={l.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass-dark rounded-xl p-4 border border-white/10 hover:shadow-premium"
          >
            <img src={l.url} alt={l.name} className="w-full h-12 object-contain opacity-80 hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
