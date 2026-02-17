import type { Category, CategorySummary } from "./category";


export enum TransactionType {
    EXPENSE =  'expense',
    INCOME = 'income'
}

export interface Transaction {
    id: string;
    userId: string
    description: string;
    amount: number;
    date: string | Date;
    categoryId: string;
    category: Category
    type: TransactionType,
    updatedAt: string | Date;
    createdAt: string | Date;
}

export interface CreateTransactionDTO {
    description: string;
    amount: number;
	date: Date;
	categoryId: string;
	type: TransactionType;
}

export interface TransactionFilter {
    month: number ;
    year: number;
    categoryId?: string;
    type?: TransactionType; 
}

export interface TransactionsSummary {
    totalExpenses: number,
    totalIncomes: number,
    balance: number;
    expenseByCategory: CategorySummary[]
}

export interface MonthlyItem {
    name: string;
    expense: string;
    income: number;
}