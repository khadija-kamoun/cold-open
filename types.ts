export interface GeneratedProfile {
  name: string;
  title: string;
  company: string;
  option1: string;
  option2: string;
  sources?: string[];
}

export interface GroundingSource {
  web?: {
    uri: string;
    title: string;
  };
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
