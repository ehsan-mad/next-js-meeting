/**
 * Meeting Form component - create/edit meetings
 */

'use client';

import React, { useCallback } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { meetingSchema, type MeetingFormData } from '@/lib/utils/validators';
import { formatDateForInput, inputToISOString } from '@/lib/utils/formatters';
import { FloatingLabelInput } from '@/components/ui/FloatingLabelInput';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { Calendar, Clock } from 'lucide-react';
import type { Meeting } from '@/lib/api/types';

interface MeetingFormProps {
    initialData?: Meeting;
    onSubmit: (data: MeetingFormData) => Promise<void>;
    submitLabel?: string;
}

export function MeetingForm({
    initialData,
    onSubmit,
    submitLabel = 'Create Meeting',
}: MeetingFormProps) {
    const router = useRouter();
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        trigger,
    } = useForm<MeetingFormData>({
        resolver: zodResolver(meetingSchema),
        defaultValues: initialData
            ? {
                title: initialData.title,
                description: initialData.description || '',
                start_time: formatDateForInput(initialData.start_time),
                end_time: formatDateForInput(initialData.end_time),
            }
            : {
                title: '',
                description: '',
                start_time: '',
                end_time: '',
            },
    });

    const handleFormSubmit = async (data: MeetingFormData) => {
        try {
            // Convert datetime-local to ISO strings
            const formattedData = {
                ...data,
                start_time: inputToISOString(data.start_time),
                end_time: inputToISOString(data.end_time),
            };
            await onSubmit(formattedData);
        } catch (error) {
            console.error('Form submission error:', error);
        }
    };

    // Real-time validation handler - triggers validation when field changes
    const handleFieldChange = useCallback(async (field: keyof MeetingFormData) => {
        await trigger(field);
    }, [trigger]);

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            <Controller
                name="title"
                control={control}
                render={({ field }) => (
                    <FloatingLabelInput
                        label="Meeting Title"
                        placeholder="e.g., Team Standup"
                        icon={<Calendar className="w-4 h-4 text-gray-500" />}
                        error={errors.title?.message}
                        required
                        {...field}
                        onChange={(e) => {
                            field.onChange(e);
                            handleFieldChange('title');
                        }}
                    />
                )}
            />

            <Controller
                name="description"
                control={control}
                render={({ field }) => (
                    <Textarea
                        label="Description"
                        placeholder="Meeting description (optional)"
                        rows={4}
                        error={errors.description?.message}
                        {...field}
                        onChange={(e) => {
                            field.onChange(e);
                            handleFieldChange('description');
                        }}
                    />
                )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Controller
                    name="start_time"
                    control={control}
                    render={({ field }) => (
                        <FloatingLabelInput
                            label="Start Time"
                            type="datetime-local"
                            icon={<Clock className="w-4 h-4 text-gray-500" />}
                            error={errors.start_time?.message}
                            required
                            {...field}
                            onChange={(e) => {
                                field.onChange(e);
                                handleFieldChange('start_time');
                            }}
                        />
                    )}
                />

                <Controller
                    name="end_time"
                    control={control}
                    render={({ field }) => (
                        <FloatingLabelInput
                            label="End Time"
                            type="datetime-local"
                            icon={<Clock className="w-4 h-4 text-gray-500" />}
                            error={errors.end_time?.message}
                            required
                            {...field}
                            onChange={(e) => {
                                field.onChange(e);
                                handleFieldChange('end_time');
                            }}
                        />
                    )}
                />
            </div>

            <div className="flex gap-4 pt-4">
                <Button
                    type="submit"
                    variant="primary"
                    isLoading={isSubmitting}
                    className="flex-1"
                >
                    {submitLabel}
                </Button>
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => router.back()}
                    disabled={isSubmitting}
                >
                    Cancel
                </Button>
            </div>
        </form>
    );
}
