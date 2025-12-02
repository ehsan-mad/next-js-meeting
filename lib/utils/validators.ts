/**
 * Validation schemas using Zod
 */

import { z } from 'zod';

/**
 * Meeting form validation schema
 */
export const meetingSchema = z.object({
    title: z.string()
        .min(1, 'Title is required')
        .max(200, 'Title must be less than 200 characters'),
    description: z.string().optional(),
    start_time: z.string().min(1, 'Start time is required'),
    end_time: z.string().min(1, 'End time is required'),
}).refine((data) => {
    // Validate that end time is after start time
    const start = new Date(data.start_time);
    const end = new Date(data.end_time);
    return end > start;
}, {
    message: 'End time must be after start time',
    path: ['end_time'],
});

/**
 * Participant form validation schema
 */
export const participantSchema = z.object({
    email: z.string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
    name: z.string()
        .min(1, 'Name is required')
        .max(100, 'Name must be less than 100 characters'),
});

/**
 * Type inference from schemas
 */
export type MeetingFormData = z.infer<typeof meetingSchema>;
export type ParticipantFormData = z.infer<typeof participantSchema>;
