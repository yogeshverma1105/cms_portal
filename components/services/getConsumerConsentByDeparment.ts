import axios from "axios";
import baseUrl from "@/components/util/baseUrl";
import { number } from "framer-motion";




export interface ConsentHistoryItem {
  id: number;
  consent: number;
  consent_heading: string;
  previous_status: boolean | null;
  new_status: boolean;
  changed_at: string;
}
export interface ConsentItem {
  consent_id: number;
  consent_heading: string;
  agreed_count: number;
  declined_count: number;
  pending_count: number;
}
export interface summaryType{
completed_ivrs:number;
incomplete_ivrs:number
total_active_consents:number;
total_ivrs:number

}

export interface ConsumerConsentHistoryDepData {
  summary: summaryType;
  consent_wise_summary: ConsentItem[];
  ivrs_list: ConsentHistoryItem[];
}

export interface ConsumerConsentHistoryDepResponse {
  status: string;
  message: string;
  data: ConsumerConsentHistoryDepData;
  error: string | null;
}

const getConsumerConsentByDeparment = async (
  token: string,
): Promise<ConsumerConsentHistoryDepData> => {
  const url = `${baseUrl}department-consent-dashboard/`;

  const response = await axios.get<ConsumerConsentHistoryDepResponse>(
    url,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  if (response.data?.status !== "SUCCESS") {
    throw new Error(
      response.data?.message || "Failed to fetch consumer consent history"
    );
  }

  return response.data.data;
};

export default getConsumerConsentByDeparment;