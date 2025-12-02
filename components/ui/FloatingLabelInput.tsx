/**
 * Floating Label Input component for forms
 */

import React, { useState, useRef, useEffect } from 'react';

interface FloatingLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    icon?: React.ReactNode;
}

export function FloatingLabelInput({
    label,
    error,
    icon,
    className = '',
    required,
    value,
    onChange,
    onFocus,
    onBlur,
    ...props
}: FloatingLabelInputProps) {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setHasValue(!!value);
    }, [value]);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(true);
        if (onFocus) onFocus(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(false);
        if (onBlur) onBlur(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setHasValue(!!e.target.value);
        if (onChange) onChange(e);
    };

    const floating = isFocused || hasValue || props.type === 'date' || props.type === 'datetime-local';

    return (
        <div className="relative w-full">
            <div className={`relative ${icon ? 'flex items-center' : ''}`}>
                <input
                    ref={inputRef}
                    className={`
                        w-full ${icon ? 'pl-10 pr-4' : 'px-4'} py-4 pt-5 border rounded-lg shadow-sm
                        text-gray-900 bg-white placeholder:text-transparent
                        transition-all duration-200 ease-in-out
                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:shadow-md
                        disabled:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60
                        dark:text-gray-100 dark:bg-gray-800 dark:border-gray-600
                        dark:hover:border-gray-500
                        ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'}
                        ${className}
                    `}
                    value={value ?? ''}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    required={required}
                    {...props}
                />
                {icon && (
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        {icon}
                    </div>
                )}
                <label
                    htmlFor={props.id}
                    className={`
                        absolute left-4 transition-all duration-200 ease-in-out
                        text-gray-600 dark:text-gray-400
                        ${floating
                            ? 'top-2 text-xs font-semibold'
                            : 'top-1/2 -translate-y-1/2 text-sm'
                        }
                        ${error ? 'text-red-500' : ''}
                    `}
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            </div>
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}