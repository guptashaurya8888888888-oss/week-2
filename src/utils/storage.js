import { v4 as uuidv4 } from 'uuid'
import { hasSupabase, supabase } from '../lib/supabaseClient'

const LS_TRANSACTIONS = 'fma_transactions_v1'
const LS_BUDGETS = 'fma_budgets_v1'



/** ---------- Local Storage ---------- **/
const local = {
  getTransactions() {
    return JSON.parse(localStorage.getItem(LS_TRANSACTIONS) || '[]')
  },
  async addTransaction(tx) {
    const item = { id: uuidv4(), created_at: new Date().toISOString(), ...tx }
    const list = local.getTransactions()
    list.push(item)
    localStorage.setItem(LS_TRANSACTIONS, JSON.stringify(list))
    return item
  },
  async deleteTransaction(id) {
    const list = local.getTransactions().filter(t => t.id !== id)
    localStorage.setItem(LS_TRANSACTIONS, JSON.stringify(list))
  },
  getBudgets() {
    return JSON.parse(localStorage.getItem(LS_BUDGETS) || '[]')
  },
  async upsertBudget(b) {
    const list = local.getBudgets()
    const idx = list.findIndex(x => x.category.toLowerCase() === b.category.toLowerCase())
    if (idx >= 0) list[idx] = { ...list[idx], ...b }
    else list.push({ id: uuidv4(), ...b })
    localStorage.setItem(LS_BUDGETS, JSON.stringify(list))
  }
}

/** ---------- Supabase ---------- **/
const remote = {
  async getTransactions() {
    const { data, error } = await supabase.from('transactions').select('*').order('date', { ascending: false })
    if (error) throw error
    return data
  },
  async addTransaction(tx) {
    const { data, error } = await supabase.from('transactions').insert(tx).select().single()
    if (error) throw error
    return data
  },
  async deleteTransaction(id) {
    const { error } = await supabase.from('transactions').delete().eq('id', id)
    if (error) throw error
  },
  async getBudgets() {
    const { data, error } = await supabase.from('budgets').select('*')
    if (error) throw error
    return data
  },
  async upsertBudget(b) {
    const { error } = await supabase.from('budgets').upsert(b, { onConflict: 'category' })
    if (error) throw error
  }
}

export const api = hasSupabase ? remote : local

export function exportCSV(transactions) {
  const header = ['date','type','category','amount','note']
  const rows = transactions.map(t => [t.date, t.type, t.category, t.amount, (t.note||'').replace(/\n/g,' ') ])
  const csv = [header, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export function monthKey(dateStr) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`
}

export function sumAmounts(list, predicate = () => true) {
  return list.filter(predicate).reduce((s, t) => s + Number(t.amount || 0), 0)
}
