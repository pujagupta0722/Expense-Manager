import React, {useState, useEffect} from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import api from '../utils/api'
import jsPDF from 'jspdf'

ChartJS.register(ArcElement, Tooltip, Legend)

function ExpenseRow({e, onDelete}){
  return <tr>
    <td>{e.title}</td>
    <td>{e.category}</td>
    <td>{e.currency} {e.amount}</td>
    <td>{e.date}</td>
    <td>{e.notes}</td>
    <td><button onClick={()=>onDelete(e.id)}>Delete</button></td>
  </tr>
}

export default function Dashboard({token, onLogout}){
  const [expenses,setExpenses]=useState([])
  const [showForm,setShowForm]=useState(false)
  const [showChart,setShowChart]=useState(false)
  const [title,setTitle]=useState('')
  const [category,setCategory]=useState('Food')
  const [amount,setAmount]=useState('')
  const [currency,setCurrency]=useState('USD')
  const [date,setDate]=useState(new Date().toISOString().split('T')[0])
  const [notes,setNotes]=useState('')
  const [error,setError]=useState(null)

  useEffect(()=>{ api.setToken(token); load() },[token])

  const load = async ()=>{ 
    try {
      const r = await api.get('/api/expenses')
      setExpenses(r.data)
    } catch (err) {
      setError('Failed to load expenses')
    }
  }

  const del = async id=>{
    try {
      await api.delete(`/api/expenses/${id}`)
      load()
    } catch (err) {
      setError('Failed to delete expense')
    }
  }

  const getCategoryData = () => {
    const categoryTotals = {}
    expenses.forEach(e => {
      if (!categoryTotals[e.category]) categoryTotals[e.category] = 0
      categoryTotals[e.category] += parseFloat(e.amount)
    })
    return categoryTotals
  }

  const exportPDF = async () => {
    try {
      const pdf = new jsPDF()
      let yPosition = 10
      
      // Title
      pdf.setFontSize(16)
      pdf.text('Expense Report', 10, yPosition)
      yPosition += 10
      
      // Summary
      pdf.setFontSize(12)
      const categoryData = getCategoryData()
      const total = Object.values(categoryData).reduce((a, b) => a + b, 0)
      pdf.text(`Total Spending: $${total.toFixed(2)}`, 10, yPosition)
      yPosition += 8
      
      // Category breakdown
      pdf.setFontSize(11)
      pdf.text('Spending by Category:', 10, yPosition)
      yPosition += 6
      pdf.setFontSize(10)
      Object.entries(categoryData).forEach(([category, amount]) => {
        const percentage = ((amount / total) * 100).toFixed(1)
        pdf.text(`${category}: $${amount.toFixed(2)} (${percentage}%)`, 15, yPosition)
        yPosition += 5
        if (yPosition > 250) {
          pdf.addPage()
          yPosition = 10
        }
      })
      
      yPosition += 5
      
      // Expenses table
      if (yPosition > 240) {
        pdf.addPage()
        yPosition = 10
      }
      pdf.setFontSize(11)
      pdf.text('Expenses Detail:', 10, yPosition)
      yPosition += 8
      
      // Table headers
      pdf.setFontSize(9)
      const headers = ['Title', 'Category', 'Amount', 'Date']
      const columnWidths = [50, 35, 40, 35]
      let xPosition = 10
      headers.forEach((header, i) => {
        pdf.text(header, xPosition, yPosition)
        xPosition += columnWidths[i]
      })
      yPosition += 6
      
      // Table rows
      expenses.forEach(e => {
        if (yPosition > 270) {
          pdf.addPage()
          yPosition = 10
          xPosition = 10
          headers.forEach((header, i) => {
            pdf.text(header, xPosition, yPosition)
            xPosition += columnWidths[i]
          })
          yPosition += 6
        }
        xPosition = 10
        pdf.text(e.title.substring(0, 15), xPosition, yPosition)
        xPosition += columnWidths[0]
        pdf.text(e.category, xPosition, yPosition)
        xPosition += columnWidths[1]
        pdf.text(`${e.currency} ${e.amount}`, xPosition, yPosition)
        xPosition += columnWidths[2]
        pdf.text(e.date, xPosition, yPosition)
        yPosition += 5
      })
      
      pdf.save('expenses.pdf')
    } catch (err) {
      console.error('PDF export error:', err)
      setError('Failed to export PDF: ' + err.message)
    }
  }

  const chartData = () => {
    const categoryData = getCategoryData()
    const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40']
    return {
      labels: Object.keys(categoryData),
      datasets: [{
        label: 'Spending by Category',
        data: Object.values(categoryData),
        backgroundColor: colors.slice(0, Object.keys(categoryData).length),
        borderColor: '#fff',
        borderWidth: 2
      }]
    }
  }

  const addExpense = async e => {
    e.preventDefault()
    try {
      await api.post('/api/expenses', {title, category, amount: parseFloat(amount), currency, date, notes})
      setTitle('')
      setCategory('Food')
      setAmount('')
      setCurrency('USD')
      setDate(new Date().toISOString().split('T')[0])
      setNotes('')
      setShowForm(false)
      setError(null)
      load()
    } catch (err) {
      setError(err?.response?.data || 'Failed to add expense')
    }
  }

  return (
    <div className="dashboard">
      <header>
        <h1>Expenses</h1>
        <button onClick={onLogout}>Logout</button>
      </header>
      {error && <div className="error">{error}</div>}
      <div className="action-buttons">
        <button onClick={()=>setShowForm(!showForm)} className="add-btn">{showForm ? 'Cancel' : 'Add Expense'}</button>
        <button onClick={()=>setShowChart(!showChart)} className="chart-btn">{showChart ? 'Hide Chart' : 'View Chart'}</button>
        <button onClick={exportPDF} className="export-btn">Export PDF</button>
      </div>
      {showChart && (
        <div className="chart-container" id="pdf-content">
          <h3>Spending by Category (%)</h3>
          <div style={{maxWidth: '500px', margin: '0 auto'}}>
            <Pie data={chartData()} options={{responsive: true, plugins: {legend: {position: 'bottom'}, tooltip: {callbacks: {label: (context) => {
              const total = context.dataset.data.reduce((a, b) => a + b, 0)
              const percentage = ((context.parsed / total) * 100).toFixed(1)
              return `${context.label}: $${context.parsed.toFixed(2)} (${percentage}%)`
            }}}}, maintainAspectRatio: true}} />
          </div>
        </div>
      )}
      {showForm && (
        <form onSubmit={addExpense} className="expense-form">
          <h3>New Expense</h3>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" required />
          <select value={category} onChange={e=>setCategory(e.target.value)}>
            <option>Food</option>
            <option>Transport</option>
            <option>Entertainment</option>
            <option>Shopping</option>
            <option>Utilities</option>
            <option>Other</option>
          </select>
          <div className="amount-row">
            <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount" type="number" step="0.01" required />
            <select value={currency} onChange={e=>setCurrency(e.target.value)}>
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
              <option>INR</option>
              <option>JPY</option>
              <option>CAD</option>
              <option>AUD</option>
            </select>
          </div>
          <input value={date} onChange={e=>setDate(e.target.value)} type="date" required />
          <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Notes (optional)" />
          <button type="submit">Save Expense</button>
        </form>
      )}
      <table>
        <thead><tr><th>Title</th><th>Category</th><th>Amount</th><th>Date</th><th>Notes</th><th></th></tr></thead>
        <tbody>{expenses.map(e=> <ExpenseRow key={e.id} e={e} onDelete={del} />)}</tbody>
      </table>
    </div>
  )
}
