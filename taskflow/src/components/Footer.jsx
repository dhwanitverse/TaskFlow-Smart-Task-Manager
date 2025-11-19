import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer(){
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-t from-slate-950 via-slate-900 to-slate-800 border-t border-slate-700 shadow-2xl mt-16">
      {/* Main Footer Content */}
      <div className="container-max mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-cyan-500 to-emerald-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg">
                📋
              </div>
              <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
                Tasks
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              A modern task management application built with React, Vite, and Tailwind CSS. Stay organized and productive.
            </p>
            <div className="flex gap-3">
              <a href="https://github.com/dhwanitverse" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-700 hover:from-gray-700 hover:to-gray-600 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 shadow-lg" title="GitHub">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/dhwanitprajapati/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-700 hover:from-blue-600 hover:to-blue-700 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 shadow-lg" title="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.424-.103.249-.129.597-.129.946v5.435h-3.554s.047-8.81 0-9.728h3.554v1.375c.428-.659 1.191-1.594 2.897-1.594 2.117 0 3.704 1.385 3.704 4.362v5.585zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.955.77-1.715 1.959-1.715 1.188 0 1.914.759 1.938 1.715 0 .953-.75 1.715-1.982 1.715zm1.946 11.597H3.391V9.724h3.892v10.728zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/dhwanit_19/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-700 hover:from-pink-600 hover:to-orange-600 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 shadow-lg" title="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Features</a></li>
              <li><a href="#pricing" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Pricing</a></li>
              <li><a href="#security" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Security</a></li>
              <li><a href="#roadmap" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Roadmap</a></li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#docs" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Documentation</a></li>
              <li><a href="#help" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Help Center</a></li>
              <li><a href="#api" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">API Reference</a></li>
              <li><a href="#blog" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Blog</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-slate-100 font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Company</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">About Us</a></li>
              <li><a href="#careers" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Careers</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Contact</a></li>
              <li><a href="#status" className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300">Status</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-blue-900/50 via-slate-800 to-cyan-900/50 border border-slate-700 rounded-lg p-6 mb-8 shadow-xl hover:shadow-2xl transition-all duration-300">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300 mb-1">Stay Updated</h3>
              <p className="text-slate-400 text-sm">Get notified about new features and updates</p>
            </div>
            <form className="flex gap-2 w-full sm:w-auto" onSubmit={e => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 text-sm transition-all duration-200"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-medium text-sm transition-all duration-200 shadow-lg hover:shadow-blue-500/50">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700/50"></div>

        {/* Bottom Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-sm">
          <div>
            <p>&copy; {currentYear} Tasks. All rights reserved.</p>
          </div>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-slate-200 transition-colors duration-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-200 transition-colors duration-300">Terms of Service</a>
            <a href="#cookies" className="hover:text-slate-200 transition-colors duration-300">Cookie Policy</a>
          </div>
        </div>

        {/* Tech Stack Badge */}
        <div className="mt-8 pt-8 border-t border-slate-700/50">
          <p className="text-slate-400 text-xs text-center mb-3">Built with modern technologies</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="px-3 py-1 bg-gradient-to-r from-blue-900/50 to-blue-800/30 border border-blue-700/50 rounded-full text-slate-300 text-xs font-medium hover:border-blue-600 transition-all duration-300">React 18</span>
            <span className="px-3 py-1 bg-gradient-to-r from-blue-900/50 to-blue-800/30 border border-blue-700/50 rounded-full text-slate-300 text-xs font-medium hover:border-blue-600 transition-all duration-300">Vite</span>
            <span className="px-3 py-1 bg-gradient-to-r from-cyan-900/50 to-cyan-800/30 border border-cyan-700/50 rounded-full text-slate-300 text-xs font-medium hover:border-cyan-600 transition-all duration-300">Tailwind CSS</span>
            <span className="px-3 py-1 bg-gradient-to-r from-blue-900/50 to-blue-800/30 border border-blue-700/50 rounded-full text-slate-300 text-xs font-medium hover:border-blue-600 transition-all duration-300">Axios</span>
            <span className="px-3 py-1 bg-gradient-to-r from-emerald-900/50 to-emerald-800/30 border border-emerald-700/50 rounded-full text-slate-300 text-xs font-medium hover:border-emerald-600 transition-all duration-300">Express</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
