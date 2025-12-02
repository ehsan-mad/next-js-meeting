/**
 * Edit meeting page
 */

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { meetingsApi } from '@/lib/api/meetings';
import type { Meeting } from '@/lib/api/types';
import { MeetingForm } from '@/components/meetings/MeetingForm';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import type { MeetingFormData } from '@/lib/utils/validators';

export default function EditMeetingPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;

    const [meeting, setMeeting] = useState<Meeting | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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

    const handleSubmit = async (data: MeetingFormData) => {
        try {
            setError(null);
            await meetingsApi.update(id, data);
            router.push(`/meetings/${id}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update meeting');
            throw err; // Re-throw to keep form in submitting state
        }
    };

    if (isLoading) {
        return (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <LoadingSpinner size="lg" />
            </div>
        );
    }

    if (error && !meeting) {
        return (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Alert variant="error">{error}</Alert>
            </div>
        );
    }

    if (!meeting) {
        return (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Alert variant="error">Meeting not found</Alert>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-linear-to-br from-purple-50 via-pink-50 to-transparent dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <Link href={`/meetings/${id}`}>
                        <Button variant="secondary" className="shadow-md hover:shadow-lg">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Meeting
                        </Button>
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <div className="bg-linear-to-r from-purple-600 to-pink-600 px-8 py-6">
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                            Edit Meeting
                        </h1>
                        <p className="text-purple-100 mt-2">Update your meeting details</p>
                    </div>
                    <div className="p-8">
                        {error && (
                            <Alert variant="error" onDismiss={() => setError(null)} className="mb-6">
                                {error}
                            </Alert>
                        )}

                        <MeetingForm
                            initialData={meeting}
                            onSubmit={handleSubmit}
                            submitLabel="Update Meeting"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
