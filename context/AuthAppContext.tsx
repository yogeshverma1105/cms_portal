
"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import Cookies from "js-cookie";

import {
  User,
  AuthContextType,
  ConsumerDetails,
} from "@/lib/type/auth";

const AuthAppContext = createContext<AuthContextType | undefined>(undefined);

export function AuthAppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Consumer Authentication
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [refresstoken, setRefreshToken] = useState<string | null>(null);
  const [mobile, setMobile] = useState<string | null>(null);

  const [consumerDetails, setConsumerDetailsState] =
    useState<ConsumerDetails | null>(null);

  // Admin Authentication
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminRefreshToken, setAdminRefreshToken] =
    useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  // Initialize Authentication From Cookies
  useEffect(() => {
    try {
        // const allCookies = Cookies.get();
        //   if (Object.keys(allCookies).length === 0) {
        //     window.location.replace("/");
        //     return;
        //   }

      const cookieToken = Cookies.get("authToken");
      console.log(cookieToken,"gettoken")
      const cookieRefreshToken = Cookies.get("refreshToken");
      const cookieUser = Cookies.get("userData");
      const cookieMobile = Cookies.get("phone");
      const cookieConsumerData = Cookies.get("consumerDetails");

      if (cookieToken) setToken(cookieToken);
      if (cookieRefreshToken) setRefreshToken(cookieRefreshToken);
      if (cookieUser) setUser(JSON.parse(cookieUser));
      if (cookieMobile) setMobile(cookieMobile);

      if (cookieConsumerData) {
        setConsumerDetailsState(JSON.parse(cookieConsumerData));
      }

      // Admin Cookies
      const cookieAdminToken = Cookies.get("departmentAccessToken");
      const cookieAdminRefreshToken = Cookies.get(
        "departmentRefreshToken"
      );

      if (cookieAdminToken) setAdminToken(cookieAdminToken);

      if (cookieAdminRefreshToken) {
        setAdminRefreshToken(cookieAdminRefreshToken);
      }

    } catch (error) {
      console.error("Auth initialization error:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Common Cookie Options
  const cookieOptions = {
  expires: 1,
  path: "/",
  sameSite: "lax" as const,
  secure: false,
};

  // ---------------- CONSUMER AUTH ----------------

  // Set Consumer Details
  const setConsumerDetails = (data: ConsumerDetails | null) => {
    if (data) {
      Cookies.set("consumerDetails", JSON.stringify(data), cookieOptions);
    } else {
      Cookies.remove("consumerDetails", { path: "/" });
    }

    setConsumerDetailsState(data);
  };

  // Set Consumer Auth Data
  const setAuthData = (
    accessToken: string,
    refreshToken: string,
    userData: User
  ) => {
    Cookies.set("authToken", accessToken, cookieOptions);
    console.log(accessToken)
    Cookies.set("refreshToken", refreshToken, cookieOptions);
    Cookies.set("userData", JSON.stringify(userData), cookieOptions);

    setToken(accessToken);
    setRefreshToken(refreshToken);
    setUser(userData);

    clearMobileCookies();
    setMobile(null);
  };

  // Set Mobile Auth
  const setMobileAuthData = (phone: string) => {
    Cookies.set("phone", phone, cookieOptions);
    setMobile(phone);
  };

  // Clear Consumer Cookies
  const clearAuthCookies = () => {
    Cookies.remove("authToken", { path: "/" });
    Cookies.remove("refreshToken", { path: "/" });
    Cookies.remove("userData", { path: "/" });
  };

  const clearMobileCookies = () => {
    Cookies.remove("phone", { path: "/" });
  };

  const clearConsumerCookies = () => {
    Cookies.remove("consumerDetails", { path: "/" });
  };

  // Clear Consumer Auth
  const clearAll = () => {
    clearAuthCookies();
    clearMobileCookies();
    clearConsumerCookies();

    setToken(null);
    setRefreshToken(null);
    setUser(null);
    setMobile(null);
    setConsumerDetailsState(null);
  };

  // Consumer Logout
  const logout = async () => {
    clearAll();
  };

  // ---------------- ADMIN AUTH ----------------

  // Set Admin Auth Data
  const setAdminAuthData = (
    accessToken: string,
    refreshToken: string
  ) => {
    Cookies.set(
      "departmentAccessToken",
      accessToken,
      cookieOptions
    );

    Cookies.set(
      "departmentRefreshToken",
      refreshToken,
      {
        ...cookieOptions,
        expires: 7,
      }
    );

    setAdminToken(accessToken);
    setAdminRefreshToken(refreshToken);
  };

  // Clear Admin Cookies
  const clearAdminCookies = () => {
    console.log("Clearing admin cookies");
    Cookies.remove("departmentAccessToken", { path: "/" });
    Cookies.remove("departmentRefreshToken", { path: "/" });
  };

  // Admin Logout
  const adminLogout = async () => {
    clearAdminCookies();

    setAdminToken(null);
    setAdminRefreshToken(null);
  };

  return (
    <AuthAppContext.Provider
      value={{
        // Consumer
        user,
        token,
        refresstoken,
        mobile,
        consumerDetails,
        setConsumerDetails,
        setAuthData,
        setMobileAuthData,
        logout,
        isAuthenticated: !!token && !!user,

        // Admin
        adminToken,
        adminRefreshToken,
        setAdminAuthData,
        adminLogout,
        isAdminAuthenticated: !!adminToken,

        // Common
        isLoading,
      }}
    >
      {children}
    </AuthAppContext.Provider>
  );
}

// Custom Hook
export function useAppAuth() {
  const context = useContext(AuthAppContext);

  if (!context) {
    throw new Error(
      "useAppAuth must be used within AuthAppProvider"
    );
  }

  return context;
}
