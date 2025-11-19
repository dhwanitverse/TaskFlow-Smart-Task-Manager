import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || ''

const api = axios.create({ baseURL })

// inject token from localStorage on each request (safety)
api.interceptors.request.use(config => {
  const t = localStorage.getItem('token')
  if(t) config.headers = { ...config.headers, Authorization: `Bearer ${t}` }
  return config
})

// response interceptor to handle 401 globally
api.interceptors.response.use(
  res => res,
  err => {
    if(err.response && err.response.status === 401){
      localStorage.removeItem('token')
      // optional: redirect to login
      if(typeof window !== 'undefined') window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api
