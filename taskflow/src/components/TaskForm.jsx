import React, { useState, useEffect } from 'react'

export default function TaskForm({ initial = {}, onCancel, onSave }){
  const [title, setTitle] = useState(initial.title || '')
  const [description, setDescription] = useState(initial.description || '')
  const [status, setStatus] = useState(initial.status || 'pending')
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    setTitle(initial.title || '')
    setDescription(initial.description || '')
    setStatus(initial.status || 'pending')
  }, [initial])

  function handleSubmit(e){
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    onSave({ title: title.trim(), description: description.trim(), status })
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-slate-700/30 backdrop-blur-sm border border-slate-600/50 rounded-xl p-6">
      {/* Title field */}
      <div className="form-group">
        <label className="label-field text-slate-300 font-medium mb-2 block">Task Title</label>
        <input 
          value={title} 
          onChange={e=>setTitle(e.target.value)} 
          className="w-full px-4 py-2.5 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
          placeholder="Enter task title"
          required 
        />
      </div>

      {/* Description field */}
      <div className="form-group">
        <label className="label-field text-slate-300 font-medium mb-2 block">Description</label>
        <textarea 
          value={description} 
          onChange={e=>setDescription(e.target.value)} 
          className="w-full px-4 py-2.5 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200 h-24 resize-none"
          placeholder="Enter task description (optional)"
        />
        <p className="text-xs text-slate-400 mt-1">Optional</p>
      </div>

      {/* Status field */}
      <div className="form-group">
        <label className="label-field text-slate-300 font-medium mb-2 block">Status</label>
        <select 
          value={status} 
          onChange={e=>setStatus(e.target.value)} 
          className="w-full px-4 py-2.5 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200 cursor-pointer"
        >
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 justify-end pt-4 border-t border-slate-600/50">
        <button 
          type="button" 
          onClick={onCancel} 
          className="px-4 py-2 bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-slate-100 rounded-lg font-medium transition-all duration-200 border border-slate-600/50 hover:border-slate-600 disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={loading}
        >
          Cancel
        </button>
        <button 
          type="submit" 
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg font-medium shadow-lg hover:shadow-purple-500/50 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-95"
          disabled={loading}
        >
          {loading ? 'Saving...' : initial.id ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  )
}
