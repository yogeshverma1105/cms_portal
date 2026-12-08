
import axios from "axios";
import baseUrl from "@/components/util/baseUrl";


export interface VerifyOtpPayload {
  mobile: string;
  otp: string;
}

export interface VerifyOtpResponse {
  message: string;
  data: {
    mobile: string;
    user_id: number;
    user_created: boolean;
    verified: boolean;
    access: string;
    refresh: string;
  };
  error: string | null;
}

const verifyOtp = async (payload: VerifyOtpPayload): Promise<VerifyOtpResponse> => {
  
   const url = `${baseUrl}verify-otp/`;
  
    const response = await axios.post<VerifyOtpResponse>(
      url,
      payload
    );

  if (response.data?.error || !response.data?.data?.verified) {
    throw new Error(
      response.data?.error || response.data?.message || "OTP verification failed"
    );
  }

  return response.data;
};

export default verifyOtp;
