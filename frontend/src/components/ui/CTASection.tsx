import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CTASection() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.12),transparent_60%)]" />
      <div className="absolute inset-0 opacity-10"
           style={{
             backgroundImage:
               'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 1px)',
             backgroundSize: '24px 24px'
           }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-dark border border-white/10 rounded-2xl p-12 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl font-extrabold mb-4 gradient-text">Ready to Start Your Project?</h2>
          <p className="text-lg text-slate-300 mb-8">
            Let’s discuss your requirements and craft a plan tailored to your goals.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-brand-gold to-brand-goldLight text-black rounded-xl font-semibold hover:shadow-premium hover:scale-105 transition-all duration-300"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
