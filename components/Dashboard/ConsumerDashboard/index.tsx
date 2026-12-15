"use client";
import axios from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useRouter } from "next/navigation";
import {
  User,
  LogIn,
  ShieldCheck,
  Phone,
  Fingerprint,
  CreditCard,
  Check,
  Hourglass,
  RadioTower,
  Search as SearchIcon,
  Filter as FilterIcon,
  HistoryIcon,
  FileCheck2,
  RefreshCw,
  MapPin,
  UserRound,
} from "lucide-react";

import ConsumerCard from "../../common/UI/Cards/Card";
import MainModel from "../../common/UI/Model";
import Toast, { ToastType } from "../../common/UI/Toast";
import { ConsentDetail } from "@/lib/type/consent";
import getConsentDetails from "../../services/getConsentDetails";

import GiveConsent from "@/components/consent/giveConsent";
import ReConsent from "@/components/consent/reConsent";
import HistoryConsent from "@/components/consent/historyConsent";
import BulkConsent from "@/components/consent/bilkConsent";

import { useAppAuth } from "@/context/AuthAppContext";
import { Consumer, ConsumerDetails } from "@/lib/type/auth";
import getConsumerConsentData, {
  type consent,
  ConsumerConsent,
} from "@/components/services/getConsumerConsent";
import getConsumerConsentHistory ,{type ConsumerConsentHistoryData } from "@/components/services/getConsumerConsentHistory";
import InfoPill from "../InfoPill";
import StatCard from "../StatCard";
import TabPill from "../TabPill";
import Wave from "../Wave";
import TowerIcon from "../TowerIcon";
import DashboardOverview from "../DashboardOverview";
import baseUrl from "@/components/util/baseUrl";
/* ---------- Font ---------- */

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/* ---------- Demo Consumer Data ---------- */

const consumer = {
  name: "Rahul Sharma",
  mobile: "6595959595",
  aadhaar: "XXXX-XXXX-1234",
  pan: "ABCDE****F",
};

/* ---------- Types ---------- */

// interface Connection {
//   id: string;
//   ivrsNumber: string;
//   consumerName: string;
//   address: string;
//   lastConsent: string;
//   status: ConsentStatus;
//   hasConsent: boolean;
// }

type TabKey = "All" | "Completed" | "Pending" | "Not Started";
type ModalType = "history" | "consent" | "reconsent" | "giveConsent" | null;
/* ---------- Demo Connections (har id / ivrsNumber unique) ---------- */

// const connections: Connection[] = [
//   {
//     id: "1",
//     ivrsNumber: "12345678901",
//     consumerName: "Rahul Sharma",
//     address: "House 18, Wright Town, Jabalpur, Madhya Pradesh",
//     lastConsent: "18 Nov 2025",
//     status: "Completed",
//     hasConsent: true,
//   },
//   {
//     id: "4",
//     ivrsNumber: "12345678904",
//     consumerName: "Meera Sharma",
//     address: "B-12, Civil Lines, Jabalpur, Madhya Pradesh",
//     lastConsent: "-",
//     status: "Pending",
//     hasConsent: false,
//   },
// ];

/* ---------- Modal Config (component ke bahar: har render pe nahi banega) ---------- */

const MODAL_CONFIG = {
  history: {
    title: "Consent History",
    subtitle: "View previous consent records",
    icon: <HistoryIcon size={22} />,
  },
  consent: {
    title: "Consent Details",
    subtitle: "Electricity connection consent information",
    icon: <FileCheck2 size={22} />,
  },
  reconsent: {
    title: "Re-consent",
    subtitle: "Review and initiate your consent process",
    icon: <RefreshCw size={22} />,
  },
  giveConsent: {
    title: "Give Consent",
    subtitle: "Review and submit your electricity connection consent",
    icon: <FileCheck2 size={22} />,
  },
};

/* ---------- Common Styles ---------- */

const NAVY = "text-[#13224f]";

const CARD =
  "rounded-[14px] border border-white bg-white/90 shadow-[0_2px_10px_rgba(90,110,180,0.13)]";

/* ---------- Dashboard ---------- */

export default function Dashboard() {
  const router = useRouter();
  const { logout, token, refresstoken, consumerDetails } = useAppAuth();

  const [consentDetails, setConsentDetails] = useState<ConsentDetail[]>([]);

  const [consumerConsentDetails, setConsumerConsentDetails] =
    useState<ConsumerConsent | null>(null);

  const [consumerConsentHistoryDetails, setConsumerConsentHistoryDetails] =
    useState<ConsumerConsentHistoryData | null>(null);

  const [selectedIVRS, setSelectedIVRS] = useState<Consumer | null>(null);

  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const [activeTab, setActiveTab] = useState<TabKey>("All");

  const [loading, setLoading] = useState(false);

  const [consentAnswers, setConsentAnswers] = useState<
    Record<number, "yes" | "no">
  >({});
  const [consentBulkAnswers, setConsentBulkAnswers] = useState<
    Record<number, "yes" | "no">
  >({});

  const [query, setQuery] = useState("");
  const [showAllServices, setShowAllServices] = useState(false);
  // const [connectionList, setConnectionList] =useState(null);
  // Consent API Data
  const [isConsentLoading, setIsConsentLoading] = useState(false);

  // Individual consent answers
 
  // const [isBulkConsentOpen, setIsBulkConsentOpen] = useState(false);
  const [toast, setToast] = useState<{
    id: number;
    type: ToastType;
    message: string;
    description?: string;
    duration?: number;
  } | null>(null);

  const fetchConsent = useCallback(async (token: string) => {
    try {
      if (!token) return;
      setIsConsentLoading(true);

      const response = await getConsentDetails(token);
      setConsentDetails(response);
    } catch (error) {
      console.error("Consent details fetch error:", error);
      setToast({
        id: Date.now(),
        type: "error",
        message: "Unable to load consent details",
        description: "Please try again.",
        duration: 3000,
      });
    } finally {
      setIsConsentLoading(false);
    }
  }, []);
  useEffect(() => {
    if (!token) return;
    fetchConsent(token);
  }, [token, fetchConsent]);

  useEffect(() => {
    if (!consentDetails?.length) return;

    setConsentBulkAnswers((prev) => {
      const updatedAnswers = { ...prev };

      consentDetails.forEach((item) => {
        // Sirf naye consent ko default YES dena hai
        if (updatedAnswers[item.id] === undefined) {
          updatedAnswers[item.id] = "yes";
        }
      });

      return updatedAnswers;
    });
  }, [consentDetails]);

  const fetchConsumerConsentData = useCallback(async (token: string) => {
    try {
      setLoading(true);

      const response = await getConsumerConsentData(token);
      setConsumerConsentDetails(response);
    } catch (error: any) {
      console.error(
        "API Error:",
        error?.response?.data?.message || error.message,
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!token) return;

    fetchConsumerConsentData(token);
  }, [token, fetchConsumerConsentData]);

  const fetchConsumerConsentHistory = useCallback(
    async (token: string, ivrsNumber: string) => {
      try {
        const response = await getConsumerConsentHistory(token, ivrsNumber);
        // console.log("Consumer Consent History:", response);

        setConsumerConsentHistoryDetails(response ?? null);
      } catch (error: any) {
        console.error(
          "Failed to fetch consumer consent history:",
          error.response?.data || error.message,
        );
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (!token || !selectedIVRS?.consumer_no) return;

    fetchConsumerConsentHistory(token, selectedIVRS.consumer_no);
  }, [token, selectedIVRS?.consumer_no, fetchConsumerConsentHistory]);

  useEffect(() => {
    if (!selectedIVRS || !consumerConsentDetails?.ivrs_list?.length) {
      clearConsentAnswers();
      return;
    }

    const matchedIVRS = consumerConsentDetails.ivrs_list.find(
      (ivrs) => ivrs.consumer_ivrs_no === selectedIVRS.consumer_no,
    );

    if (!matchedIVRS) {
      clearConsentAnswers();
      return;
    }

    clearConsentAnswers();

    matchedIVRS.consents.forEach((oldConsent) => {
      const masterConsent = consentDetails.find(
        (item) => item.consent_heading === oldConsent.consent_heading,
      );

      if (masterConsent) {
        handleConsentAnswer(
          masterConsent.id,
          oldConsent.is_agreed ? "yes" : "no",
        );
      }
    });
  }, [selectedIVRS, consumerConsentDetails]);
  const clearConsentAnswers = useCallback(() => {
    setConsentAnswers({});
  }, []);

  // const handleBulkConsent = () => {
  //   const eligibleCount = connectionList.filter(
  //     (c) => c.status !== "Completed",
  //   ).length;

  //   if (eligibleCount === 0) return;

  //   const today = new Date().toLocaleDateString("en-IN", {
  //     day: "2-digit",
  //     month: "short",
  //     year: "numeric",
  //   });

  //   // Dummy status update
  //   setConnectionList((previous) =>
  //     previous.map((connection) =>
  //       connection.status !== "Completed"
  //         ? {
  //             ...connection,
  //             hasConsent: true,
  //             status: "Completed",
  //             lastConsent: today,
  //           }
  //         : connection,
  //     ),
  //   );

  //   setIsBulkConsentOpen(false);

  //   setToast({
  //     id: Date.now(),
  //     type: "success",
  //     message: "Bulk Consent Successful!",
  //     description: `Consent completed for ${eligibleCount} connections.`,
  //     duration: 3000,
  //   });
  // };

  const handleGiveConsent = async () => {
    if (!selectedIVRS) return;

    const activeConsents = consentDetails.filter((consent) => consent.action);

    // Validate all consent answers
    const allAnswered = activeConsents.every(
      (consent) => consentAnswers[consent.id] !== undefined,
    );

    if (!allAnswered) {
      setToast({
        id: Date.now(),
        type: "error",
        message: "Please select all consent options",
        description: "Answer every consent before submitting.",
        duration: 3000,
      });
      return;
    }

    // API Payload
    const payload = {
      consumer_ivrs_no: selectedIVRS.consumer_no,
      consents: activeConsents.map((consent) => ({
        consent_id: consent.id,
        is_agreed: consentAnswers[consent.id] === "yes",
      })),
    };

    try {
      const response = await axios.post(
`${baseUrl}consumer-consent-details/`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // Reset states
      setActiveModal(null);
      setSelectedIVRS(null);
      setConsentAnswers({});

      setToast({
        id: Date.now(),
        type: "success",
        message: "Consent Submitted Successfully!",
        description:
          response.data.message || "Your consent has been saved successfully.",
        duration: 3000,
      });
    } catch (error: any) {
      console.error("Consent API Error:", error);

      setToast({
        id: Date.now(),
        type: "error",
        message: "Consent Submission Failed!",
        description:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
        duration: 3000,
      });
    }
  };
  const handleConsumerLogout = async () => {
    console.log("Logging out consumer");
    await logout();
    window.location.replace("/");
    // router.replace("/");
    // router.refresh();
};
  const handleBulkGiveConsent = async () => {
    setLoading(true);
    setIsConsentLoading(true);
    const payload = {
      ivrs_list: consumerDetails?.consumer_no?.map((ivrs) => ({
        consumer_ivrs_no: ivrs.consumer_no,

        consents: consentDetails.map((item) => ({
          consent_id: item.id,
          is_agreed:
            consentBulkAnswers[item.id] === undefined
              ? true
              : consentBulkAnswers[item.id] === "yes",
        })),
      })),
    };
    if (!payload.ivrs_list || payload.ivrs_list.length === 0) {
      setToast({
        id: Date.now(),
        type: "error",
        message: "No IVRS connections found.",
        description:
          "Please select at least one IVRS connection to submit consent.",
        duration: 3000,
      });
      return;
    }
    if (!token) {
      setToast({
        id: Date.now(),
        type: "error",
        message: "Authentication Error",
        description: "User is not authenticated. Please log in again.",
        duration: 3000,
      });
      return;
    }
    try {
      const response = await axios.post(
        `${baseUrl}bulk-consumer-consent/`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("Bulk Consent Response:", response.data);
      if (response.status === 200 || response.data?.success === "SUCCESS") {
        setIsConsentLoading(false);
        fetchConsumerConsentData(token)
        setToast({
          id: Date.now(),
          type: "success",
          message: "Bulk Consent Submitted Successfully!",
          description:
            response.data.message ||
            "Your bulk consent has been submitted successfully.",
          duration: 3000,
        });
        setIsConsentLoading(false);
        fetchConsumerConsentData(token)
      }
    } catch (error: any) {
      setToast({
        id: Date.now(),
        type: "error",
        message: "Bulk Consent Submission Failed!",
        description:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
        duration: 3000,
      });
    } finally {
      setActiveModal(null);
      setLoading(false);
      
    }
  };

  const onConsumerAction = (connection: Consumer, action: string) => {
    setSelectedIVRS(connection);
    if (action == "consent") {
      setActiveModal("giveConsent");
    } else if (action == "history") {
      setActiveModal("history");
    } else if (action == "reconsent") {
      setActiveModal("reconsent");
    }
  };

  const handleConsentAnswer = useCallback((id: number, value: "yes" | "no") => {
    setConsentAnswers((previous) => ({
      ...previous,
      [id]: value,
    }));
  }, []);
  const handleBulkConsentAnswer = (id: number, value: "yes" | "no") => {
    setConsentBulkAnswers((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const closeConnectionModal = () => {
    setActiveModal(null);
    setSelectedIVRS(null);
  };

  const currentModal = activeModal ? MODAL_CONFIG[activeModal] : null;

  /* ---------- Dynamic Counts ---------- */
  const counts = useMemo(() => {
    const total = consumerDetails?.total_records ?? 0;
    const completed = consumerConsentDetails?.total_consents ?? 0;

    return {
      total,
      completed,
      pending: Math.max(total - completed, 0),
    };
  }, [consumerDetails?.total_records, consumerConsentDetails?.total_consents]);

  /* ---------- Tabs ---------- */

  const TABS: {
    key: TabKey;
    label: string;
    count: number;
    icon?: ReactNode;
  }[] = [
    { key: "All", label: "All", count: counts.total },
    {
      key: "Completed",
      label: "Completed",
      count: counts.completed,
      icon: <Check size={15} strokeWidth={3.5} className="text-[#1fa35a]" />,
    },
    {
      key: "Pending",
      label: "Pending",
      count: counts.pending,
      icon: (
        <Hourglass size={14} strokeWidth={2.4} className="text-[#e0731a]" />
      ),
    },
    // {
    //   key: "Not Started",
    //   label: "Not Started",
    //   count: counts.notStarted,
    //   icon: <FileText size={14} strokeWidth={2.2} className="text-[#6a4cd8]" />,
    // },
  ];
  console.log(consumerConsentDetails?.ivrs_list, "consumerConsentDetails");

  /* ---------- Page UI ---------- */

  return (
    <div
      className={`${font.className} w-full overflow-x-hidden bg-linear-to-br from-[#e6f0fd] via-[#edf2fc] to-[#e9ecfb] p-2 sm:p-3 md:p-4`}
    >
      {toast && (
        <Toast
          key={toast.id}
          type={toast.type}
          message={toast.message}
          description={toast.description}
          duration={toast.duration}
          onClose={() => setToast(null)}
        />
      )}
      <div className="mx-auto w-full max-w-7xl rounded-2xl border border-[#cfdcf3] bg-white p-2 sm:rounded-[18px] sm:p-3">
        <div className="space-y-2 sm:space-y-2.5 animate-slideUp">
          {/* Welcome Header */}
           <DashboardOverview
            consumerName={
              consumerDetails?.consumer_no?.[0]?.consumer_name ?? ""
            }
            mobileNumber={consumerDetails?.primary_mobile_no ?? ""}
            aadhaar={consumer.aadhaar}
            pan={consumer.pan}
            counts={counts}
            handleConsumerLogout={handleConsumerLogout}
          />

          <section className="rounded-2xl border border-[#d6e2f5] bg-linear-to-br from-[#e6f0fd] via-[#edf2fc] to-[#e9ecfb] p-3 sm:p-4">
            {/* Title + Search + Filter */}

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 items-start gap-3">
                <RadioTower
                  size={34}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-[#2864b7]"
                />

                <div className="min-w-0 leading-tight">
                  <h2
                    className={`text-[17px] font-extrabold sm:text-[20px] ${NAVY}`}
                  >
                    Your IVRS Connections Details
                  </h2>

                  <p className="mt-0.5 text-[11.5px] font-medium text-[#1f2f55] sm:text-[13px]">
                    View and manage consent for your electricity connections.
                  </p>
                </div>
              </div>

              <div className="flex w-full items-center gap-3 lg:w-auto">
                <label className="flex h-10 min-w-0 flex-1 items-center gap-3 rounded-xl border border-white bg-white px-3 shadow-[0_2px_10px_rgba(90,110,180,0.15)] sm:px-4 lg:w-107.5 lg:flex-none">
                  <SearchIcon size={18} className="shrink-0 text-[#2a3a62]" />

                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search IVRS connections..."
                    aria-label="Search IVRS connections"
                    className="min-w-0 flex-1 bg-transparent text-[12px] font-medium text-[#13224f] outline-none placeholder:text-[#6b7893] sm:text-[13px]"
                  />
                </label>

                <button
                  type="button"
                  aria-label="Reset search and filters"
                  title="Reset search and filters"
                  onClick={() => {
                    setQuery("");
                    setActiveTab("All");
                    setShowAllServices(false);
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white bg-white text-[#13224f] shadow-[0_2px_10px_rgba(90,110,180,0.15)] transition hover:bg-[#f3f7fe]"
                >
                  <FilterIcon size={18} strokeWidth={2} />
                </button>
              </div>
            </div>
            {(consumerConsentDetails?.ivrs_list?.length ?? 0) === 0 && (
              <div className="mt-3 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                <BulkConsent
                  consentDetails={consentDetails}
                  isConsentLoading={isConsentLoading}
                  consentBulkAnswers={consentBulkAnswers}
                  handleBulkConsentAnswer={handleBulkConsentAnswer}
                  handleBulkGiveConsent={handleBulkGiveConsent}
                  consumerDetails={consumerDetails}
                  closeConnectionModal={closeConnectionModal}
                />
              </div>
            )}

            {(consumerConsentDetails?.ivrs_list?.length ?? 0) > 0 && (
              <>
                <div className="mt-3 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">
                    {TABS.map((tab) => (
                      <TabPill
                        key={tab.key}
                        active={activeTab === tab.key}
                        onClick={() => {
                          setActiveTab(tab.key);
                          setShowAllServices(false);
                        }}
                        icon={tab.icon}
                      >
                        {tab.label} ({tab.count})
                      </TabPill>
                    ))}
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {consumerDetails?.consumer_no?.map((connection) => {
                  const matchedIVRS = consumerConsentDetails?.ivrs_list?.find(
                    (ivrs) =>
                      ivrs.consumer_ivrs_no === connection.consumer_no
                  );

                  return (
                    <ConsumerCard
                      key={connection.consumer_no}
                      status={!!matchedIVRS}
                      consumerDetails={connection}
                      onConsumerAction={onConsumerAction}
                      consumerConsentDetails={matchedIVRS}
                    />
                  );
                })}
                </div>
              </>
            )}
          </section>
        </div>
      </div>

      <MainModel
        open={!!activeModal && !!selectedIVRS}
        onClose={closeConnectionModal}
        title={currentModal?.title ?? ""}
        subtitle={currentModal?.subtitle}
        icon={currentModal?.icon}
      >
        {selectedIVRS && (
          <div className="w-full min-w-75 space-y-4 p-4 sm:min-w-130 sm:p-6 bg-blue-50">
            {/* Selected Connection Information */}

            <div className="relative overflow-hidden rounded-2xl border border-[#dce7f7] bg-white p-5 shadow-sm">
              {/* Decorative Background */}

              <div className="relative">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e3edff] text-[#2456a6]">
                      <Phone size={17} />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#71809b]">
                        Consumer Details
                      </p>
                      <p className="text-sm font-bold text-[#142b57]">
                        IVRS Information
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#d5e4fb] bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#3264ad]">
                    Selected
                  </span>
                </div>

                {/* IVRS Number */}
                <div className="mt-5 rounded-xl border border-[#dce8fa] bg-white/80 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#8492aa]">
                    IVRS Number
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold tracking-wide text-[#17376f]">
                    {selectedIVRS.consumer_no}
                  </h3>
                </div>

                {/* Consumer Information */}
                <div className="mt-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8efff] text-[#315fa8]">
                      <UserRound size={16} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8492aa]">
                        Consumer Name
                      </p>
                      <p className="mt-0.5 wrap-break-word text-sm font-bold text-[#1b3158]">
                        {selectedIVRS.consumer_name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8efff] text-[#315fa8]">
                      <MapPin size={16} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8492aa]">
                        Address
                      </p>
                      <p className="mt-0.5 wrap-break-word text-sm leading-relaxed text-[#52627e]">
                        {selectedIVRS.address_1}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 1. CONSENT HISTORY */}

            {activeModal === "history" && (
              <HistoryConsent
                isConsentLoading={isConsentLoading}
                consumerConsentHistoryDetails={consumerConsentHistoryDetails}
                
              />
            )}

           
            {/* 3. RE-CONSENT */}

            {activeModal === "reconsent" && (
              <ReConsent
                consentDetails={consentDetails}
                isConsentLoading={isConsentLoading}
                consentAnswers={consentAnswers}
                handleConsentAnswer={handleConsentAnswer}
                handleGiveConsent={handleGiveConsent}
                closeConnectionModal={closeConnectionModal}
              />
            )}
            {/* 4. GIVE CONSENT */}

            {activeModal === "giveConsent" && (
              <GiveConsent
                consentDetails={consentDetails}
                isConsentLoading={isConsentLoading}
                consentAnswers={consentAnswers}
                handleConsentAnswer={handleConsentAnswer}
                handleGiveConsent={handleGiveConsent}
                closeConnectionModal={closeConnectionModal}
              />
            )}
          </div>
        )}
      </MainModel>
    </div>
  );
}
