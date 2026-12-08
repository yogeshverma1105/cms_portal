import axios from "axios";
import baseUrl from "@/components/util/baseUrl";



interface DepartmentLoginResponse {
  status: string;
  message: string;
  data: {
    username: string;
    access: string;
    refresh: string;
  };
  error: null | string;
}

interface LoginPayload {
  username: string;
  password: string;
}

export const departmentLogin = async (
  payload: LoginPayload
): Promise<DepartmentLoginResponse> => {
  const response = await axios.post<DepartmentLoginResponse>(
    `${baseUrl}department-login/`,
    payload
  );

  return response.data;
};