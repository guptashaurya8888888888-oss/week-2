export default function Header({ hasSupabase }) {
  return (
    <div className="card" style={{padding:'16px 18px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
      <div>
        <div className="title">💸 Finance Management</div>
        <div className="subtitle">Track income & expenses, set budgets, analyze trends.</div>
      </div>
      <div className="pill">{hasSupabase ? 'Supabase mode' : 'Local mode'}</div>
    </div>
  )
}
