import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'
import * as authService from '../services/authService'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(!!token)

  useEffect(()=>{
    if(token){
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      fetchProfile()
    } else {
      delete api.defaults.headers.common['Authorization']
      setUser(null)
      setLoading(false)
    }
  }, [token])

  async function fetchProfile(){
    try{
      setLoading(true)
      const res = await authService.profile()
      setUser(res.data)
    }catch(err){
      console.error('fetchProfile', err)
      logout()
    }finally{ setLoading(false) }
  }

  async function login(email, password){
    const res = await authService.login({ email, password })
    const t = res.data.token
    localStorage.setItem('token', t)
    setToken(t)
    return res
  }

  async function register({ name, email, password }){
    const res = await authService.register({ name, email, password })
    const t = res.data.token
    localStorage.setItem('token', t)
    setToken(t)
    return res
  }

  function logout(){
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, login, logout, register, fetchProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}
