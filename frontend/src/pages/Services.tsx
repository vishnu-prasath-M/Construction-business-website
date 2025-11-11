import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Hammer, Users, ClipboardList, DraftingCompass, Zap } from 'lucide-react'
import { servicesAPI } from '../utils/api'
import CTASection from '../components/ui/CTASection'

const iconMap: Record<string, any> = {
  hammer: Hammer,
  users: Users,
  'clipboard-list': ClipboardList,
  'drafting-compass': DraftingCompass,
  zap: Zap,
}

const Services = () => {
  const [services, setServices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await servicesAPI.getAll()
        setServices(response.data || [])
      } catch (error) {
        // errors are toasted globally
      } finally {
        setLoading(false)
      }
    }
    fetchServices()
  }, [])

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_60%)]"></div>
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '22px 22px'
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 gradient-text">Our Services</h1>
            <p className="text-xl text-slate-300">
              Comprehensive construction solutions tailored to meet your unique needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 container mx-auto px-4">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl p-8 animate-pulse">
                <div className="w-16 h-16 bg-white/10 rounded-xl mb-6" />
                <div className="h-6 bg-white/10 rounded w-2/3 mb-3" />
                <div className="h-4 bg-white/10 rounded w-full mb-2" />
                <div className="h-4 bg-white/10 rounded w-5/6" />
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Dummy sample card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -15, scale: 1.03 }}
              className="glass-dark rounded-2xl p-8 hover:shadow-premium transition-all duration-300 cursor-pointer group border border-white/10"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-brand-gold to-brand-goldLight rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Hammer className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all">
                Sample Service
              </h3>
              <p className="text-slate-300 leading-relaxed">
                A placeholder service to demonstrate the card layout and styles.
              </p>
            </motion.div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Hammer
              return (
                <motion.div
                  key={service._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -15, scale: 1.03 }}
                  className="glass-dark rounded-2xl p-8 hover:shadow-premium transition-all duration-300 cursor-pointer group border border-white/10"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gradient-to-br from-brand-gold to-brand-goldLight rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  >
                    <Icon className="w-8 h-8 text-black" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">{service.description}</p>
                </motion.div>
              )
            })}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  )
}

export default Services

