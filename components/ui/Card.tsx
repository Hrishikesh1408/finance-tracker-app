import { cn } from '@/lib/utils';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
    className?: string;
}

export function Card({ className, style, ...props }: CardProps) {
    return (
        <View
            className={cn(
                'bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700',
                className
            )}
            style={style}
            {...props}
        />
    );
}
