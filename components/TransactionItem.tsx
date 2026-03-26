import { Transaction } from '@/context/TransactionContext';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { Text, View } from 'react-native';
import { Card } from './ui/Card';

interface TransactionItemProps {
    transaction: Transaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
    const isIncome = transaction.type === 'income';

    return (
        <Card className="flex-row items-center justify-between mb-3">
            <View className="flex-row items-center space-x-3 gap-3">
                <View
                    className={`w-10 h-10 rounded-full items-center justify-center ${isIncome ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'
                        }`}
                >
                    <Ionicons
                        name={isIncome ? 'arrow-down' : 'arrow-up'}
                        size={20}
                        color={isIncome ? '#16A34A' : '#DC2626'}
                    />
                </View>
                <View>
                    <Text className="font-semibold text-gray-900 dark:text-white text-base">
                        {transaction.title}
                    </Text>
                    <Text className="text-gray-500 dark:text-gray-400 text-xs">
                        {format(new Date(transaction.date), 'MMM d, yyyy')}
                    </Text>
                </View>
            </View>
            <Text
                className={`font-bold text-base ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}
            >
                {isIncome ? '+' : '-'}${transaction.amount.toFixed(2)}
            </Text>
        </Card>
    );
}
