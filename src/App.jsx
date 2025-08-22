import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import TransactionForm from './components/TransactionForm.jsx'
import TransactionList from './components/TransactionList.jsx'
import BudgetCard from './components/BudgetCard.jsx'
import Dashboard from './components/Dashboard.jsx'
import { api,  exportCSV, monthKey, sumAmounts } from './utils/storage.js'


import {hasSupabase} from './lib/supabaseClient.js'

const defaultCategories = ['General','Food','Rent','Transport','Health','Shopping','Salary','Other']

export default function App() {
  const [transactions, setTransactions] = useState([])
  const [budgets, setBudgets] = useState([])
  const [month, setMonth] = useState(() => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      setLoading(true)
      const [txs, buds] = await Promise.all([
        api.getTransactions(),
        api.getBudgets()
      ]).catch(e => {
        alert('Error loading data: ' + e.message)
        return [[],[]]
      })
      setTransactions(txs || [])
      setBudgets(buds || [])
      setLoading(false)
    })()
  }, [])

  async function addTransaction(tx) {
    const saved = await api.addTransaction(tx).catch(e=>alert(e.message))
    if (saved) setTransactions(prev => [saved, ...prev].sort((a,b) => a.date < b.date ? 1 : -1))
  }
  async function deleteTransaction(id) {
    await api.deleteTransaction(id).catch(e=>alert(e.message))
    setTransactions(prev => prev.filter(t => t.id !== id))
  }
  async function saveBudget(category, limit) {
    await api.upsertBudget({ category, limit })
    const next = [...budgets]
    const idx = next.findIndex(b => b.category.toLowerCase() === category.toLowerCase())
    if (idx >= 0) next[idx] = { ...next[idx], limit }
    else next.push({ category, limit })
    setBudgets(next)
  }

  const filtered = useMemo(() => transactions.filter(t => monthKey(t.date) === month), [transactions, month])
  const summary = useMemo(() => ({
    income: sumAmounts(filtered, t => t.type === 'income'),
    expense: sumAmounts(filtered, t => t.type === 'expense'),
  }), [filtered])

  const byCategory = useMemo(() => {
    const map = {}
    filtered.forEach(t => {
      const key = t.category || 'General'
      if (!map[key]) map[key] = { category: key, income: 0, expense: 0 }
      map[key][t.type] += Number(t.amount||0)
    })
    return Object.values(map).sort((a,b) => b.expense - a.expense)
  }, [filtered])

  const monthly = useMemo(() => {
    // Build daily balance within the month
    const start = new Date(month + '-01')
    const end = new Date(start.getFullYear(), start.getMonth()+1, 0)
    const days = []
    let running = 0
    for (let d=1; d<=end.getDate(); d++) {
      const label = String(d).padStart(2,'0')
      const iso = month + '-' + label
      const dayTx = filtered.filter(t => t.date === iso)
      const delta = dayTx.reduce((s,t) => s + (t.type==='income'?1:-1)*Number(t.amount||0), 0)
      running += delta
      days.push({ label, balance: running })
    }
    return days
  }, [filtered, month])

  const categories = useMemo(() => {
    const set = new Set(defaultCategories)
    transactions.forEach(t => set.add(t.category || 'General'))
    return Array.from(set)
  }, [transactions])

  const budgetsWithSpend = useMemo(() => {
    const map = {}
    filtered.forEach(t => {
      if (t.type === 'expense') {
        const key = t.category || 'General'
        map[key] = (map[key] || 0) + Number(t.amount||0)
      }
    })
    return categories.map(cat => ({
      category: cat,
      limit: (budgets.find(b => b.category.toLowerCase() === cat.toLowerCase()) || {}).limit || 0,
      spent: map[cat] || 0
    }))
  }, [filtered, budgets, categories])

  return (
    <div className="container">
      <Header hasSupabase={hasSupabase} />

      <div className="space"></div>

      <div className="card" style={{padding:16}}>
        <div className="row" style={{justifyContent:'space-between', flexWrap:'wrap', gap:12}}>
          <div className="row" style={{gap:8}}>
            <div className="muted">Month</div>
            <input className="input" type="month" value={month} onChange={e=>setMonth(e.target.value)} />
          </div>
          <div className="row" style={{gap:8}}>
            <button className="btn" onClick={()=>exportCSV(filtered)}>Export CSV</button>
            <a className="btn" href="https://recharts.org" target="_blank" rel="noreferrer">Recharts Docs</a>
          </div>
        </div>
      </div>

      <div className="space"></div>
      <Dashboard summary={summary} byCategory={byCategory} monthly={monthly} />

      <div className="space"></div>
      <TransactionForm onAdd={addTransaction} />

      <div className="space"></div>
      {loading ? (
        <div className="card" style={{padding:16}}>Loading...</div>
      ) : (
        <TransactionList transactions={filtered} onDelete={deleteTransaction} />
      )}

      <div className="space"></div>
      <div className="grid grid-3">
        {budgetsWithSpend.map(b => (
          <BudgetCard key={b.category} {...b} onSave={saveBudget} />
        ))}
      </div>

      <footer>Built with React + Recharts • {hasSupabase ? 'Synced with Supabase' : 'Local-only demo'}</footer>
    </div>
  )
}
