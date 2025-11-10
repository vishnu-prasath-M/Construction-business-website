import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Auth API
export const authAPI = {
  login: async (username: string, password: string) => {
    const response = await api.post('/auth/login', { username, password })
    return response.data
  },
  logout: async () => {
    const response = await api.post('/auth/logout')
    return response.data
  },
  checkAuth: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },
}

// Services API
export const servicesAPI = {
  getAll: async () => {
    const response = await api.get('/services')
    return response.data
  },
  getById: async (id: string) => {
    const response = await api.get(`/services/${id}`)
    return response.data
  },
  create: async (data: any) => {
    const response = await api.post('/services', data)
    return response.data
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/services/${id}`, data)
    return response.data
  },
  delete: async (id: string) => {
    const response = await api.delete(`/services/${id}`)
    return response.data
  },
}

// Projects API
export const projectsAPI = {
  getAll: async () => {
    const response = await api.get('/projects')
    return response.data
  },
  getById: async (id: string) => {
    const response = await api.get(`/projects/${id}`)
    return response.data
  },
  create: async (data: any) => {
    const response = await api.post('/projects', data)
    return response.data
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/projects/${id}`, data)
    return response.data
  },
  delete: async (id: string) => {
    const response = await api.delete(`/projects/${id}`)
    return response.data
  },
}

// Team API
export const teamAPI = {
  getAll: async () => {
    const response = await api.get('/team')
    return response.data
  },
  getById: async (id: string) => {
    const response = await api.get(`/team/${id}`)
    return response.data
  },
  create: async (data: any) => {
    const response = await api.post('/team', data)
    return response.data
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/team/${id}`, data)
    return response.data
  },
  delete: async (id: string) => {
    const response = await api.delete(`/team/${id}`)
    return response.data
  },
}

// Inquiries API
export const inquiriesAPI = {
  create: async (data: any) => {
    const response = await api.post('/inquiries', data)
    return response.data
  },
  getAll: async () => {
    const response = await api.get('/inquiries')
    return response.data
  },
  getById: async (id: string) => {
    const response = await api.get(`/inquiries/${id}`)
    return response.data
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/inquiries/${id}`, data)
    return response.data
  },
  delete: async (id: string) => {
    const response = await api.delete(`/inquiries/${id}`)
    return response.data
  },
}

export default api

