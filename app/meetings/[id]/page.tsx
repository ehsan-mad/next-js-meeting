/**
 * Meeting detail page
 */

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Edit, Trash2, Download } from 'lucide-react';
import { meetingsApi } from '@/lib/api/meetings';
import type { Meeting } from '@/lib/api/types';
import { formatDate, formatTime } from '@/lib/utils/formatters';
import { ParticipantManager } from '@/components/meetings/ParticipantManager';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';

export default function MeetingDetailPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;

    const [meeting, setMeeting] = useState<Meeting | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (id) {
            loadMeeting();
        }
    }, [id]);

    const loadMeeting = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await meetingsApi.getById(id);
            setMeeting(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load meeting');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this meeting?')) {
            return;
        }

        try {
            setIsDeleting(true);
            setError(null);
            await meetingsApi.delete(id);
            router.push('/meetings');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete meeting');
            setIsDeleting(false);
        }
    };

    const handleExport = async () => {
        try {
            setError(null);
            const filename = meeting ? `${meeting.title}.ics` : undefined;
            await meetingsApi.downloadICS(id, filename);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to export meeting');
        }
    };

    if (isLoading) {
        return (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <LoadingSpinner size="lg" />
            </div>
        );
    }

    if (error && !meeting) {
        return (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Alert variant="error">{error}</Alert>
            </div>
        );
    }

    if (!meeting) {
        return (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Alert variant="error">Meeting not found</Alert>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-linear-to-br from-blue-50 via-transparent to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <Link href="/meetings">
                        <Button variant="secondary" className="shadow-md hover:shadow-lg">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Meetings
                        </Button>
                    </Link>
                </div>

                {error && (
                    <Alert variant="error" onDismiss={() => setError(null)} className="mb-6">
                        {error}
                    </Alert>
                )}

                <div className="space-y-8">
                    {/* Meeting Details with Gradient Header */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                        <div className="bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 px-8 py-6">
                            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                                <div className="flex-1">
                                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
                                        {meeting.title}
                                    </h1>
                                    {meeting.description && (
                                        <p className="text-blue-100 text-lg">{meeting.description}</p>
                                    )}
                                </div>
                                <div className="flex gap-2 flex-shrink-0">
                                    <Button
                                        variant="secondary"
                                        onClick={handleExport}
                                        title="Export to Calendar"
                                        className="bg-white/20 backdrop-blur border-white/30 text-white hover:bg-white/30"
                                    >
                                        <Download className="w-4 h-4" />
                                    </Button>
                                    <Link href={`/meetings/${id}/edit`}>
                                        <Button variant="secondary" title="Edit Meeting" className="bg-white/20 backdrop-blur border-white/30 text-white hover:bg-white/30">
                                            <Edit className="w-4 h-4" />
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="danger"
                                        onClick={handleDelete}
                                        isLoading={isDeleting}
                                        title="Delete Meeting"
                                        className="bg-red-500/80 backdrop-blur hover:bg-red-600"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="p-8">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="flex items-start gap-4 p-5 bg-blue-50 dark:bg-blue-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-800">
                                    <div className="p-3 bg-blue-500 rounded-lg">
                                        <Calendar className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">Date</p>
                                        <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-1">
                                            {formatDate(meeting.start_time)}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-5 bg-purple-50 dark:bg-purple-900/20 rounded-xl border-2 border-purple-200 dark:border-purple-800">
                                    <div className="p-3 bg-purple-500 rounded-lg">
                                        <Clock className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wide">Time</p>
                                        <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-1">
                                            {formatTime(meeting.start_time)} - {formatTime(meeting.end_time)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Participant Management */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                        <div className="bg-linear-to-r from-green-600 to-teal-600 px-8 py-6">
                            <h2 className="text-2xl sm:text-3xl font-bold text-white">
                                Participants
                            </h2>
                            <p className="text-green-100 mt-1">Manage meeting attendees</p>
                        </div>
                        <div className="p-8">
                            <ParticipantManager
                                meetingId={id}
                                participants={meeting.participants}
                                onParticipantAdded={loadMeeting}
                                onParticipantRemoved={loadMeeting}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
