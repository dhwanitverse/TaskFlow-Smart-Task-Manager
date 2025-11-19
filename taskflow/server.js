#!/usr/bin/env node
/**
 * Simple Express-based mock API server
 * Handles auth (login/signup) and tasks with JWT-like tokens
 */

import express from 'express'
import cors from 'cors'

const app = express()

app.use(cors())
app.use(express.json())

// Logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next()
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message)
  res.status(500).json({ message: 'Internal server error' })
})

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Mock API Server is running', status: 'ok', version: '1.0.0' })
})

// In-memory database
let db = {
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com', password: 'password123' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', password: 'password456' }
  ],
  tasks: [
    { id: 1, userId: 1, title: 'Complete project setup', description: 'Set up React + Vite + Tailwind', status: 'completed' },
    { id: 2, userId: 1, title: 'Build dashboard UI', description: 'Create responsive dashboard with task list', status: 'pending' },
    { id: 3, userId: 1, title: 'Add authentication', description: 'Implement login and registration', status: 'completed' },
    { id: 4, userId: 2, title: 'API integration', description: 'Connect frontend to backend', status: 'pending' }
  ]
}

// Helper: create simple token from user
function createToken(user) {
  return Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString('base64')
}

// Helper: decode token
function decodeToken(token) {
  try {
    return JSON.parse(Buffer.from(token, 'base64').toString())
  } catch {
    return null
  }
}

// POST /auth/login
app.post('/auth/login', (req, res) => {
  console.log('[LOGIN] Attempt with email:', req.body.email)
  const { email, password } = req.body
  
  if (!email || !password) {
    console.log('[LOGIN] Missing email or password')
    return res.status(400).json({ message: 'Email and password are required' })
  }

  const user = db.users.find(u => u.email === email && u.password === password)
  if (!user) {
    console.log('[LOGIN] Invalid credentials for email:', email)
    return res.status(401).json({ message: 'Invalid email or password' })
  }
  
  const token = createToken(user)
  console.log('[LOGIN] Success for user:', user.id)
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } })
})

// POST /auth/signup
app.post('/auth/signup', (req, res) => {
  console.log('[SIGNUP] Attempt with email:', req.body.email)
  const { name, email, password } = req.body
  
  if (!name || !email || !password) {
    console.log('[SIGNUP] Missing required fields')
    return res.status(400).json({ message: 'Name, email, and password are required' })
  }

  if (db.users.find(u => u.email === email)) {
    console.log('[SIGNUP] Email already exists:', email)
    return res.status(400).json({ message: 'Email already exists' })
  }
  
  const newUser = {
    id: Math.max(...db.users.map(u => u.id), 0) + 1,
    name,
    email,
    password
  }
  db.users.push(newUser)
  const token = createToken(newUser)
  console.log('[SIGNUP] Success for new user:', newUser.id)
  res.status(201).json({ token, user: { id: newUser.id, name: newUser.name, email: newUser.email } })
})

// GET /auth/profile
app.get('/auth/profile', (req, res) => {
  const authHeader = req.get('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  const token = authHeader.substring(7)
  const decoded = decodeToken(token)
  if (!decoded) {
    return res.status(401).json({ message: 'Invalid token' })
  }
  const user = db.users.find(u => u.id === decoded.id)
  if (!user) {
    return res.status(401).json({ message: 'User not found' })
  }
  res.json({ id: user.id, name: user.name, email: user.email })
})

// GET /tasks - list user's tasks
app.get('/tasks', (req, res) => {
  const authHeader = req.get('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  const token = authHeader.substring(7)
  const decoded = decodeToken(token)
  if (!decoded) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  let userTasks = db.tasks.filter(t => t.userId === decoded.id)
  const { q, status } = req.query
  if (q) {
    userTasks = userTasks.filter(t =>
      t.title.toLowerCase().includes(q.toLowerCase()) ||
      t.description.toLowerCase().includes(q.toLowerCase())
    )
  }
  if (status && status !== 'all') {
    userTasks = userTasks.filter(t => t.status === status)
  }
  res.json(userTasks)
})

// POST /tasks - create task
app.post('/tasks', (req, res) => {
  const authHeader = req.get('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  const token = authHeader.substring(7)
  const decoded = decodeToken(token)
  if (!decoded) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  const { title, description, status } = req.body
  const newTask = {
    id: Math.max(...db.tasks.map(t => t.id), 0) + 1,
    userId: decoded.id,
    title,
    description,
    status
  }
  db.tasks.push(newTask)
  res.status(201).json(newTask)
})

// PUT /tasks/:id - update task
app.put('/tasks/:id', (req, res) => {
  const authHeader = req.get('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  const token = authHeader.substring(7)
  const decoded = decodeToken(token)
  if (!decoded) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  const task = db.tasks.find(t => t.id === parseInt(req.params.id))
  if (!task) {
    return res.status(404).json({ message: 'Task not found' })
  }
  if (task.userId !== decoded.id) {
    return res.status(403).json({ message: 'Forbidden' })
  }

  Object.assign(task, req.body)
  res.json(task)
})

// DELETE /tasks/:id - delete task
app.delete('/tasks/:id', (req, res) => {
  const authHeader = req.get('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  const token = authHeader.substring(7)
  const decoded = decodeToken(token)
  if (!decoded) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  const idx = db.tasks.findIndex(t => t.id === parseInt(req.params.id))
  if (idx === -1) {
    return res.status(404).json({ message: 'Task not found' })
  }
  const task = db.tasks[idx]
  if (task.userId !== decoded.id) {
    return res.status(403).json({ message: 'Forbidden' })
  }

  db.tasks.splice(idx, 1)
  res.json({ message: 'Deleted' })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`✓ Mock API server running on port ${PORT}`)
  console.log(`✓ CORS enabled`)
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`)
  console.log(`\nTest credentials:`)
  console.log(`  Email: john@example.com | Password: password123`)
  console.log(`  Email: jane@example.com | Password: password456`)
})
