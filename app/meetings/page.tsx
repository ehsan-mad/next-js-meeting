/**
 * Meetings list page
 */

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { meetingsApi } from '@/lib/api';
import type { Meeting } from '@/lib/api';
import { MeetingList } from '@/components/meetings';
import { Button, Alert } from '@/components/ui';

export default function MeetingsPage() {
    const [meetings, setMeetings] = useState<Meeting[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    useEffect(() => {
        loadMeetings();
    }, []);

    const loadMeetings = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await meetingsApi.getAll();
            setMeetings(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load meetings');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this meeting?')) {
            return;
        }

        try {
            setDeletingId(id);
            setError(null);
            await meetingsApi.delete(id);
            setMeetings(meetings.filter((m) => m.id !== id));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete meeting');
        } finally {
            setDeletingId(null);
        }
    };

    const handleExport = async (id: string) => {
        try {
            setError(null);
            const meeting = meetings.find((m) => m.id === id);
            const filename = meeting ? `${meeting.title}.ics` : undefined;
            await meetingsApi.downloadICS(id, filename);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to export meeting');
        }
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-10">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4">
                        <div>
                            <h1 className="text-4xl sm:text-5xl font-extrabold bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
                                Your Meetings
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
                                Manage and organize all your scheduled meetings
                            </p>
                        </div>
                        <Link href="/meetings/create">
                            <Button variant="primary" className="shadow-xl hover:shadow-2xl text-lg px-8 py-4">
                                <Plus className="w-5 h-5 mr-2" />
                                Create Meeting
                            </Button>
                        </Link>
                    </div>

                    {error && (
                        <Alert variant="error" onDismiss={() => setError(null)} className="mt-6">
                            {error}
                        </Alert>
                    )}
                </div>

                {/* Meetings List */}
                <MeetingList
                    meetings={meetings}
                    isLoading={isLoading}
                    onDelete={handleDelete}
                    onExport={handleExport}
                    deletingId={deletingId}
                />
            </div>
        </div>
    );
}
