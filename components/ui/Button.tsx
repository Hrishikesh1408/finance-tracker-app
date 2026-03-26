import { cn } from '@/lib/utils';
import { ActivityIndicator, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    textClassName?: string;
    label?: string;
    loading?: boolean;
}

export function Button({
    variant = 'primary',
    size = 'md',
    className,
    textClassName,
    label,
    loading,
    disabled,
    children,
    ...props
}: ButtonProps) {
    const baseStyles = 'flex-row items-center justify-center rounded-xl';

    const variants = {
        primary: 'bg-blue-600 active:bg-blue-700',
        secondary: 'bg-gray-100 dark:bg-gray-800 active:bg-gray-200 dark:active:bg-gray-700',
        outline: 'bg-transparent border border-gray-300 dark:border-gray-600 active:bg-gray-50 dark:active:bg-gray-800',
        ghost: 'bg-transparent active:bg-gray-100 dark:active:bg-gray-800',
    };

    const sizes = {
        sm: 'px-3 py-2',
        md: 'px-4 py-3',
        lg: 'px-6 py-4',
    };

    const textBaseStyles = 'font-semibold text-center';

    const textVariants = {
        primary: 'text-white',
        secondary: 'text-gray-900 dark:text-white',
        outline: 'text-gray-900 dark:text-white',
        ghost: 'text-gray-900 dark:text-white',
    };

    const textSizes = {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
    };

    return (
        <TouchableOpacity
            className={cn(
                baseStyles,
                variants[variant],
                sizes[size],
                (disabled || loading) && 'opacity-50',
                className
            )}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'primary' ? 'white' : 'gray'} />
            ) : (
                <>
                    {label && (
                        <Text
                            className={cn(
                                textBaseStyles,
                                textVariants[variant],
                                textSizes[size],
                                textClassName
                            )}
                        >
                            {label}
                        </Text>
                    )}
                    {children}
                </>
            )}
        </TouchableOpacity>
    );
}
