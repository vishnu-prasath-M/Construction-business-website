import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Target, Eye, Users } from 'lucide-react'
import { teamAPI } from '../utils/api'

const About = () => {
  const [team, setTeam] = useState<any[]>([])

  // Lightweight count-up hook
  const useCountUp = (end: number, duration = 1200) => {
    const [value, setValue] = useState(0)
    useEffect(() => {
      let raf: number
      const start = performance.now()
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration)
        setValue(Math.floor(progress * end))
        if (progress < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
      return () => cancelAnimationFrame(raf)
    }, [end, duration])
    return value
  }

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await teamAPI.getAll()
        setTeam(response.data || [])
      } catch (error) {
        console.error('Error fetching team:', error)
      }
    }
    fetchTeam()
  }, [])

  return (
    <div className="pt-20 relative min-h-screen bg-[#0a0a0b] text-slate-100">
      {/* Background aesthetics */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.08),_transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.7) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
        <div className="absolute -top-32 -right-16 w-[480px] h-[480px] rounded-full blur-3xl opacity-30 bg-gradient-to-br from-brand-gold/40 to-brand-goldLight/20" />
        <div className="absolute -bottom-40 -left-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-20 bg-gradient-to-tr from-black to-brand-gold/20" />
      </div>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 gradient-text">About Us</h1>
            <p className="text-xl text-slate-300">
              Building excellence with passion, expertise, and dedication to quality
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats with Count Up */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[{ label: 'Years Experience', value: 20, suffix: '+' }, { label: 'Projects Completed', value: 500, suffix: '+' }, { label: 'Happy Clients', value: 100, suffix: '+' }, { label: 'Team Members', value: 50, suffix: '+' }].map((stat, i) => {
              const val = useCountUp(stat.value)
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="glass-dark rounded-2xl p-6 text-center border border-white/10"
                >
                  <div className="text-4xl md:text-5xl font-extrabold gradient-text mb-1">{val}{stat.suffix}</div>
                  <div className="text-sm md:text-base text-slate-300">{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-dark rounded-2xl p-8 border border-white/10"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-brand-gold to-brand-goldLight rounded-xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-3xl font-bold mb-4 gradient-text">Our Mission</h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              To deliver exceptional construction services that exceed client expectations while maintaining
              the highest standards of quality, safety, and professionalism. We are committed to building
              lasting relationships with our clients through transparency, integrity, and outstanding workmanship.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-dark rounded-2xl p-8 border border-white/10"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-brand-gold to-brand-goldLight rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-3xl font-bold mb-4 gradient-text">Our Vision</h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              To be the leading construction company recognized for innovation, sustainability, and excellence.
              We envision a future where every project we undertake contributes to building better communities
              and creating spaces that inspire and enrich lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.10),transparent_60%)]" />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.3) 12%, transparent 12%), linear-gradient(225deg, rgba(255,255,255,0.3) 12%, transparent 12%)', backgroundSize: '24px 24px' }} />
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand-gold to-brand-goldLight rounded-xl mb-4">
              <Users className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Our Team</h2>
            <p className="text-xl text-slate-300">Meet the experts behind our success</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass-dark rounded-2xl overflow-hidden hover:shadow-premium transition-all duration-300 border border-white/10"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-brand-gold font-semibold mb-3">{member.role}</p>
                  <p className="text-slate-300 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Our Values</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Quality',
              description: 'We never compromise on quality, ensuring every project meets the highest standards.',
            },
            {
              title: 'Integrity',
              description: 'Honesty and transparency guide all our business practices and client relationships.',
            },
            {
              title: 'Innovation',
              description: 'We embrace new technologies and methods to deliver cutting-edge solutions.',
            },
          ].map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-dark rounded-2xl p-6 text-center border border-white/10"
            >
              <h3 className="text-2xl font-bold mb-3 gradient-text">{value.title}</h3>
              <p className="text-slate-300">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About


