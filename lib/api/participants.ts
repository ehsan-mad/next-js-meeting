/**
 * Participant API service
 * Handles all participant-related API calls
 */

import { apiClient } from './client';
import type {
    Participant,
    AddParticipantRequest,
    Meeting,
    ConflictResponse,
} from './types';

export const participantsApi = {
    /**
     * Add a participant to a meeting
     */
    async add(meetingId: string, data: AddParticipantRequest): Promise<Participant> {
        return apiClient.post<Participant>(
            `/meetings/${meetingId}/participants/`,
            data
        );
    },

    /**
     * Remove a participant from a meeting
     */
    async remove(meetingId: string, email: string): Promise<void> {
        return apiClient.delete<void>(
            `/meetings/${meetingId}/participants/${encodeURIComponent(email)}/`
        );
    },

    /**
     * Get all meetings for a participant by email
     */
    async getMeetings(email: string): Promise<Meeting[]> {
        return apiClient.get<Meeting[]>(
            `/participants/${encodeURIComponent(email)}/meetings/`
        );
    },

    /**
     * Get meetings for participant within date range
     */
    async getMeetingsByDateRange(
        email: string,
        startDate: string,
        endDate: string
    ): Promise<Meeting[]> {
        return apiClient.get<Meeting[]>(
            `/participants/${encodeURIComponent(email)}/meetings/?start_date=${startDate}&end_date=${endDate}`
        );
    },

    /**
     * Check for scheduling conflicts for a participant
     */
    async checkConflicts(email: string): Promise<ConflictResponse> {
        return apiClient.get<ConflictResponse>(
            `/participants/${encodeURIComponent(email)}/conflicts/`
        );
    },
};
