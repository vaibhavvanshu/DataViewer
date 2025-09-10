export interface DataItem {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string;
  contact: { address: string; number: string; email: string }[];
  medical_issue: string;
}


export interface ApiResponse {
  data: DataItem[];
  total: number;
  page: number;
  limit: number;
}
