/**
 * Meeting API service
 * Handles all meeting-related API calls
 */

import { apiClient } from './client';
import type {
    Meeting,
    CreateMeetingRequest,
    UpdateMeetingRequest,
} from './types';

export const meetingsApi = {
    /**
     * Get all meetings
     */
    async getAll(): Promise<Meeting[]> {
        return apiClient.get<Meeting[]>('/meetings/');
    },

    /**
     * Get meetings within a date range
     */
    async getByDateRange(startDate: string, endDate: string): Promise<Meeting[]> {
        return apiClient.get<Meeting[]>(
            `/meetings/?start_date=${startDate}&end_date=${endDate}`
        );
    },

    /**
     * Get a single meeting by ID
     */
    async getById(id: string): Promise<Meeting> {
        return apiClient.get<Meeting>(`/meetings/${id}/`);
    },

    /**
     * Create a new meeting
     */
    async create(data: CreateMeetingRequest): Promise<Meeting> {
        return apiClient.post<Meeting>('/meetings/', data);
    },

    /**
     * Update a meeting (full update)
     */
    async update(id: string, data: UpdateMeetingRequest): Promise<Meeting> {
        return apiClient.put<Meeting>(`/meetings/${id}/`, data);
    },

    /**
     * Partial update of a meeting
     */
    async partialUpdate(id: string, data: Partial<UpdateMeetingRequest>): Promise<Meeting> {
        return apiClient.patch<Meeting>(`/meetings/${id}/`, data);
    },

    /**
     * Delete a meeting
     */
    async delete(id: string): Promise<void> {
        return apiClient.delete<void>(`/meetings/${id}/`);
    },

    /**
     * Export meeting as ICS file
     */
    async exportICS(id: string): Promise<Blob> {
        return apiClient.downloadFile(`/meetings/${id}/export/`);
    },

    /**
     * Download ICS file to user's computer
     */
    async downloadICS(id: string, filename?: string): Promise<void> {
        const blob = await this.exportICS(id);
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename || `meeting-${id}.ics`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    },
};
