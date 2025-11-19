/**
 * Simple JWT-like token generator for mock API
 * This script extends json-server to handle /auth/login, /auth/signup, /auth/profile
 * and filter tasks by userId for the logged-in user
 */

module.exports = (req, res, next) => {
  const { body } = req
  const db = require('./db.json')

  // Handle login
  if (req.method === 'POST' && req.path === '/auth/login') {
    const { email, password } = body
    const user = db.auth.users.find(u => u.email === email && u.password === password)
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }
    const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString('base64')
    return res.status(200).json({ token, user: { id: user.id, name: user.name, email: user.email } })
  }

  // Handle signup
  if (req.method === 'POST' && req.path === '/auth/signup') {
    const { name, email, password } = body
    if (db.auth.users.find(u => u.email === email)) {
      return res.status(400).json({ message: 'Email already exists' })
    }
    const newUser = { id: Math.max(...db.auth.users.map(u => u.id)) + 1, name, email, password }
    db.auth.users.push(newUser)
    const token = Buffer.from(JSON.stringify({ id: newUser.id, email: newUser.email })).toString('base64')
    return res.status(201).json({ token, user: { id: newUser.id, name: newUser.name, email: newUser.email } })
  }

  // Handle profile (extract userId from token in Authorization header)
  if (req.method === 'GET' && req.path === '/auth/profile') {
    const authHeader = req.get('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    try {
      const token = authHeader.substring(7)
      const decoded = JSON.parse(Buffer.from(token, 'base64').toString())
      const user = db.auth.users.find(u => u.id === decoded.id)
      if (!user) {
        return res.status(401).json({ message: 'User not found' })
      }
      return res.status(200).json({ id: user.id, name: user.name, email: user.email })
    } catch (e) {
      return res.status(401).json({ message: 'Invalid token' })
    }
  }

  // Filter tasks by userId for GET /tasks
  if (req.method === 'GET' && req.path === '/tasks') {
    const authHeader = req.get('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    try {
      const token = authHeader.substring(7)
      const decoded = JSON.parse(Buffer.from(token, 'base64').toString())
      const userTasks = db.tasks.filter(t => t.userId === decoded.id)
      
      // Simple search and filter by status
      const q = req.query.q || ''
      const status = req.query.status || ''
      let filtered = userTasks
      if (q) {
        filtered = filtered.filter(t => t.title.toLowerCase().includes(q.toLowerCase()) || t.description.toLowerCase().includes(q.toLowerCase()))
      }
      if (status) {
        filtered = filtered.filter(t => t.status === status)
      }
      return res.status(200).json(filtered)
    } catch (e) {
      return res.status(401).json({ message: 'Invalid token' })
    }
  }

  next()
}
