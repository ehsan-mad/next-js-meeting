/**
 * TypeScript type definitions for Meeting Scheduler API
 * Matches Django backend models and API responses
 */

// Base Meeting interface matching Django Meeting model
export interface Meeting {
  id: string;              // UUID from Django
  title: string;
  description: string | null;
  start_time: string;      // ISO 8601 datetime string
  end_time: string;        // ISO 8601 datetime string
  participants: Participant[];
  created_at: string;
  updated_at: string;
}

// Participant interface matching Django Participant model
export interface Participant {
  id: string;              // UUID from Django
  email: string;
  name: string;
  created_at: string;
}

// Request types for creating/updating
export interface CreateMeetingRequest {
  title: string;
  description?: string;
  start_time: string;      // ISO 8601 format
  end_time: string;        // ISO 8601 format
}

export interface UpdateMeetingRequest {
  title?: string;
  description?: string;
  start_time?: string;
  end_time?: string;
}

export interface AddParticipantRequest {
  email: string;
  name: string;
}

// Response types
export interface ConflictResponse {
  participant_email: string;
  has_conflicts: boolean;
  conflicts: Array<{
    meeting_1: Meeting;
    meeting_2: Meeting;
  }>;
}

export interface ApiError {
  detail?: string;
  [key: string]: any;
}

// Utility types
export type MeetingFormData = Omit<CreateMeetingRequest, 'start_time' | 'end_time'> & {
  start_time: string;
  end_time: string;
};
