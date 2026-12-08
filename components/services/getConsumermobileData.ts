
import axios from "axios";
import baseUrl from "@/components/util/baseUrl";


export interface Consumer {
  consumer_no: string;
  consumer_name: string;
  address_1: string;
}



export interface ConsumerDetailsResponse {
  status: string;
  message: string;
  data: {
    status: string;
    message: string;
    request_id: string;
    primary_mobile_no: string;
    total_records: number;
    consumer_no: Consumer[];
  };
}


export interface ConsumerMobilePayload {
  mobile_number: string;
}

 const getConsumerMobileData = async (
  payload: ConsumerMobilePayload
): Promise<ConsumerDetailsResponse["data"]> => {
  const url = `${baseUrl}consumer-mobile-data/`;

  const response = await axios.post<ConsumerDetailsResponse>(
    url,
    payload
  );

  if (response.data?.status !== "SUCCESS") {
    throw new Error(
      response.data?.message || "Failed to fetch consumer data"
    );
  }

  return response.data.data;
};
 export default getConsumerMobileData
