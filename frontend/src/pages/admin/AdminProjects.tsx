import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, ArrowLeft, FolderKanban } from 'lucide-react'
import api, { projectsAPI } from '../../utils/api'
import toast from 'react-hot-toast'

interface Project {
  _id: string
  title: string
  description: string
  images: string[]
  category: string
}

const AdminProjects = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    imageFiles: [] as File[],
  })

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await projectsAPI.getAll()
      setProjects(response.data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      let images: string[] = []

      // If new files selected, upload them; else keep existing images on edit
      if (formData.imageFiles && formData.imageFiles.length > 0) {
        const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
        const maxBytes = 5 * 1024 * 1024
        const uploaded: string[] = []
        for (const file of formData.imageFiles) {
          if (!allowed.includes(file.type)) {
            throw new Error('Invalid file type. Allowed: jpg, jpeg, png, webp')
          }
          if (file.size > maxBytes) {
            throw new Error('File is too large. Maximum size is 5MB')
          }
          try {
            const fd = new FormData()
            fd.append('file', file)
            const res = await api.post('/upload', fd, {
              headers: { 'Content-Type': 'multipart/form-data' },
            })
            const url = (res.data?.url || res.data?.data?.url) as string | undefined
            if (!url) throw new Error('Upload failed: missing URL')
            uploaded.push(url)
          } catch (err: any) {
            const message = err?.response?.data?.message || err?.message || 'Upload failed'
            console.error('Upload error:', message, err)
            throw new Error(message)
          }
        }
        images = uploaded
      } else if (editingProject) {
        images = editingProject.images || []
      }

      if (editingProject) {
        await projectsAPI.update(editingProject._id, {
          title: formData.title,
          description: formData.description,
          images,
          category: formData.category,
        })
        toast.success('✅ Project updated successfully')
      } else {
        await projectsAPI.create({
          title: formData.title,
          description: formData.description,
          images,
          category: formData.category,
        })
        toast.success('✅ Project added successfully')
      }
      setShowModal(false)
      setEditingProject(null)
      setFormData({ title: '', description: '', category: 'General', imageFiles: [] })
      fetchProjects()
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Unexpected error'
      console.error('Error saving project:', message, error)
      toast.error(`❌ ${message}`)
    }
  }

  const handleEdit = (project: Project) => {
    setEditingProject(project)
    setFormData({
      title: project.title,
      description: project.description,
      category: project.category,
      imageFiles: [],
    })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    try {
      await projectsAPI.delete(id)
      toast.success('✅ Project deleted successfully')
      fetchProjects()
    } catch (error) {
      console.error('Error deleting project:', error)
      toast.error('❌ Failed to delete project')
    }
  }

  return (
    <div className="min-h-screen pt-20 relative bg-[#0a0a0b] text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.08),_transparent_60%)]" />
        <div className="absolute -top-32 -right-16 w-[420px] h-[420px] rounded-full blur-3xl opacity-25 bg-gradient-to-br from-brand-gold/40 to-brand-goldLight/20" />
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link
              to="/admin"
              className="p-2 hover:bg-white/50 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div>
              <h1 className="text-4xl font-bold mb-2 gradient-text flex items-center space-x-3">
                <FolderKanban className="w-8 h-8" />
                <span>Manage Projects</span>
              </h1>
              <p className="text-slate-300">Add, edit, or delete projects</p>
            </div>
          </div>
          <button
            onClick={() => {
              setEditingProject(null)
              setFormData({ title: '', description: '', category: 'General', imageFiles: [] })
              setShowModal(true)
            }}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <Plus className="w-5 h-5" />
            <span>Add Project</span>
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.images?.[0]}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-slate-600 text-sm mb-3 line-clamp-2">{project.description}</p>
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
                    {project.category}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(project)}
                      className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(project._id)}
                      className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-dark rounded-2xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto border border-white/10"
            >
              <h2 className="text-2xl font-bold mb-6 gradient-text">
                {editingProject ? 'Edit Project' : 'Add Project'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-300">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 text-slate-100 placeholder:text-slate-400 border border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-gold/60"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-300">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 text-slate-100 placeholder:text-slate-400 border border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-gold/60 resize-none"
                    rows={4}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-300">Project Images</label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => setFormData({ ...formData, imageFiles: Array.from(e.target.files || []) })}
                    className="w-full file:mr-4 file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-brand-gold file:to-brand-goldLight file:text-black file:px-4 file:py-2 file:font-semibold rounded-xl bg-black/30 text-slate-100 border border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-gold/60"
                  />
                  {editingProject && editingProject.images?.length > 0 && (
                    <p className="mt-2 text-xs text-slate-400">Existing images will be kept unless you upload new ones.</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-300">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 text-slate-100 border border-brand-gold/20 focus:outline-none focus:ring-2 focus:ring-brand-gold/60"
                  >
                    <option value="General">General</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Healthcare">Healthcare</option>
                  </select>
                </div>
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-gold to-brand-goldLight text-black rounded-xl font-semibold hover:shadow-premium transition-all"
                  >
                    {editingProject ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false)
                      setEditingProject(null)
                    }}
                    className="flex-1 px-6 py-3 glass-dark rounded-xl font-semibold border border-white/10 hover:shadow-premium transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminProjects


