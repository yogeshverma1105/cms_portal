
import axios from "axios";
import baseUrl from "@/components/util/baseUrl";
export interface ConsumerMobilePayload {
  mobile: string;
}

export interface SendOtpResponse {
  message: string;
  data: {
    mobile: string;
  };
  error: string | null;
}

const sendOtp = async (
  payload: ConsumerMobilePayload
): Promise<SendOtpResponse> => {
  const url = `${baseUrl}send-otp/`;

  const response = await axios.post<SendOtpResponse>(
    url,
    payload
  );

  if (response.data?.error) {
    throw new Error(response.data.error);
  }

  return response.data;
};

export default sendOtp;
