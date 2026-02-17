import type {
  CreateTransactionDTO,
  MonthlyItem,
  Transaction,
  TransactionFilter,
  TransactionsSummary
} from "../types/transactions";
import { api } from "./api";

export const getTransactions = async (
  filter?: Partial<TransactionFilter>
) => {
  const response = await api.get("/api/transactions", {
    params: filter,
  });

  return response.data;
};

export const getTransactionSummary = async (
  month: number,
  year: number
): Promise<TransactionsSummary> => {
  const response = await api.get("/api/transactions/summary", {
    params: { month, year },
  });

  return response.data;
};

export const getTransactionsMonthly = async (
  month: number,
  year: number,
  months?: number
): Promise<MonthlyItem[]> => {
  const response = await api.get("/api/transactions/history", {
    params: { month, year, months },
  });

  return response.data;
};


export const deleteTransactions = async (id: string): Promise<void> => {
  await api.delete(`/transactions/${id}`)
};

export const createTransaction = async (transactionData: CreateTransactionDTO): Promise<Transaction> => {
      const response = await api.post<Transaction>('transactions', transactionData)

      return response.data
}