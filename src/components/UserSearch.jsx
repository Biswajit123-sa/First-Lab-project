import React, { useState } from 'react'

const UserSearch = ({ setCurrentPage, setSelectedUser }) => {
  const [userId, setUserId] = useState('')
  const [searchResult, setSearchResult] = useState(null)
  const [searched, setSearched] = useState(false)

  const mockUsers = {
    30: { id: 30, name: 'User30', phone: '9000000000', account: 'ACC30', balance: -18222.60, isFraud: true },
    60: { id: 60, name: 'User60', phone: '9000000000', account: 'ACC60', balance: -20408.70, isFraud: true },
    90: { id: 90, name: 'User90', phone: '9000000000', account: 'ACC90', balance: -21824.10, isFraud: true },
    15: { id: 15, name: 'User15', phone: '9000000005', account: 'ACC15', balance: 25000, isFraud: false },
    45: { id: 45, name: 'User45', phone: '9000000005', account: 'ACC45', balance: 32500, isFraud: false },
    75: { id: 75, name: 'User75', phone: '9000000005', account: 'ACC75', balance: 28900, isFraud: false },
  }

  const handleSearch = () => {
    setSearched(true)
    const id = parseInt(userId)
    if (id >= 1 && id <= 100) {
      const user = mockUsers[id] || { 
        id, 
        name: `User${id}`, 
        phone: '9000000000' + (id % 10), 
        account: `ACC${id}`, 
        balance: Math.random() * 50000 + 5000,
        isFraud: false 
      }
      setSearchResult(user)
    } else {
      setSearchResult(null)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Search Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Search User Account</h2>
        
        <div className="flex gap-3 mb-4">
          <input
            type="number"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Enter User ID (1-100)"
            className="flex-1 px-4 py-3 bg-gray-50 text-gray-800 placeholder-gray-400 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition-colors"
          >
            🔍 Search
          </button>
        </div>

        {/* Search Results */}
        {searched && !searchResult && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            ❌ User ID not found. Please enter a valid ID between 1 and 100.
          </div>
        )}
      </div>

      {/* Result Card */}
      {searchResult && (
        <div className={`rounded-xl shadow-sm overflow-hidden border ${searchResult.isFraud ? 'border-l-4 border-red-400' : 'border-l-4 border-green-400'}`}>
          {/* Header */}
          <div className={`px-6 py-4 ${searchResult.isFraud ? 'bg-red-50' : 'bg-green-50'}`}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{searchResult.name}</h3>
                <p className="text-gray-600 mt-1">Account Status: <span className="font-semibold">{searchResult.isFraud ? '⚠️ FRAUD DETECTED' : '✓ NORMAL'}</span></p>
              </div>
              <div className="text-right">
                <p className="text-lg font-mono text-gray-700">ID: {searchResult.id}</p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="bg-white px-6 py-6 space-y-4">
            {/* Grid Info */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Account Number</p>
                <p className="text-gray-800 font-mono text-lg">{searchResult.account}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Phone Number</p>
                <p className="text-gray-800 font-semibold">{searchResult.phone}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Current Balance</p>
                <p className={`text-2xl font-bold ${searchResult.balance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                  ₹ {Math.abs(searchResult.balance).toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Status</p>
                <span className={`inline-block px-4 py-2 rounded-full text-white font-semibold text-sm ${searchResult.isFraud ? 'bg-red-600' : 'bg-green-600'}`}>
                  {searchResult.isFraud ? '⚠️ FLAGGED' : '✓ VERIFIED'}
                </span>
              </div>
            </div>

            {/* Alert if Fraud */}
            {searchResult.isFraud && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-2">
                <p className="text-red-700 font-semibold">
                  ⚠️ CRITICAL ALERT: This account shows signs of fraudulent activity.
                </p>
                <p className="text-red-600 text-sm mt-2">
                  • Multiple large withdrawals detected<br/>
                  • Transactions exceeding 80% of balance<br/>
                  • Pattern matches known fraud indicators
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <button className="flex-1 bg-blue-50 text-blue-700 py-3 px-4 rounded-lg font-semibold transition-colors border">
                📋 View Full Details
              </button>
              <button className="flex-1 bg-gray-50 text-gray-700 py-3 px-4 rounded-lg font-semibold transition-colors border">
                📊 View Transactions
              </button>
              {searchResult.isFraud && (
                <button className="flex-1 bg-red-50 text-red-700 py-3 px-4 rounded-lg font-semibold transition-colors border">
                  🔒 Block Account
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      {!searchResult && (
        <div className="grid grid-cols-3 gap-4 bg-slate-800 rounded-xl p-6 shadow-lg">
          <div className="text-center">
            <p className="text-5xl mb-2">100</p>
            <p className="text-slate-400 text-sm">Total Users</p>
          </div>
          <div className="text-center border-l border-r border-slate-700">
            <p className="text-5xl text-red-400 mb-2">12</p>
            <p className="text-slate-400 text-sm">Fraud Cases</p>
          </div>
          <div className="text-center">
            <p className="text-5xl text-green-400 mb-2">88</p>
            <p className="text-slate-400 text-sm">Verified Users</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserSearch
