
export type SurgeryStatus = 'Scheduled' | 'In Progress' | 'Completed' | 'Delayed' | 'Cancelled';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F' | 'Other';
  medicalHistory: string;
}

export interface Operation {
  id: string;
  patientId: string;
  patientName: string;
  mobileNumber: string;
  surgeonName: string;
  procedure: string;
  startTime: string; // ISO string
  status: SurgeryStatus;
  priority: 'Routine' | 'Urgent' | 'Emergency';
  notes?: string;
  otAmount: number;
}

export interface AnalyticsData {
  procedureType: string;
  count: number;
}
