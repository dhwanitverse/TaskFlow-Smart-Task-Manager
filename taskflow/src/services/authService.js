import api from './api'

export function login(payload){
  return api.post('/auth/login', payload)
}

export function register(payload){
  return api.post('/auth/signup', payload)
}

export function profile(){
  return api.get('/auth/profile')
}

