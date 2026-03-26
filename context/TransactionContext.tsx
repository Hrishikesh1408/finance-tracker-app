import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
    id: string;
    title: string;
    amount: number;
    type: TransactionType;
    date: string; // ISO string
    category?: string;
}

interface TransactionContextType {
    transactions: Transaction[];
    addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
    deleteTransaction: (id: string) => Promise<void>;
    loading: boolean;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const useTransactions = () => {
    const context = useContext(TransactionContext);
    if (!context) {
        throw new Error('useTransactions must be used within a TransactionProvider');
    }
    return context;
};

export const TransactionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTransactions();
    }, []);

    const loadTransactions = async () => {
        try {
            const stored = await AsyncStorage.getItem('@transactions');
            if (stored) {
                setTransactions(JSON.parse(stored));
            }
        } catch (e) {
            console.error('Failed to load transactions', e);
        } finally {
            setLoading(false);
        }
    };

    const saveTransactions = async (newTransactions: Transaction[]) => {
        try {
            await AsyncStorage.setItem('@transactions', JSON.stringify(newTransactions));
        } catch (e) {
            console.error('Failed to save transactions', e);
        }
    };

    const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
        const newTransaction = { ...transaction, id: Math.random().toString(36).substr(2, 9) };
        const updatedTransactions = [newTransaction, ...transactions];
        setTransactions(updatedTransactions);
        await saveTransactions(updatedTransactions);
    };

    const deleteTransaction = async (id: string) => {
        const updatedTransactions = transactions.filter((t) => t.id !== id);
        setTransactions(updatedTransactions);
        await saveTransactions(updatedTransactions);
    };

    return (
        <TransactionContext.Provider value={{ transactions, addTransaction, deleteTransaction, loading }}>
            {children}
        </TransactionContext.Provider>
    );
};
