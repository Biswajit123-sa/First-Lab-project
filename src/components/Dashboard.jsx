import React, { useState, useEffect } from 'react'

const Dashboard = ({ setCurrentPage }) => {
  const [stats, setStats] = useState({
    totalUsers: 100,
    fraudCases: 0,
    detectionRate: '0%',
    suspiciousAccounts: 0
  })

  useEffect(() => {
    // Simulate fetching fraud data
    setStats({
      totalUsers: 100,
      fraudCases: 12,
      detectionRate: '12%',
      suspiciousAccounts: 8
    })
  }, [])

  const StatCard = ({ icon, title, value }) => (
    <div className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-2">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon="👥" 
          title="Total Users" 
          value={stats.totalUsers}
          color="from-blue-600 to-blue-700"
        />
        <StatCard 
          icon="⚠️" 
          title="Fraud Cases" 
          value={stats.fraudCases}
          color="from-red-600 to-red-700"
        />
        <StatCard 
          icon="📊" 
          title="Detection Rate" 
          value={stats.detectionRate}
          color="from-green-600 to-green-700"
        />
        <StatCard 
          icon="🔴" 
          title="Suspicious" 
          value={stats.suspiciousAccounts}
          color="from-orange-600 to-orange-700"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setCurrentPage('fraud')}
            className="bg-red-100 text-red-700 py-3 px-4 rounded-lg font-semibold transition-all hover:bg-red-200"
          >
            <p className="text-2xl mb-1">⚠️</p>
            View All Fraud Cases
          </button>
          <button
            onClick={() => setCurrentPage('search')}
            className="bg-blue-100 text-blue-700 py-3 px-4 rounded-lg font-semibold transition-all hover:bg-blue-200"
          >
            <p className="text-2xl mb-1">🔍</p>
            Search User Account
          </button>
          <button
            className="bg-green-100 text-green-700 py-3 px-4 rounded-lg font-semibold transition-all hover:bg-green-200"
          >
            <p className="text-2xl mb-1">📁</p>
            Generate Report
          </button>
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-bold text-gray-800 mb-4">System Status</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Detection Engine</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">✓ Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Database Connection</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">✓ Connected</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Alert System</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">✓ Active</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <p><span className="text-orange-400">•</span> 3 suspicious transactions flagged</p>
            <p><span className="text-red-400">•</span> 2 fraud cases confirmed</p>
            <p><span className="text-blue-400">•</span> 5 accounts under review</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
