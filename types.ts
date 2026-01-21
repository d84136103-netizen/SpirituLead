
export enum AppTab {
  DASHBOARD = 'dashboard',
  FICA = 'fica',
  HOPE = 'hope',
  LIBRARY = 'library',
  SIMULATION = 'simulation',
  CHAPLAIN = 'chaplain'
}

export interface EvidenceRecord {
  id: string;
  title: string;
  author: string;
  year: number;
  snippet: string;
  impact: string;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
}

export interface PatientProfile {
  id: string;
  name: string;
  background: string;
  spirituality: 'Religious' | 'SBNR' | 'Indigenous' | 'Atheist';
  scenario: string;
}
