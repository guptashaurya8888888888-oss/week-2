import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts'

export default function Dashboard({ summary, byCategory, monthly }) {
  return (
    <div className="grid grid-3">
      <div className="card" style={{padding:16}}>
        <div className="subtitle">Total Income</div>
        <div className="title">₹{summary.income.toFixed(2)}</div>
      </div>
      <div className="card" style={{padding:16}}>
        <div className="subtitle">Total Expense</div>
        <div className="title">₹{summary.expense.toFixed(2)}</div>
      </div>
      <div className="card" style={{padding:16}}>
        <div className="subtitle">Balance</div>
        <div className="title">₹{(summary.income - summary.expense).toFixed(2)}</div>
      </div>

      <div className="card" style={{padding:16, gridColumn:'span 2'}}>
        <div style={{fontWeight:700, marginBottom:8}}>Balance Over Time</div>
        <div style={{height:260}}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="balance" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{padding:16}}>
        <div style={{fontWeight:700, marginBottom:8}}>Expenses by Category</div>
        <div style={{height:260}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byCategory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="expense" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
