/**
 * Meeting List component - displays a list of meetings
 */

'use client';

import React from 'react';
import type { Meeting } from '@/lib/api/types';
import { MeetingCard } from './MeetingCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ListSkeleton } from '@/components/ui/LoadingSkeleton';
import { Calendar } from 'lucide-react';

interface MeetingListProps {
    meetings: Meeting[];
    isLoading?: boolean;
    onDelete?: (id: string) => void;
    onExport?: (id: string) => void;
    deletingId?: string;
}

export function MeetingList({
    meetings,
    isLoading = false,
    onDelete,
    onExport,
    deletingId,
}: MeetingListProps) {
    if (isLoading) {
        return (
            <div className="py-12">
                <ListSkeleton items={3} />
            </div>
        );
    }

    if (meetings.length === 0) {
        return (
            <div className="text-center py-12">
                <Calendar className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No meetings yet
                </h3>
                <p className="text-gray-600">
                    Get started by creating your first meeting
                </p>
            </div>
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {meetings.map((meeting) => (
                <MeetingCard
                    key={meeting.id}
                    meeting={meeting}
                    onDelete={onDelete}
                    onExport={onExport}
                    isDeleting={deletingId === meeting.id}
                />
            ))}
        </div>
    );
}
