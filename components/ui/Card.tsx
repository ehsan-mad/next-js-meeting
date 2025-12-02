/**
 * Reusable Card component
 */

import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export function Card({ children, className = '' }: CardProps) {
    return (
        <div
            className={`
        bg-white border border-gray-200 rounded-xl shadow-md
        hover:shadow-xl transition-all duration-300 ease-in-out
        hover:-translate-y-2 hover:scale-[1.02]
        dark:bg-gray-800 dark:border-gray-700
        overflow-hidden
        ${className}
      `}
        >
            {children}
        </div>
    );
}

export function CardHeader({ children, className = '' }: CardProps) {
    return (
        <div className={`p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 ${className}`}>
            {children}
        </div>
    );
}

export function CardContent({ children, className = '' }: CardProps) {
    return (
        <div className={`p-6 ${className}`}>
            {children}
        </div>
    );
}

export function CardFooter({ children, className = '' }: CardProps) {
    return (
        <div className={`p-6 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white dark:border-gray-700 dark:from-gray-900 dark:to-gray-800 rounded-b-xl ${className}`}>
            {children}
        </div>
    );
}
