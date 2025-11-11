import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { projectsAPI } from '../utils/api'

const ProjectDetail = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await projectsAPI.getBySlug(slug as string)
        setProject(res.data)
      } catch (error) {
        // Toasted globally
        navigate('/projects')
      } finally {
        setLoading(false)
      }
    }
    if (slug) fetchProject()
  }, [slug, navigate])

  return (
    <div className="pt-20">
      <section className="container mx-auto px-4 py-10">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center space-x-2 px-4 py-2 glass rounded-xl hover:shadow-lg transition-all mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        {loading ? (
          <div className="glass rounded-2xl p-8 animate-pulse">
            <div className="h-8 bg-slate-200/60 rounded w-2/3 mb-6" />
            <div className="h-64 bg-slate-200/60 rounded mb-6" />
            <div className="space-y-3">
              <div className="h-4 bg-slate-200/60 rounded w-full" />
              <div className="h-4 bg-slate-200/60 rounded w-5/6" />
              <div className="h-4 bg-slate-200/60 rounded w-4/6" />
            </div>
          </div>
        ) : (
          <AnimatePresence>
            {project && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="glass rounded-2xl p-8"
              >
                <h1 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">{project.title}</h1>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {(project.images || []).map((src: string, i: number) => (
                        <img key={i} src={src} alt={`${project.title} ${i + 1}`} className="rounded-xl w-full object-cover" />
                      ))}
                    </div>
                    <p className="text-slate-700 leading-relaxed">{project.description}</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Category</h3>
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
                        {project.category}
                      </span>
                    </div>
                    {project.year && (
                      <div>
                        <h3 className="text-lg font-semibold mb-2">Year</h3>
                        <p className="text-slate-700">{project.year}</p>
                      </div>
                    )}
                    {project.location && (
                      <div>
                        <h3 className="text-lg font-semibold mb-2">Location</h3>
                        <p className="text-slate-700">{project.location}</p>
                      </div>
                    )}
                    {project.tags && project.tags.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-2">Tags</h3>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((t: string, i: number) => (
                            <span key={i} className="px-3 py-1 bg-slate-100 rounded-full text-sm">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </section>
    </div>
  )
}

export default ProjectDetail


