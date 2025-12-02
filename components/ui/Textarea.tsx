/**
 * Reusable Textarea component for forms
 */

import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export function Textarea({
    label,
    error,
    className = '',
    id,
    required,
    ...props
}: TextareaProps) {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={textareaId}
                    className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300"
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <textarea
                id={textareaId}
                className={`
          w-full px-4 py-2.5 border rounded-lg shadow-sm
          text-gray-900 bg-white placeholder:text-gray-400
          transition-all duration-200 ease-in-out
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:shadow-md
          hover:border-gray-400
          disabled:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60
          dark:text-gray-100 dark:bg-gray-800 dark:border-gray-600
          dark:placeholder:text-gray-500 dark:hover:border-gray-500
          ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'}
          ${className}
        `}
                required={required}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}
