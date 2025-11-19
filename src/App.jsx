import React, { useState } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import FraudDetailed from './components/FraudDetailed'
import UserSearch from './components/UserSearch'

const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [darkMode, setDarkMode] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'}`}>
      {/* Navigation Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 rounded-full p-2">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 000 2h-.5a.5.5 0 00-.5.5v2a.5.5 0 00.5.5h2a.5.5 0 00.5-.5v-2a.5.5 0 00-.5-.5H6a2 2 0 01-2-2zm0 4a2 2 0 002 2h4a2 2 0 002-2v-1a2 2 0 00-2-2H6a2 2 0 00-2 2v1zm2-4a1 1 0 000 2h4a1 1 0 100-2H6z"></path>
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">BankGuard</h1>
              <p className="text-gray-500 ml-2">Fraud Detection System</p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search users, accounts..."
                  className="w-64 px-3 py-2 rounded-md border bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-md bg-gray-100 hover:bg-gray-200"
                aria-label="Toggle theme"
              >
                {darkMode ? '🌙' : '☀️'}
              </button>
              <div className="text-sm text-gray-500">v1.0</div>
              <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center text-gray-700">JD</div>
            </div>
            <div className="md:hidden flex items-center gap-2">
              <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-md bg-gray-100">
                ☰
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b shadow-sm">
          <div className="px-4 py-3 flex flex-col gap-2">
            <button onClick={() => { setCurrentPage('dashboard'); setMobileOpen(false); }} className="text-left px-3 py-2 rounded-md hover:bg-gray-50">📊 Dashboard</button>
            <button onClick={() => { setCurrentPage('fraud'); setMobileOpen(false); }} className="text-left px-3 py-2 rounded-md hover:bg-gray-50">⚠️ Fraud Cases</button>
            <button onClick={() => { setCurrentPage('search'); setMobileOpen(false); }} className="text-left px-3 py-2 rounded-md hover:bg-gray-50">🔍 Search User</button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className={`px-5 py-2 rounded-lg font-semibold transition-all border ${
              currentPage === 'dashboard'
                ? 'bg-blue-600 text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setCurrentPage('fraud')}
            className={`px-5 py-2 rounded-lg font-semibold transition-all border ${
              currentPage === 'fraud'
                ? 'bg-red-600 text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            ⚠️ Fraud Cases
          </button>
          <button
            onClick={() => setCurrentPage('search')}
            className={`px-5 py-2 rounded-lg font-semibold transition-all border ${
              currentPage === 'search'
                ? 'bg-green-600 text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            🔍 Search User
          </button>
        </div>

        {/* Page Content */}
        <div className="transition-all duration-300">
          {currentPage === 'dashboard' && <Dashboard setCurrentPage={setCurrentPage} />}
          {currentPage === 'fraud' && <FraudDetailed />}
          {currentPage === 'search' && <UserSearch setCurrentPage={setCurrentPage} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-500 text-center text-sm">
            © 2025 BankGuard Fraud Detection System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App