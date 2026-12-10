
import axios from "axios";
import baseUrl from "@/components/util/baseUrl";


export interface consent {
  id: number;
  consent_heading: string;
  consent_description: string;
  consent_icon: string;
  is_agreed: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface consumerConsentIvrsDetails {
  consumer_ivrs_no: string;
  total_consents: number;
  consents: consent[];
  
}

export interface ConsumerConsent {
  mobile: string;
  total_consents: number;
  ivrs_list: consumerConsentIvrsDetails[];
}


export interface ConsumerConsentResponse {
  status: string;
  message: string;
  data: ConsumerConsent;
  error: string | null;
}



 const getConsumerConsentData = async (
  token: string
): Promise<ConsumerConsentResponse["data"]> => {
  const url = `${baseUrl}get-consumer-consent/`;

  const response = await axios.get<ConsumerConsentResponse>(
    url,{
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  );
  console.log(response,"responseresponse")
  if (response.data?.status !== "SUCCESS") {
    throw new Error(
      response.data?.message || "Failed to fetch consumer data"
    );
  }

  return response.data.data;
};
 export default getConsumerConsentData
