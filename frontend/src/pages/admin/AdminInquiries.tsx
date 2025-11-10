import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, Trash2, CheckCircle, Clock } from 'lucide-react'
import { inquiriesAPI } from '../../utils/api'

interface Inquiry {
  _id: string
  name: string
  email: string
  phone: string
  message: string
  status: 'new' | 'contacted' | 'resolved'
  createdAt: string
}

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'new' | 'contacted' | 'resolved'>('all')

  useEffect(() => {
    fetchInquiries()
  }, [])

  const fetchInquiries = async () => {
    try {
      const response = await inquiriesAPI.getAll()
      setInquiries(response.data || [])
    } catch (error) {
      console.error('Error fetching inquiries:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await inquiriesAPI.update(id, { status })
      fetchInquiries()
    } catch (error) {
      console.error('Error updating inquiry:', error)
      alert('Failed to update inquiry status')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this inquiry?')) return
    try {
      await inquiriesAPI.delete(id)
      fetchInquiries()
    } catch (error) {
      console.error('Error deleting inquiry:', error)
      alert('Failed to delete inquiry')
    }
  }

  const filteredInquiries = filter === 'all' 
    ? inquiries 
    : inquiries.filter(inq => inq.status === filter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-600'
      case 'contacted':
        return 'bg-yellow-100 text-yellow-600'
      case 'resolved':
        return 'bg-green-100 text-green-600'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new':
        return <Clock className="w-4 h-4" />
      case 'contacted':
        return <Mail className="w-4 h-4" />
      case 'resolved':
        return <CheckCircle className="w-4 h-4" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-20">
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
                <Mail className="w-8 h-8" />
                <span>Manage Inquiries</span>
              </h1>
              <p className="text-slate-600">View and manage contact form submissions</p>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          {(['all', 'new', 'contacted', 'resolved'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                filter === status
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl'
                  : 'glass hover:shadow-xl'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)} ({status === 'all' ? inquiries.length : inquiries.filter(i => i.status === status).length})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="text-center py-20 glass rounded-2xl">
            <Mail className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <p className="text-xl text-slate-600">No inquiries found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredInquiries.map((inquiry, index) => (
              <motion.div
                key={inquiry._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="glass rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-2">
                      <h3 className="text-xl font-bold">{inquiry.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1 ${getStatusColor(inquiry.status)}`}>
                        {getStatusIcon(inquiry.status)}
                        <span>{inquiry.status.charAt(0).toUpperCase() + inquiry.status.slice(1)}</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-slate-600 text-sm">
                      <a href={`mailto:${inquiry.email}`} className="hover:text-blue-600 transition-colors">
                        {inquiry.email}
                      </a>
                      <a href={`tel:${inquiry.phone}`} className="hover:text-blue-600 transition-colors">
                        {inquiry.phone}
                      </a>
                      <span>{new Date(inquiry.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(inquiry._id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-slate-700 mb-4 whitespace-pre-wrap">{inquiry.message}</p>
                <div className="flex flex-wrap gap-2">
                  {(['new', 'contacted', 'resolved'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(inquiry._id, status)}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                        inquiry.status === status
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                          : 'glass hover:shadow-lg'
                      }`}
                    >
                      Mark as {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminInquiries

