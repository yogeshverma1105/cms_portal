"use client";

import React, {
  FormEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { UserRound, Phone, ArrowRight, ShieldCheck } from "lucide-react";

import { useAppAuth } from "@/context/AuthAppContext";
import { User } from "@/lib/type/auth";

import Button from "../UI/Button";
import Input from "../UI/Input";
import OTPInput from "../UI/OtpInput";
import Toast, { type ToastType } from "../UI/Toast";
import verifyOtp  from "@/components/services/verifyOtp";
import sendOtp  from "@/components/services/sendOtp";
import getConsumerMobileData, {type Consumer} from "@/components/services/getConsumermobileData";

/* ---------- Constants ---------- */

// const DEV_MODE = true;
// const DASHBOARD_ROUTE = "/consent/sdjshfgdh";
// const REDIRECT_DELAY = 1500;
// const RESEND_SECONDS = 60;
const MOBILE_REGEX = /^[6-9]\d{9}$/;

/* ---------- Helpers (component ke bahar: har render pe re-create nahi honge) ---------- */

interface ToastData {
  id: number;
  type: ToastType;
  message: string;
  description?: string;
  duration: number;
}

// Axios error ho ya manual throw, dono se message nikalta hai
const getErrorMessage = (err: any, fallback: string): string =>
  err?.response?.data?.message ||
  err?.response?.data?.detail ||
  err?.message ||
  fallback;

// DEV mode me message se OTP nikalta hai
// const extractDevOtp = (message?: string): string => {
//   const match = message?.match(/OTP is\s*(\d{6})/i);
//   return match ? `DEV MODE: Your OTP is ${match[1]}` : "";
// };

export default function Login() {
  const router = useRouter();
  const pathname = usePathname();
  const { setAuthData, isAuthenticated, isLoading,setConsumerDetails } = useAppAuth();
  const [consumerDetails, setComsumerDetails] = useState<Consumer[]>([]);

  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(false);
  const [devMessage, setDevMessage] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);

  const redirectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // const clearRedirectTimer = useCallback(() => {
  //   if (redirectTimer.current) {
  //     clearTimeout(redirectTimer.current);
  //     // null karna zaroori hai, warna wapas aane par verify guard block kar dega
  //     redirectTimer.current = null;
  //   }
  // }, []);

  /* ---------- Toast ---------- */

  const showToast = useCallback(
    (type: ToastType, message: string, description?: string, duration = 3000) => {
      setToast({ id: Date.now(), type, message, description, duration });
    },
    [],
  );

  const handleToastClose = useCallback(() => setToast(null), []);

  /* ---------- Effect 1: page active hone par saara state reset ---------- */

  // useEffect(() => {
  //   clearRedirectTimer();
  //   setMobile("");
  //   setError("");
  //   setLoading(false);
  //   setOtpSent(false);
  //   setDevMessage("");
  //   setResendTimer(0);
  //   setIsRedirecting(false);
  //   setToast(null);
  //   setResetTrigger((p) => !p);

  //   return clearRedirectTimer; // unmount par timer clear
  // }, [pathname, clearRedirectTimer]);

  /* ---------- Effect 2: already logged-in hai to dashboard bhejo ---------- */

  // useEffect(() => {
  //   // isRedirecting true ho to skip: verify ke baad toast dikhana hai, turant redirect nahi
  //   if (isLoading || !isAuthenticated || isRedirecting) return;
  //   router.replace(DASHBOARD_ROUTE);
  // }, [isLoading, isAuthenticated, isRedirecting, router]);

  /* ---------- Effect 3: resend countdown ---------- */

  const isCounting = resendTimer > 0;

  useEffect(() => {
    if (!isCounting) return;

    const id = setInterval(() => {
      setResendTimer((p) => Math.max(p - 1, 0));
    }, 1000);

    return () => clearInterval(id);
  }, [isCounting]); // pehle [resendTimer] tha: har second interval recreate hota tha

  /* ---------- Send / Resend OTP (ek hi function) ---------- */

  const HandleSendOtp = useCallback(
    async (isResend = false) => {
      setError("");
      setLoading(true);

      try {
       const consumerResponse = await getConsumerMobileData({mobile_number: mobile.trim(),});
       if (consumerResponse.status === "SUCCESS" && consumerResponse.consumer_no?.length > 0) {
        setConsumerDetails({
          primary_mobile_no: consumerResponse.primary_mobile_no,
          total_records: consumerResponse.total_records,
          consumer_no: consumerResponse.consumer_no,
        });
        const response = await sendOtp({ mobile });
        setDevMessage(response?.message);
        setOtpSent(true);
        showToast(
          "success",
          isResend ? "OTP resent successfully!" : "OTP sent successfully!",
          `${isResend ? "New OTP" : "OTP"} sent to +91 ${mobile}`,
          5000,
        );
        
       }else{
        setOtpSent(false);
        setError(
          getErrorMessage(
            consumerResponse.message,
            consumerResponse.message,
          ),
        );
       }
       
        
      } catch (err: any) {
        console.error("Send OTP Error:", err);
        setError(
          getErrorMessage(
            err,
            `Unable to ${isResend ? "resend" : "send"} OTP. Please try again.`,
          ),
        );
      } finally {
        setLoading(false);
      }
    },
    [mobile, showToast],
  );


  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!MOBILE_REGEX.test(mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    HandleSendOtp(false);
  };

  const handleResendOTP = () => {
    if (loading || isCounting) return;
    HandleSendOtp(true);
  };

  /* ---------- Verify OTP ---------- */

  const handleVerifyOTP = useCallback(
    async (value: string) => {
      // Guard: 6 digit nahi, already loading, ya redirect ho raha hai
      if (value.length !== 6 || loading || redirectTimer.current) return;

      setError("");
      setLoading(true);

      try {
        const response = await verifyOtp({ mobile, otp: value });
        const data = response?.data;

        // Backend shape: { message, data: { verified, access, refresh, ... }, error }
        if (!data?.verified || !data?.access || !data?.refresh) {
          throw new Error(response?.message || "Invalid OTP");
        }

       setOtpSent(false)
        setAuthData(data.access, data.refresh, {
          user_id: data.user_id,
          mobile: data.mobile,
          user_created: data.user_created,
        } as User);

        showToast("success", "OTP verified successfully!", "Welcome to Consumer Dashboard!");
        setTimeout(() => {
                    router.push(
                        `/consent`
                    );
                }, 500);

        
      } catch (err: any) {
        console.error("Verify OTP Error:", err);
        showToast("error", "Invalid OTP!", "Invalid OTP. Please try again.", 4000); 
      } finally {
        setLoading(false);
      }
    },
    [loading, mobile, setAuthData, showToast],
  );

 

  /* ---------- Render guard: auth check ya redirect chal raha ho to blank ---------- */

  // if (isLoading || (isAuthenticated && !isRedirecting)) return null;

  const resendLabel = loading
    ? "Sending OTP..."
    : isCounting
      ? `Resend OTP in 00:${String(resendTimer).padStart(2, "0")}`
      : "Resend OTP";

  return (
    <div className="flex w-full items-center justify-center">
      {/* Global Toast */}
      {toast && (
        <Toast
          key={toast.id}
          type={toast.type}
          message={toast.message}
          description={toast.description}
          duration={toast.duration}
          onClose={handleToastClose}
        />
      )}

      <section
        aria-labelledby="login-title"
        className="
          relative flex h-112.5 w-full max-w-md
          flex-col overflow-hidden rounded-3xl
          border border-gray-300 bg-white
          px-5 py-7 shadow-2xl
          sm:px-8 sm:py-8
          lg:max-w-102.5 lg:py-7
        "
      >
        <div
          className="
            relative mx-auto flex h-16 w-16 shrink-0
            items-center justify-center rounded-full
            bg-[#d5e6ff] text-[#102f70]
            ring-4 ring-white sm:h-18 sm:w-18
          "
        >
          {otpSent ? (
            <ShieldCheck size={34} strokeWidth={2.5} />
          ) : (
            <UserRound size={34} strokeWidth={2.6} fill="currentColor" />
          )}
        </div>

        {/* Heading */}
        <div className="relative mt-4 shrink-0 text-center">
          <h2
            id="login-title"
            className="text-2xl font-extrabold tracking-tight text-[#153477] sm:text-[28px]"
          >
            {otpSent ? "Verify OTP" : "Consumer Login"}
          </h2>

          <p className="mx-auto mt-2 max-w-[50ch] text-sm leading-6 text-[#4a5a78]">
            {otpSent
              ? `Enter the 6-digit OTP sent to +91 ${mobile}`
              : "Login your registered mobile number to proceed."}
          </p>
        </div>

        {/* Form Area */}
        <div className="relative mt-6 flex-1">
        
          {!otpSent ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <Input
                id="mobile"
                name="mobile"
                label="Mobile Number"
                type="tel"
                placeholder="Enter 10-digit mobile number"
                icon={<Phone />}
                value={mobile}
                onChange={(e) => {
                  // Sirf digits, max 10
                  setMobile(e.target.value.replace(/\D/g, "").slice(0, 10));
                  if (error) setError("");
                }}
                error={error}
                required
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
                rightIcon={!loading && <ArrowRight size={16} />}
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </Button>
            </form>
          ) : (
            <div className="space-y-5">
              {/* Development OTP */}
              {devMessage && (
                <div className="rounded-lg border border-green-200 bg-green-50 p-3">
                  <p className="text-xs font-semibold leading-5 text-green-700">
                    {devMessage}
                  </p>
                </div>
              )}

              <OTPInput onChangeOTP={handleVerifyOTP} resetTrigger={resetTrigger} />

              {/* Resend */}
              <div className="flex items-center justify-center gap-1">
                <p className="text-sm text-gray-500">Didn&apos;t receive the OTP?</p>

                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={loading || isCounting}
                  className={`text-sm font-semibold transition ${
                    loading || isCounting
                      ? "cursor-not-allowed text-gray-400"
                      : "cursor-pointer text-blue-700 hover:text-blue-900 hover:underline"
                  }`}
                >
                  {resendLabel}
                </button>
              </div>

              {error && (
                <p className="text-center text-sm font-medium text-red-600">{error}</p>
              )}

              {/* <button
                type="button"
                onClick={handleChangeMobile}
                disabled={loading}
                className="
                  block w-full text-center text-sm
                  font-semibold text-blue-700
                  transition hover:text-blue-900
                  hover:underline disabled:opacity-50
                "
              >
                Change Mobile Number
              </button> */}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}