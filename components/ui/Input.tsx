import { cn } from '@/lib/utils';
import { Text, TextInput, TextInputProps, View } from 'react-native';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    containerClassName?: string;
}

export function Input({
    className,
    containerClassName,
    label,
    error,
    ...props
}: InputProps) {
    return (
        <View className={cn('space-y-2', containerClassName)}>
            {label && (
                <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {label}
                </Text>
            )}
            <TextInput
                className={cn(
                    'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white',
                    'focus:border-blue-500 focus:ring-1 focus:ring-blue-500',
                    error && 'border-red-500',
                    className
                )}
                placeholderTextColor="#9CA3AF"
                {...props}
            />
            {error && <Text className="text-sm text-red-500">{error}</Text>}
        </View>
    );
}
