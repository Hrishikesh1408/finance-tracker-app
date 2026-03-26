import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useTransactions } from '@/context/TransactionContext';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddTransaction() {
    const router = useRouter();
    const { addTransaction } = useTransactions();

    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState<'income' | 'expense'>('expense');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!title || !amount) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        const numAmount = parseFloat(amount);
        if (isNaN(numAmount) || numAmount <= 0) {
            Alert.alert('Error', 'Please enter a valid amount');
            return;
        }

        setLoading(true);
        try {
            await addTransaction({
                title,
                amount: numAmount,
                type,
                date: new Date().toISOString(),
            });
            router.back();
            setTitle('');
            setAmount('');
            setType('expense');
        } catch (error) {
            Alert.alert('Error', 'Failed to add transaction');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-black">
            <ScrollView className="flex-1 px-4 pt-4">
                <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Add Transaction
                </Text>

                <Card className="mb-6">
                    <View className="flex-row mb-6 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
                        <Button
                            variant={type === 'income' ? 'primary' : 'ghost'}
                            className="flex-1 rounded-lg"
                            onPress={() => setType('income')}
                            label="Income"
                        />
                        <Button
                            variant={type === 'expense' ? 'primary' : 'ghost'}
                            className="flex-1 rounded-lg"
                            onPress={() => setType('expense')}
                            label="Expense"
                        />
                    </View>

                    <View className="space-y-4 gap-4">
                        <Input
                            label="Title"
                            placeholder="e.g. Salary, Groceries"
                            value={title}
                            onChangeText={setTitle}
                        />

                        <Input
                            label="Amount"
                            placeholder="0.00"
                            keyboardType="decimal-pad"
                            value={amount}
                            onChangeText={setAmount}
                        />
                    </View>

                    <Button
                        className="mt-6"
                        label="Add Transaction"
                        onPress={handleSubmit}
                        loading={loading}
                    />
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
}
