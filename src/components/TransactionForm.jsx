import { useState } from 'react'

const defaultTx = { date: new Date().toISOString().slice(0,10), type:'expense', category:'General', amount:'', note:'' }

export default function TransactionForm({ onAdd }) {
  const [tx, setTx] = useState(defaultTx)

  function submit(e) {
    e.preventDefault()
    if (!tx.amount || !tx.date) return
    onAdd({ ...tx, amount: Number(tx.amount) })
    setTx(defaultTx)
  }

  return (
    <form className="card" style={{padding:16}} onSubmit={submit}>
      <div className="row" style={{justifyContent:'space-between'}}>
        <div style={{fontWeight:700}}>Add Transaction</div>
        <button type="submit" className="btn primary">Add</button>
      </div>
      <div className="space"></div>
      <div className="grid grid-3">
        <div>
          <label className="muted">Date</label>
          <input className="input" type="date" value={tx.date} onChange={e=>setTx(v=>({...v, date:e.target.value}))}/>
        </div>
        <div>
          <label className="muted">Type</label>
          <select className="input" value={tx.type} onChange={e=>setTx(v=>({...v, type:e.target.value}))}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div>
          <label className="muted">Category</label>
          <input className="input" placeholder="e.g., Food, Rent, Salary" value={tx.category} onChange={e=>setTx(v=>({...v, category:e.target.value}))}/>
        </div>
        <div>
          <label className="muted">Amount</label>
          <input className="input" type="number" step="0.01" value={tx.amount} onChange={e=>setTx(v=>({...v, amount:e.target.value}))}/>
        </div>
        <div className="grid-col-span-2">
          <label className="muted">Note</label>
          <input className="input" placeholder="optional note" value={tx.note} onChange={e=>setTx(v=>({...v, note:e.target.value}))}/>
        </div>
      </div>
    </form>
  )
}
