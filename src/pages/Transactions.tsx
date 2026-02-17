import {
    AlertCircle,
    ArrowDown,
    ArrowUp,
    Plus,
    Search,
    Trash2,
} from "lucide-react"
import { Link } from "react-router"
import MonthYearSelect from "../components/MonthYearSelect"
import { useEffect, useState, type ChangeEvent } from "react"
import Input from "../components/input"
import Card from "../components/Card"
import { TransactionType, type Transaction } from "../types/transactions"
import {
    deleteTransactions,
    getTransactions,
} from "../services/transactionService"
import Button from "../components/Button"
import { formatCurrency, formatDate } from "../utils/formaters"
import { toast } from "react-toastify"

const Transactions = () => {
    const currentDate = new Date()

    const [year, setYear] = useState(currentDate.getFullYear())
    const [month, setMonth] = useState(currentDate.getMonth())
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([])
    const [deletingId, setDeletingId] = useState("")
    const [searchText, setSearchText] = useState("")

    const fetchTransactions = async () => {
        try {
            setLoading(true)
            setError(null)

            const data = await getTransactions({ month, year })
            setTransactions(data)
            setFilteredTransactions(data)
        } catch {
            setError("Não foi possível carregar as transações, tente novamente.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchTransactions()
    }, [month, year])

    const handleDelete = async (id: string) => {
        try {
            setDeletingId(id)
            await deleteTransactions(id)

            setTransactions(prev => prev.filter(t => t.id !== id))
            setFilteredTransactions(prev => prev.filter(t => t.id !== id))

            toast.success("Transação removida com sucesso")
        } catch {
            toast.error("Falha ao deletar transação!")
        } finally {
            setDeletingId("")
        }
    }

    const confirmDelete = (id: string) => {
        if (window.confirm("Tem certeza que deseja deletar essa transação?")) {
            handleDelete(id)
        }
    }

    const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value
        setSearchText(value)

        if (!value) {
            setFilteredTransactions(transactions)
            return
        }

        setFilteredTransactions(
            transactions.filter(transaction =>
                transaction.description
                    .toUpperCase()
                    .includes(value.toUpperCase())
            )
        )
    }

    const dataToRender = searchText ? filteredTransactions : transactions

    return (
        <div className="container-app py-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <h1 className="text-2xl font-bold mb-4 md:mb-0">
                    Transações
                </h1>

                <Link
                    to="/transacoes/nova"
                    className="bg-primary-500 text-[#051626] font-semibold px-4 py-2.5 rounded-xl flex items-center hover:bg-primary-600 transition-all"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Nova Transação
                </Link>
            </div>

            <Card className="mb-6">
                <MonthYearSelect
                    month={month}
                    year={year}
                    onMonthChange={setMonth}
                    onYearChange={setYear}
                />
            </Card>

            <Card className="mb-6">
                <Input
                    placeholder="Buscar transação..."
                    icon={<Search className="w-4 h-4" />}
                    fullWidth
                    onChange={handleSearchChange}
                    value={searchText}
                />
            </Card>

            <Card className="overflow-hidden">
                {loading ? (
                    <div className="p-6">Carregando...</div>
                ) : error ? (
                    <div className="p-8 text-center">
                        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                        <p>{error}</p>
                        <Button
                            onClick={fetchTransactions}
                            className="mx-auto mt-6"
                        >
                            Tentar Novamente
                        </Button>
                    </div>
                ) : dataToRender.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 mb-4">
                            Nenhuma Transação Encontrada
                        </p>
                        <Link
                            to="/transacoes/nova"
                            className="w-fit mx-auto bg-primary-500 text-[#051626] font-semibold px-4 py-2.5 rounded-xl flex items-center hover:bg-primary-600 transition-all"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Nova Transação
                        </Link>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="divide-y divide-gray-700 w-full">
                            <tbody className="divide-y divide-gray-700">
                                {dataToRender.map(transaction => (
                                    <tr
                                        key={transaction.id}
                                        className="hover:bg-gray-800"
                                    >
                                        <td className="px-6 py-4 text-sm">
                                            <div className="flex items-center gap-2">
                                                {transaction.type ===
                                                TransactionType.INCOME ? (
                                                    <ArrowUp className="w-4 h-4 text-primary-500" />
                                                ) : (
                                                    <ArrowDown className="w-4 h-4 text-red-500" />
                                                )}
                                                <span className="font-medium text-gray-50">
                                                    {transaction.description}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-sm text-gray-400">
                                            {formatDate(transaction.date)}
                                        </td>

                                        <td className="px-6 py-4 text-sm text-gray-400">
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className="w-2 h-2 rounded-full"
                                                    style={{
                                                        backgroundColor:
                                                            transaction
                                                                .category.color,
                                                    }}
                                                />
                                                {transaction.category.name}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-sm">
                                            <span
                                                className={
                                                    transaction.type ===
                                                    TransactionType.INCOME
                                                        ? "text-primary-500"
                                                        : "text-red-500"
                                                }
                                            >
                                                {formatCurrency(
                                                    transaction.amount
                                                )}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 text-sm">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    confirmDelete(
                                                        transaction.id
                                                    )
                                                }
                                                disabled={
                                                    deletingId ===
                                                    transaction.id
                                                }
                                                className="text-red-500 hover:text-red-400"
                                            >
                                                {deletingId ===
                                                transaction.id ? (
                                                    <span className="inline-block w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                                                ) : (
                                                    <Trash2 className="w-4 h-4" />
                                                )}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    )
}

export default Transactions
