export default function TransactionList({ transactions, onDelete }) {
  return (
    <div className="card" style={{padding:16}}>
      <div className="row" style={{justifyContent:'space-between'}}>
        <div style={{fontWeight:700}}>Transactions</div>
      </div>
      <div className="space"></div>
      <table className="table">
        <thead>
          <tr>
            <th>Date</th><th>Type</th><th>Category</th><th className="right">Amount</th><th>Note</th><th></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(t => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td><span className="pill">{t.type}</span></td>
              <td>{t.category}</td>
              <td className="right">{Number(t.amount).toFixed(2)}</td>
              <td>{t.note}</td>
              <td className="right">
                <button className="btn warn" onClick={()=>onDelete(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
