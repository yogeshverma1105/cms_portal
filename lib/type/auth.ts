export interface User {
  user_id: number;
  mobile: string;
  user_created: boolean;
}
export interface AuthContextType {
  user: User | null;
  token: string | null;
  refresstoken: string | null;
  mobile: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  consumerDetails: ConsumerDetails | null;
  setConsumerDetails: (data: ConsumerDetails | null) => void;
  adminToken: string | null;
  adminRefreshToken: string | null;
  isAdminAuthenticated: boolean;
  setAdminAuthData: (
    accessToken: string,
    refreshToken: string
  ) => void;

  adminLogout: () => Promise<void>;


  setAuthData: (
    accessToken: string,
    refreshToken: string,
    userData: User
  ) => void;
  

  setMobileAuthData: (phone: string) => void;

  logout: (
    accessToken?: string,
    refreshToken?: string
  ) => Promise<void>;
}
export interface Consumer {
  consumer_no: string;
  consumer_name: string;
  address_1: string;
}

export interface ConsumerDetails {
  primary_mobile_no: string;
  total_records: number;
  consumer_no: Consumer[];
}