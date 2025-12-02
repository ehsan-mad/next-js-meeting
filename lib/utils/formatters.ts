/**
 * Date and time formatting utilities
 */

import { format, parseISO } from 'date-fns';

/**
 * Format ISO datetime string for display
 * Example: "2025-12-10T09:00:00Z" -> "December 10, 2025 at 9:00 AM"
 */
export function formatDateTime(isoString: string): string {
    try {
        const date = parseISO(isoString);
        return format(date, 'MMMM d, yyyy \'at\' h:mm a');
    } catch (error) {
        return isoString;
    }
}

/**
 * Format ISO datetime string for date display only
 * Example: "2025-12-10T09:00:00Z" -> "December 10, 2025"
 */
export function formatDate(isoString: string): string {
    try {
        const date = parseISO(isoString);
        return format(date, 'MMMM d, yyyy');
    } catch (error) {
        return isoString;
    }
}

/**
 * Format ISO datetime string for time display only
 * Example: "2025-12-10T09:00:00Z" -> "9:00 AM"
 */
export function formatTime(isoString: string): string {
    try {
        const date = parseISO(isoString);
        return format(date, 'h:mm a');
    } catch (error) {
        return isoString;
    }
}

/**
 * Format ISO datetime for datetime-local input
 * Example: "2025-12-10T09:00:00Z" -> "2025-12-10T09:00"
 */
export function formatDateForInput(isoString: string): string {
    try {
        const date = parseISO(isoString);
        return format(date, "yyyy-MM-dd'T'HH:mm");
    } catch (error) {
        return '';
    }
}

/**
 * Convert Date object to ISO string for API
 */
export function toISOString(date: Date): string {
    return date.toISOString();
}

/**
 * Convert datetime-local input value to ISO string
 * Example: "2025-12-10T09:00" -> "2025-12-10T09:00:00.000Z"
 */
export function inputToISOString(dateTimeLocal: string): string {
    if (!dateTimeLocal) return '';
    const date = new Date(dateTimeLocal);
    return date.toISOString();
}

/**
 * Check if a date string is in the past
 */
export function isPast(isoString: string): boolean {
    try {
        const date = parseISO(isoString);
        return date < new Date();
    } catch (error) {
        return false;
    }
}

/**
 * Check if a date string is in the future
 */
export function isFuture(isoString: string): boolean {
    try {
        const date = parseISO(isoString);
        return date > new Date();
    } catch (error) {
        return false;
    }
}
