/**
 * Participant Manager component - add/remove participants
 */

'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserPlus, X, AlertTriangle } from 'lucide-react';
import { participantSchema, type ParticipantFormData } from '@/lib/utils/validators';
import { participantsApi } from '@/lib/api/participants';
import type { Participant, ConflictResponse } from '@/lib/api/types';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { FormSkeleton, LoadingSkeleton } from '@/components/ui/LoadingSkeleton';

interface ParticipantManagerProps {
    meetingId: string;
    participants: Participant[];
    onParticipantAdded: () => void;
    onParticipantRemoved: () => void;
}

export function ParticipantManager({
    meetingId,
    participants,
    onParticipantAdded,
    onParticipantRemoved,
}: ParticipantManagerProps) {
    const [conflicts, setConflicts] = useState<ConflictResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [removingEmail, setRemovingEmail] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ParticipantFormData>({
        resolver: zodResolver(participantSchema),
    });

    const onSubmit = async (data: ParticipantFormData) => {
        try {
            setError(null);
            setConflicts(null);

            // Add participant
            await participantsApi.add(meetingId, data);

            // Check for conflicts
            const conflictData = await participantsApi.checkConflicts(data.email);
            if (conflictData.has_conflicts) {
                setConflicts(conflictData);
            }

            reset();
            onParticipantAdded();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add participant');
        }
    };

    const handleRemove = async (email: string) => {
        try {
            setRemovingEmail(email);
            setError(null);
            await participantsApi.remove(meetingId, email);
            onParticipantRemoved();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to remove participant');
        } finally {
            setRemovingEmail(null);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Add Participant
                </h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Name"
                            placeholder="John Doe"
                            {...register('name')}
                            error={errors.name?.message}
                            required
                        />
                        <Input
                            label="Email"
                            type="email"
                            placeholder="john@example.com"
                            {...register('email')}
                            error={errors.email?.message}
                            required
                        />
                    </div>
                    <Button
                        type="submit"
                        variant="primary"
                        isLoading={isSubmitting}
                        className="w-full md:w-auto"
                    >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Add Participant
                    </Button>
                </form>
            </div>

            {error && (
                <Alert variant="error" onDismiss={() => setError(null)}>
                    {error}
                </Alert>
            )}

            {conflicts && conflicts.has_conflicts && (
                <Alert variant="warning">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className="w-4 h-4" />
                            <strong>Scheduling Conflicts Detected</strong>
                        </div>
                        <p className="text-sm mb-2">
                            This participant has conflicting meetings:
                        </p>
                        <ul className="text-sm space-y-1">
                            {conflicts.conflicts.map((conflict, idx) => (
                                <li key={idx}>
                                    • {conflict.meeting_1.title} overlaps with {conflict.meeting_2.title}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Alert>
            )}

            {participants.length > 0 && (
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Participants ({participants.length})
                    </h3>
                    <div className="space-y-2">
                        {participants.map((participant) => (
                            <div
                                key={participant.id}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-md border border-gray-200 hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700 transition-colors duration-200"
                            >
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-gray-100">{participant.name}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{participant.email}</p>
                                </div>
                                <Button
                                    variant="danger"
                                    onClick={() => handleRemove(participant.email)}
                                    isLoading={removingEmail === participant.email}
                                    title="Remove participant"
                                    size="sm"
                                    className="hover:bg-red-600 dark:hover:bg-red-700 transition-all duration-200"
                                >
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
