import { useEffect, useState } from "react"
import MonthYearSelect from "../components/MonthYearSelect"
import {
  getTransactionSummary,
  getTransactionsMonthly
} from "../services/transactionService"
import type { MonthlyItem, TransactionsSummary } from "../types/transactions"
import Card from "../components/Card"
import { ArrowDown, ArrowUp, Calendar, CalendarClock, TrendingUp, Wallet } from "lucide-react"
import { formatCurrency } from "../utils/formaters"
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Bar,
  type PieLabelRenderProps
} from "recharts"

const initialSummary: TransactionsSummary = {
  balance: 0,
  totalExpenses: 0,
  totalIncomes: 0,
  expenseByCategory: []
}

const Dashboard = () => {
  const currentDate = new Date()

  const [year, setYear] = useState(currentDate.getFullYear())
  const [month, setMonth] = useState(currentDate.getMonth() + 1)
  const [summary, setSummary] = useState(initialSummary)
  const [monthlyItemsData, setMonthlyItemsData] = useState<MonthlyItem[]>([])

  useEffect(() => {
    async function loadSummary() {
      const data = await getTransactionSummary(month, year)
      setSummary(data)
    }

    loadSummary()
  }, [month, year])

  useEffect(() => {
    async function loadMonthlyHistory() {
      const data = await getTransactionsMonthly(month, year, 4)
      setMonthlyItemsData(data)
    }

    loadMonthlyHistory()
  }, [month, year])

  const renderPieChartLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent
  }: PieLabelRenderProps) => {
    const radius = innerRadius + (outerRadius - innerRadius) / 2
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180)
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180)

    return (
      <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central">
        {(percent * 100).toFixed(0)}%
      </text>
    )
  }

  return (
    <div className="container-app py-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <MonthYearSelect
          month={month}
          year={year}
          onMonthChange={setMonth}
          onYearChange={setYear}
        />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card icon={<Wallet />} title="Saldo">
          {formatCurrency(summary.balance)}
        </Card>

        <Card icon={<ArrowUp />} title="Receitas">
          {formatCurrency(summary.totalIncomes)}
        </Card>

        <Card icon={<ArrowDown />} title="Despesas">
          {formatCurrency(summary.totalExpenses)}
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <Card title="Despesas por Categoria" icon={<TrendingUp />}>
          <ResponsiveContainer height={280}>
            <PieChart>
              <Pie
                data={summary.expenseByCategory}
                dataKey="amount"
                nameKey="categoryName"
                outerRadius={90}
                label={renderPieChartLabel}
              >
                {summary.expenseByCategory.map(cat => (
                  <Cell key={cat.categoryId} fill={cat.categoryColor} />
                ))}
              </Pie>
              <Tooltip formatter={formatCurrency} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Histórico Mensal" icon={<CalendarClock />}>
          <ResponsiveContainer height={280}>
            <BarChart data={monthlyItemsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={formatCurrency} />
              <Tooltip formatter={formatCurrency} />
              <Legend />
              <Bar dataKey="expense" fill="#ef4444" />
              <Bar dataKey="income" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard
