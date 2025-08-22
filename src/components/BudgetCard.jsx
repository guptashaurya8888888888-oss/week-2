export default function BudgetCard({ category, limit, spent, onSave }) {
  const pct = Math.min(100, Math.round((spent / (limit||1)) * 100))
  const over = spent > (limit || 0)
  return (
    <div className="card" style={{padding:16}}>
      <div className="row" style={{justifyContent:'space-between'}}>
        <div style={{fontWeight:700}}>{category}</div>
        <div className="muted">{over ? 'Over budget' : 'On track'}</div>
      </div>
      <div className="space"></div>
      <div className="progress"><div style={{width:`${pct}%`}} /></div>
      <div className="row" style={{justifyContent:'space-between', marginTop:8}}>
        <div className="muted">Spent: ₹{Number(spent).toFixed(2)}</div>
        <div className="muted">Limit: ₹{Number(limit||0).toFixed(2)}</div>
      </div>
      <div className="space"></div>
      <div className="row">
        <input className="input" type="number" placeholder="Set limit" defaultValue={limit||''} onBlur={e=>onSave(category, Number(e.target.value||0))} />
        <button className="btn">Save</button>
      </div>
    </div>
  )
}
