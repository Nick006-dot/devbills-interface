import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { TransactionType, type CreateTransactionDTO } from "../types/transactions"
import { getCategories } from "../services/CategoryService"
import type { Category } from "../types/category"
import Card from "../components/Card"
import TransactionTypeSelector from "../components/TransactionTypeSelector"
import { AlertCircle, Calendar, DollarSign, Save, Tag } from "lucide-react"
import Select from "../components/Select"
import Button from "../components/Button"
import { useNavigate } from "react-router"
import { createTransaction } from "../services/transactionService"
import { toast } from "react-toastify"
import Input from "../components/Input"

interface FormData {
    description: string
    amount: number
    date: string
    categoryId: string
    type: TransactionType
}

const initialFormData: FormData = {
    description: "",
    amount: 0,
    date: "",
    categoryId: "",
    type: TransactionType.EXPENSE,
}

const TransactionForm = () => {
    const [categories, setCategories] = useState<Category[]>([])
    const [formData, setFormData] = useState<FormData>(initialFormData)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    useEffect(() => {
        const fetchCategories = async () => {
            const response = await getCategories()
            setCategories(response)
        }

        fetchCategories()
    }, [])

    const filteredCategories = categories.filter(
        category => category.type === formData.type
    )

    const validateForm = (): boolean => {
        if (!formData.description || !formData.amount || !formData.date || !formData.categoryId) {
            setError("Preencha todos os campos")
            return false
        }

        if (formData.amount <= 0) {
            setError("O valor deve ser maior que zero")
            return false
        }

        return true
    }

    const handleTransactionType = (type: TransactionType) => {
        setFormData(prev => ({ ...prev, type }))
    }

    const handleChange = (
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = event.target

        setFormData(prev => ({
            ...prev,
            [name]: name === "amount" ? Number(value) : value,
        }))
    }

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()
        setLoading(true)
        setError(null)

        try {
            if (!validateForm()) return

            const transactionData: CreateTransactionDTO = {
                description: formData.description,
                amount: formData.amount,
                categoryId: formData.categoryId,
                type: formData.type,
                date: new Date(formData.date).toISOString(),
            }

            await createTransaction(transactionData)
            toast.success("Transação adicionada com sucesso")
            navigate("/transacoes")
        } catch {
            toast.error("Falha ao adicionar transação!")
        } finally {
            setLoading(false)
        }
    }

    const handleCancel = () => {
        navigate("/transacoes")
    }

    return (
        <div className="container-app py-8">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">Nova Transação</h1>

                <Card>
                    {error && (
                        <div className="flex items-center bg-red-300 border-red-700 rounded-xl p-4 mb-6 gap-2">
                            <AlertCircle className="w-5 h-5 text-red-700" />
                            <p className="text-red-700">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4 flex flex-col gap-2">
                            <label className="font-medium">Tipo de Transação</label>
                            <TransactionTypeSelector
                                value={formData.type}
                                onChange={handleTransactionType}
                            />
                        </div>

                        {/* Ideal usar seu componente Input aqui */}
                        <Input
                            type="text"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Descrição"
                        />

                        <Input
                            type="number"
                            step="0.01"
                            name="amount"
                            value={formData.amount}
                            onChange={handleChange}
                            placeholder="0,00"
                        />

                        <Input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                        />

                        <Select
                            label="Categoria"
                            name="categoryId"
                            value={formData.categoryId}
                            onChange={handleChange}
                            icon={<Tag className="w-4 h-4" />}
                            options={[
                                { value: "", label: "Selecione uma Categoria" },
                                ...filteredCategories.map(category => ({
                                    value: category.id,
                                    label: category.name,
                                })),
                            ]}
                        />

                        <div className="flex justify-end space-x-3 mt-4">
                            <Button variant="outline" disabled={loading} onClick={handleCancel}>
                                Cancelar
                            </Button>

                            <Button
                                type="submit"
                                disabled={loading}
                                variant={
                                    formData.type === TransactionType.EXPENSE
                                        ? "danger"
                                        : "success"
                                }
                            >
                                <Save className="w-4 h-4 mr-2" />
                                Salvar
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    )
}

export default TransactionForm
