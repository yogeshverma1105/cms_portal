export interface ConsentDetail {
  id: number;
  consent_heading: string;
  consent_description: string;
  consent_icon: string;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
  action: boolean;
}

export interface ConsentDetailsResponse {
  message: string;
  data: ConsentDetail[];
  error: string | null;
}