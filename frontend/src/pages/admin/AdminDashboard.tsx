import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Settings, FolderKanban, Users, Mail, LogOut, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { servicesAPI, projectsAPI, teamAPI, inquiriesAPI } from '../../utils/api'
import CountUp from '../../components/ui/CountUp'

const AdminDashboard = () => {
  const { logout } = useAuth()
  const [stats, setStats] = useState({
    services: 0,
    projects: 0,
    team: 0,
    inquiries: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [servicesRes, projectsRes, teamRes, inquiriesRes] = await Promise.all([
          servicesAPI.getAll(),
          projectsAPI.getAll(),
          teamAPI.getAll(),
          inquiriesAPI.getAll(),
        ])
        setStats({
          services: servicesRes.data?.length || 0,
          projects: projectsRes.data?.length || 0,
          team: teamRes.data?.length || 0,
          inquiries: inquiriesRes.data?.length || 0,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const cards = [
    {
      title: 'Services',
      count: stats.services,
      icon: Settings,
      color: 'from-blue-600 to-blue-400',
      link: '/admin/services',
    },
    {
      title: 'Projects',
      count: stats.projects,
      icon: FolderKanban,
      color: 'from-purple-600 to-purple-400',
      link: '/admin/projects',
    },
    {
      title: 'Team Members',
      count: stats.team,
      icon: Users,
      color: 'from-pink-600 to-pink-400',
      link: '/admin/team',
    },
    {
      title: 'Inquiries',
      count: stats.inquiries,
      icon: Mail,
      color: 'from-green-600 to-green-400',
      link: '/admin/inquiries',
    },
  ]

  return (
    <div className="min-h-screen pt-20 relative bg-[#0a0a0b] text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_60%)]" />
        <div className="absolute -top-32 -right-16 w-[420px] h-[420px] rounded-full blur-3xl opacity-25 bg-gradient-to-br from-brand-gold/40 to-brand-goldLight/20" />
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-extrabold mb-2 gradient-text flex items-center space-x-3">
              <LayoutDashboard className="w-8 h-8" />
              <span>Admin Dashboard</span>
            </h1>
            <p className="text-slate-300">Manage your construction company website</p>
          </motion.div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            onClick={logout}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-brand-gold to-brand-goldLight text-black rounded-xl font-semibold transition-all duration-300 hover:shadow-premium"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </motion.button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-gold"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <Link to={card.link}>
                    <div className="glass-dark rounded-2xl p-6 hover:shadow-premium transition-all duration-300 cursor-pointer border border-white/10">
                      <div className={`w-14 h-14 bg-gradient-to-br from-brand-gold to-brand-goldLight rounded-xl flex items-center justify-center mb-4`}>
                        <Icon className="w-7 h-7 text-black" />
                      </div>
                      <h3 className="text-2xl font-extrabold mb-1"><CountUp end={card.count} /></h3>
                      <p className="text-slate-300 font-semibold">{card.title}</p>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 glass-dark rounded-2xl p-8 border border-white/10"
        >
          <h2 className="text-2xl font-bold mb-4 gradient-text">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((card) => (
              <Link
                key={card.title}
                to={card.link}
                className="px-6 py-3 bg-gradient-to-r from-brand-gold to-brand-goldLight text-black rounded-xl font-semibold hover:shadow-premium hover:scale-105 transition-all duration-300 text-center"
              >
                Manage {card.title}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminDashboard


