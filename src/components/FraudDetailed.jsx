import React, { useState, useEffect } from 'react'

const FraudDetailed = ({ setCurrentPage }) => {
  const [fraudCases, setFraudCases] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    // Simulate fetching fraud data
    setTimeout(() => {
      setFraudCases([
        {
          id: 30,
          name: 'User30',
          phone: '9000000000',
          account: 'ACC30',
          balance: -18222.60,
          reasons: ['3+ large withdrawals in 24h', 'Withdrawal > 80% of balance'],
          transactions: [
            { type: 'WITHDRAWAL', amount: 39538.60, date: '2025-11-09T22:39:06', desc: 'Very large withdrawal' },
            { type: 'WITHDRAWAL', amount: 8700.00, date: '2025-10-24T22:39:06', desc: 'Large withdrawal 3' },
            { type: 'WITHDRAWAL', amount: 9500.00, date: '2025-11-07T22:39:06', desc: 'Large withdrawal 2' },
            { type: 'WITHDRAWAL', amount: 9000.00, date: '2025-11-12T22:39:06', desc: 'Large withdrawal 1' },
          ]
        },
        {
          id: 60,
          name: 'User60',
          phone: '9000000000',
          account: 'ACC60',
          balance: -20408.70,
          reasons: ['3+ large withdrawals in 24h', 'Withdrawal > 80% of balance'],
          transactions: [
            { type: 'WITHDRAWAL', amount: 27150.70, date: '2025-10-27T22:39:06', desc: 'Very large withdrawal' },
            { type: 'WITHDRAWAL', amount: 8700.00, date: '2025-10-28T22:39:06', desc: 'Large withdrawal 3' },
            { type: 'WITHDRAWAL', amount: 9500.00, date: '2025-10-15T22:39:06', desc: 'Large withdrawal 2' },
            { type: 'WITHDRAWAL', amount: 9000.00, date: '2025-10-27T22:39:06', desc: 'Large withdrawal 1' },
          ]
        },
        {
          id: 90,
          name: 'User90',
          phone: '9000000000',
          account: 'ACC90',
          balance: -21824.10,
          reasons: ['3+ large withdrawals in 24h', 'Withdrawal > 80% of balance'],
          transactions: [
            { type: 'WITHDRAWAL', amount: 19130.10, date: '2025-10-14T22:39:06', desc: 'Very large withdrawal' },
            { type: 'WITHDRAWAL', amount: 8700.00, date: '2025-10-27T22:39:06', desc: 'Large withdrawal 3' },
            { type: 'WITHDRAWAL', amount: 9500.00, date: '2025-10-21T22:39:06', desc: 'Large withdrawal 2' },
            { type: 'WITHDRAWAL', amount: 9000.00, date: '2025-10-29T22:39:06', desc: 'Large withdrawal 1' },
          ]
        }
      ])
      setLoading(false)
    }, 500)
  }, [])

  const FraudCaseCard = ({ fraud }) => (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm border-l-4 border-red-400">
      {/* Header */}
      <div className="px-6 py-4 bg-red-50">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{fraud.name}</h3>
            <p className="text-red-600">User ID: {fraud.id} | Account: {fraud.account}</p>
          </div>
          <div className="text-right">
            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold">⚠️ FRAUD</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-4 space-y-4">
        {/* Contact Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider">Phone</p>
            <p className="text-gray-800 font-semibold">{fraud.phone}</p>
          </div>
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider">Balance</p>
            <p className="text-red-600 font-bold text-lg">₹ {fraud.balance.toFixed(2)}</p>
          </div>
        </div>

        {/* Fraud Reasons */}
        <div className="bg-gray-50 rounded-lg p-4 border">
          <p className="text-gray-600 text-xs uppercase tracking-wider mb-2 font-semibold">Fraud Reasons</p>
          <div className="space-y-2">
            {fraud.reasons.map((reason, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-red-500">●</span>
                <span className="text-gray-800">{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div className="bg-gray-50 rounded-lg p-4 border">
          <p className="text-gray-600 text-xs uppercase tracking-wider mb-3 font-semibold">Recent Transactions</p>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {fraud.transactions.map((tx, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm bg-white px-3 py-2 rounded">
                <div className="flex-1">
                  <span className={`font-semibold ${tx.type === 'WITHDRAWAL' ? 'text-red-600' : 'text-green-600'}`}>
                    {tx.type === 'WITHDRAWAL' ? '↓' : '↑'} {tx.type}
                  </span>
                  <p className="text-xs text-gray-500">{tx.desc}</p>
                </div>
                <span className="text-gray-800 font-mono">₹ {tx.amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <button className="flex-1 bg-blue-50 text-blue-700 py-2 px-4 rounded-lg font-semibold transition-colors border">
            📋 Review
          </button>
          <button className="flex-1 bg-red-50 text-red-700 py-2 px-4 rounded-lg font-semibold transition-colors border">
            🔒 Block Account
          </button>
        </div>
      </div>

      {/* Alert Banner */}
      <div className="bg-red-50 px-6 py-3 border-t border-red-100">
        <p className="text-red-700 text-sm font-semibold">
          ⚠️ ALERT: This account has been flagged for suspicious activity. Immediate review recommended.
        </p>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header / Actions */}
      <div className="bg-white rounded-xl p-4 shadow-sm border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Fraud Detection Cases</h2>
          <p className="text-gray-600 text-sm">Total Detected: <span className="text-red-600 font-bold">{fraudCases.length}</span></p>
        </div>
        <div className="flex gap-3 items-center">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter by ID or name" className="px-3 py-2 border rounded-md bg-gray-50" />
          <button onClick={() => exportCsv(fraudCases.filter(f => filterMatch(f, query)))} className="px-4 py-2 bg-blue-600 text-white rounded-md">Export CSV</button>
        </div>
      </div>

      {/* Cases Grid */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Loading fraud cases...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {fraudCases.filter(f => filterMatch(f, query)).map((fraud) => (
            <FraudCaseCard key={fraud.id} fraud={fraud} />
          ))}
        </div>
      )}

      {/* Summary Statistics */}
      <div className="bg-white rounded-xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 border">
        <div className="text-center">
          <p className="text-gray-500 text-sm">Total Loss</p>
          <p className="text-2xl font-bold text-red-600">₹ {Math.abs(fraudCases.reduce((sum, f) => sum + f.balance, 0)).toFixed(2)}</p>
        </div>
        <div className="text-center border-t md:border-t-0 md:border-l md:border-r border-gray-100">
          <p className="text-gray-500 text-sm">Average Loss/Case</p>
          <p className="text-2xl font-bold text-orange-500">₹ {fraudCases.length > 0 ? (Math.abs(fraudCases.reduce((sum, f) => sum + f.balance, 0) / fraudCases.length)).toFixed(2) : '0.00'}</p>
        </div>
        <div className="text-center">
          <p className="text-gray-500 text-sm">Cases Under Review</p>
          <p className="text-2xl font-bold text-blue-500">{fraudCases.length}</p>
        </div>
      </div>
    </div>
  )
}

// helper - match filter by id or name
function filterMatch(f, q) {
  if (!q) return true
  const s = q.toString().toLowerCase()
  return f.id.toString().includes(s) || f.name.toLowerCase().includes(s)
}

// helper - export CSV from array of objects
function exportCsv(arr) {
  if (!arr || arr.length === 0) return
  const headers = ['userId', 'name', 'phone', 'account', 'balance', 'reasons']
  const rows = arr.map(a => [a.id, a.name, a.phone, a.account, a.balance, a.reasons.join(' | ')])
  const csv = [headers.join(','), ...rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'fraud-cases.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export default FraudDetailed
