import { Card } from '@/components/ui/Card';
import { useTransactions } from '@/context/TransactionContext';
import { ScrollView, Text, View } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Analytics() {
    const { transactions } = useTransactions();

    const totalIncome = transactions
        .filter((t) => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

    const totalExpense = transactions
        .filter((t) => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    const pieData = [
        {
            value: totalIncome,
            color: '#16A34A',
            text: 'Income',
        },
        {
            value: totalExpense,
            color: '#DC2626',
            text: 'Expense',
        },
    ].filter((item) => item.value > 0);

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-black">
            <ScrollView className="flex-1 px-4 pt-4">
                <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Analytics
                </Text>

                <Card className="items-center p-6 mb-6">
                    <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Income vs Expense
                    </Text>
                    {pieData.length > 0 ? (
                        <PieChart
                            data={pieData}
                            donut
                            showText
                            textColor="black"
                            radius={120}
                            innerRadius={60}
                            textSize={12}
                            focusOnPress
                            showValuesAsLabels
                        />
                    ) : (
                        <Text className="text-gray-500 dark:text-gray-400 py-10">
                            No data available
                        </Text>
                    )}

                    <View className="flex-row gap-6 mt-6">
                        <View className="flex-row items-center gap-2">
                            <View className="w-3 h-3 rounded-full bg-green-600" />
                            <Text className="text-gray-700 dark:text-gray-300">Income</Text>
                        </View>
                        <View className="flex-row items-center gap-2">
                            <View className="w-3 h-3 rounded-full bg-red-600" />
                            <Text className="text-gray-700 dark:text-gray-300">Expense</Text>
                        </View>
                    </View>
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
}
