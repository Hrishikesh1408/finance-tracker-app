import { TransactionItem } from '@/components/TransactionItem';
import { Card } from '@/components/ui/Card';
import { useTransactions } from '@/context/TransactionContext';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Dashboard() {
  const { transactions } = useTransactions();

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const recentTransactions = transactions.slice(0, 5);

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-black">
      <ScrollView className="flex-1 px-4 pt-4">
        <View className="mb-6">
          <Text className="text-gray-500 dark:text-gray-400 text-sm font-medium">
            Total Balance
          </Text>
          <Text className="text-4xl font-bold text-gray-900 dark:text-white mt-1">
            ${balance.toFixed(2)}
          </Text>
        </View>

        <View className="flex-row gap-4 mb-8">
          <Card className="flex-1 bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-900">
            <View className="flex-row items-center gap-2 mb-2">
              <View className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 items-center justify-center">
                <Ionicons name="arrow-down" size={16} color="#16A34A" />
              </View>
              <Text className="text-green-700 dark:text-green-400 font-medium">Income</Text>
            </View>
            <Text className="text-2xl font-bold text-green-700 dark:text-green-400">
              ${totalIncome.toFixed(2)}
            </Text>
          </Card>

          <Card className="flex-1 bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-900">
            <View className="flex-row items-center gap-2 mb-2">
              <View className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900 items-center justify-center">
                <Ionicons name="arrow-up" size={16} color="#DC2626" />
              </View>
              <Text className="text-red-700 dark:text-red-400 font-medium">Expense</Text>
            </View>
            <Text className="text-2xl font-bold text-red-700 dark:text-red-400">
              ${totalExpense.toFixed(2)}
            </Text>
          </Card>
        </View>

        <View className="mb-4">
          <Text className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Recent Transactions
          </Text>
          {recentTransactions.length > 0 ? (
            recentTransactions.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))
          ) : (
            <Text className="text-gray-500 dark:text-gray-400 text-center py-8">
              No transactions yet
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
