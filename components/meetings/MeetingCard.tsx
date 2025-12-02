/**
 * Meeting Card component - displays a single meeting
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Clock, Users, Download, Edit, Trash2 } from 'lucide-react';
import type { Meeting } from '@/lib/api/types';
import { formatDateTime, formatDate, formatTime } from '@/lib/utils/formatters';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

interface MeetingCardProps {
    meeting: Meeting;
    onDelete?: (id: string) => void;
    onExport?: (id: string) => void;
    isDeleting?: boolean;
}

export function MeetingCard({
    meeting,
    onDelete,
    onExport,
    isDeleting = false,
}: MeetingCardProps) {
    const { addToast } = useToast();
    return (
        <Card className="group">
            <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                        <Link href={`/meetings/${meeting.id}`}>
                            <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-all duration-300 hover:translate-x-1 group-hover:text-blue-700 dark:text-gray-100 group-hover:text-blue-300">
                                {meeting.title}
                            </h3>
                        </Link>
                        {meeting.description && (
                            <p className="text-gray-600 mt-2 dark:text-gray-400 line-clamp-2 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                                {meeting.description}
                            </p>
                        )}
                    </div>
                </div>

                <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 bg-blue-50 dark:bg-blue-900/20 px-3 py-2 rounded-lg transition-all duration-300 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30">
                        <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
                        <span className="font-medium">{formatDate(meeting.start_time)}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 bg-purple-50 dark:bg-purple-900/20 px-3 py-2 rounded-lg transition-all duration-300 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/30">
                        <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400 group-hover:text-purple-700 dark:group-hover:text-purple-300" />
                        <span className="font-medium">
                            {formatTime(meeting.start_time)} - {formatTime(meeting.end_time)}
                        </span>
                    </div>
                    {meeting.participants.length > 0 && (
                        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-lg transition-all duration-300 group-hover:bg-green-100 dark:group-hover:bg-green-900/30">
                            <Users className="w-4 h-4 text-green-600 dark:text-green-400 group-hover:text-green-700 dark:group-hover:text-green-300" />
                            <span className="font-medium">{meeting.participants.length} participant{meeting.participants.length !== 1 ? 's' : ''}</span>
                        </div>
                    )}
                </div>

                {meeting.participants.length > 0 && (
                    <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Participants:</h4>
                        <div className="flex flex-wrap gap-2">
                            {meeting.participants.map((participant) => (
                                <span
                                    key={participant.id}
                                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-linear-to-r from-blue-100 to-blue-200 text-blue-800 dark:from-blue-900 dark:to-blue-800 dark:text-blue-200 shadow-sm"
                                >
                                    {participant.name}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Link href={`/meetings/${meeting.id}`} className="flex-1">
                        <Button variant="primary" className="w-full group-hover:shadow-lg transition-all duration-300">
                            View Details
                        </Button>
                    </Link>

                    {onExport && (
                        <Button
                            variant="secondary"
                            onClick={() => onExport(meeting.id)}
                            title="Export to Calendar"
                            size="sm"
                            className="group-hover:bg-gray-50 dark:group-hover:bg-gray-700 transition-all duration-300"
                        >
                            <Download className="w-4 h-4" />
                        </Button>
                    )}

                    <Link href={`/meetings/${meeting.id}/edit`}>
                        <Button variant="secondary" title="Edit Meeting" size="sm" className="group-hover:bg-gray-50 dark:group-hover:bg-gray-700 transition-all duration-300">
                            <Edit className="w-4 h-4" />
                        </Button>
                    </Link>

                    {onDelete && (
                        <Button
                            variant="danger"
                            onClick={() => onDelete(meeting.id)}
                            isLoading={isDeleting}
                            title="Delete Meeting"
                            size="sm"
                            className="group-hover:bg-red-600 dark:group-hover:bg-red-700 transition-all duration-300"
                        >
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
