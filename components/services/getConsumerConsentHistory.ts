import axios from "axios";
import baseUrl from "@/components/util/baseUrl";




export interface ConsentHistoryItem {
  id: number;
  consent: number;
  consent_heading: string;
  previous_status: boolean | null;
  new_status: boolean;
  changed_at: string;
}

export interface ConsumerConsentHistoryData {
  consumer_ivrs_no: string;
  total_records: number;
  history: ConsentHistoryItem[];
}

export interface ConsumerConsentHistoryResponse {
  status: string;
  message: string;
  data: ConsumerConsentHistoryData;
  error: string | null;
}

const getConsumerConsentHistory = async (
  token: string,
  consumer_ivrs_no: string
): Promise<ConsumerConsentHistoryData> => {
  const url = `${baseUrl}consumer-consent-history/`;

  const response = await axios.get<ConsumerConsentHistoryResponse>(
    url,
    {
      params: {
        consumer_ivrs_no: consumer_ivrs_no,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
// console.log(response , "responsebsdhgdfhgsfhgd");
  if (response.data?.status !== "SUCCESS") {
    throw new Error(
      response.data?.message || "Failed to fetch consumer consent history"
    );
  }

  return response.data.data;
};

export default getConsumerConsentHistory;