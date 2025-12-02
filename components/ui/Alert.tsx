/**
 * Reusable Alert component for displaying messages
 */

import React from 'react';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';

interface AlertProps {
    variant?: 'success' | 'error' | 'warning' | 'info';
    children: React.ReactNode;
    onDismiss?: () => void;
    className?: string;
}

export function Alert({
    variant = 'info',
    children,
    onDismiss,
    className = '',
}: AlertProps) {
    const variantStyles = {
        success: 'bg-linear-to-r from-green-50 to-emerald-50 border-2 border-green-300 text-green-900 dark:from-green-900/30 dark:to-emerald-900/30 dark:border-green-700 dark:text-green-100',
        error: 'bg-linear-to-r from-red-50 to-rose-50 border-2 border-red-300 text-red-900 dark:from-red-900/30 dark:to-rose-900/30 dark:border-red-700 dark:text-red-100',
        warning: 'bg-linear-to-r from-yellow-50 to-amber-50 border-2 border-yellow-300 text-yellow-900 dark:from-yellow-900/30 dark:to-amber-900/30 dark:border-yellow-700 dark:text-yellow-100',
        info: 'bg-linear-to-r from-blue-50 to-cyan-50 border-2 border-blue-300 text-blue-900 dark:from-blue-900/30 dark:to-cyan-900/30 dark:border-blue-700 dark:text-blue-100',
    };

    const icons = {
        success: CheckCircle,
        error: XCircle,
        warning: AlertCircle,
        info: Info,
    };

    const Icon = icons[variant];

    return (
        <div
            className={`
        flex items-start gap-3 p-5 border rounded-xl shadow-md
        ${variantStyles[variant]}
        ${className}
      `}
            role="alert"
        >
            <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="flex-1">{children}</div>
            {onDismiss && (
                <button
                    onClick={onDismiss}
                    className="flex-shrink-0 hover:opacity-70 transition-opacity"
                    aria-label="Dismiss"
                >
                    <X className="w-5 h-5" />
                </button>
            )}
        </div>
    );
}
