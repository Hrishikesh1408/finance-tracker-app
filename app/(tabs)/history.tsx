import { TransactionItem } from '@/components/TransactionItem';
import { useTransactions } from '@/context/TransactionContext';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function History() {
    const { transactions } = useTransactions();

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-black">
            <View className="flex-1 px-4 pt-4">
                <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    History
                </Text>

                {transactions.length > 0 ? (
                    <FlatList
                        data={transactions}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => <TransactionItem transaction={item} />}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 20 }}
                    />
                ) : (
                    <View className="flex-1 items-center justify-center">
                        <Text className="text-gray-500 dark:text-gray-400">
                            No transactions found
                        </Text>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}
