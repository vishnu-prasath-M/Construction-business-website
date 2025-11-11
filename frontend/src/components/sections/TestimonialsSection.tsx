import { motion } from 'framer-motion'

const testimonials = [
  { name: 'Anita Rao', role: 'Homeowner', rating: 5, img: 'https://i.pravatar.cc/100?img=1', text: 'Professional, transparent, and delivered ahead of schedule. Truly premium.' },
  { name: 'Rahul Mehta', role: 'Developer', rating: 5, img: 'https://i.pravatar.cc/100?img=2', text: 'Flawless execution and great communication throughout the project.' },
  { name: 'S. Narayan', role: 'Architect', rating: 4, img: 'https://i.pravatar.cc/100?img=3', text: 'Attention to detail with top-grade materials. Highly recommended.' },
  { name: 'Priya Singh', role: 'Entrepreneur', rating: 5, img: 'https://i.pravatar.cc/100?img=4', text: 'The team delivered a beautiful, durable workspace on time.' },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 gradient-text">Testimonials</h2>
        <p className="text-xl text-slate-300">What our clients say</p>
      </div>
      <div className="overflow-hidden">
        <motion.div
          className="flex gap-6"
          initial={{ x: 0 }}
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="min-w-[280px] max-w-sm glass-dark rounded-2xl p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full" />
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </div>
              <div className="flex mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-brand-gold">★</span>
                ))}
              </div>
              <p className="text-slate-300 text-sm">{t.text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
