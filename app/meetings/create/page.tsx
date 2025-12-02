/**
 * Create meeting page
 */

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { meetingsApi } from '@/lib/api/meetings';
import { MeetingForm } from '@/components/meetings/MeetingForm';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import type { MeetingFormData } from '@/lib/utils/validators';

export default function CreateMeetingPage() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (data: MeetingFormData) => {
        try {
            setError(null);
            const meeting = await meetingsApi.create(data);
            router.push(`/meetings/${meeting.id}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create meeting');
            throw err; // Re-throw to keep form in submitting state
        }
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-linear-to-br from-blue-50 via-purple-50 to-transparent dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <Link href="/meetings">
                        <Button variant="secondary" className="shadow-md hover:shadow-lg">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Meetings
                        </Button>
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <div className="bg-linear-to-r from-blue-600 to-purple-600 px-8 py-6">
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                            Create New Meeting
                        </h1>
                        <p className="text-blue-100 mt-2">Fill in the details below to schedule your meeting</p>
                    </div>
                    <div className="p-8">
                        {error && (
                            <Alert variant="error" onDismiss={() => setError(null)} className="mb-6">
                                {error}
                            </Alert>
                        )}

                        <MeetingForm
                            onSubmit={handleSubmit}
                            submitLabel="Create Meeting"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
