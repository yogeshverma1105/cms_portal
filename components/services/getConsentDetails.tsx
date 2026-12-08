import axios from "axios";
import baseUrl from "@/components/util/baseUrl";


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

const getConsentDetails = async (
  token: string
): Promise<ConsentDetailsResponse["data"]> => {
  console.log(token,"token")
  const url = `${baseUrl}consent-details/`;

  const response = await axios.get<ConsentDetailsResponse>(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.data?.error) {
    throw new Error(response.data.error);
  }

  return response.data.data;
};

export default getConsentDetails;
