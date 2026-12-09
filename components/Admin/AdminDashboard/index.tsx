"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import AreaFilters, { DashboardFilters } from "../AreaFilters";
import DashboardStats from "../DashboardStats";
import ConsentAnalytics from "../ConsentAnalytics";
import ConsumerSearch from "../ConsumerSearch";
import ConsumerTable from "../ConsumerTable";
import MISReports from "../MISReports";
import { LayoutDashboard } from "lucide-react";
import RevokedConsentMIS from "../RevokedConsentMIS";
import ConsentReceivedMIS from "../ConsentReceivedMIS";

import getConsumerConsentByDeparment , {type ConsumerConsentHistoryDepResponse }  from "@/components/services/getConsumerConsentByDeparment";
import { useAppAuth } from "@/context/AuthAppContext";

const initialFilters: DashboardFilters = {
  circle: "jabalpur",
  division: "all",
  status: "all",
  from: "2026-11-01",
  to: "2026-12-02",
};

// const sampleConsumers: Consumer[] = [
//   {
//     id: 1,
//     consumer_no: "1000123456",
//     consumer_name: "Rahul Sharma",
//     mobile: "9876543210",
//     circle: "jabalpur",
//     division: "city",
//     status: "completed",
//     submitted_at: "2026-11-20",
//   },
//   {
//     id: 2,
//     consumer_no: "1000123457",
//     consumer_name: "Kavita Sharma",
//     mobile: "9876543211",
//     circle: "jabalpur",
//     division: "city",
//     status: "pending",
//     submitted_at: "2026-11-22",
//   },
//   {
//     id: 3,
//     consumer_no: "1000123458",
//     consumer_name: "Amit Verma",
//     mobile: "9876543212",
//     circle: "jabalpur",
//     division: "rural",
//     status: "completed",
//     submitted_at: "2026-11-24",
//   },
//   {
//     id: 4,
//     consumer_no: "1000123459",
//     consumer_name: "Priya Patel",
//     mobile: "9876543213",
//     circle: "sagar",
//     division: "city",
//     status: "not_started",
//     submitted_at: "",
//   },
//   {
//     id: 5,
//     consumer_no: "1000123460",
//     consumer_name: "Rohit Jain",
//     mobile: "9876543214",
//     circle: "jabalpur",
//     division: "rural",
//     status: "completed",
//     submitted_at: "2026-11-27",
//   },
//   {
//     id: 6,
//     consumer_no: "1000123461",
//     consumer_name: "Neha Gupta",
//     mobile: "9876543215",
//     circle: "rewa",
//     division: "city",
//     status: "pending",
//     submitted_at: "2026-11-29",
//   },
//   {
//     id: 7,
//     consumer_no: "1000123462",
//     consumer_name: "Suresh Tiwari",
//     mobile: "9876543216",
//     circle: "jabalpur",
//     division: "city",
//     status: "completed",
//     submitted_at: "2026-12-01",
//   },
//   {
//     id: 8,
//     consumer_no: "1000123463",
//     consumer_name: "Anjali Singh",
//     mobile: "9876543217",
//     circle: "jabalpur",
//     division: "rural",
//     status: "not_started",
//     submitted_at: "",
//   },
// ];

const questionData = [
  {
    question: "SMS Gateway Consent",
    yes: 5200000,
    no: 800000,
    unanswered: 1000000,
  },
  {
    question: "Payment Gateway Consent",
    yes: 4800000,
    no: 900000,
    unanswered: 1300000,
  },
  {
    question: "Government Subsidy / Solar",
    yes: 3900000,
    no: 1100000,
    unanswered: 2000000,
  },
  {
    question: "Field Technician Services",
    yes: 5500000,
    no: 500000,
    unanswered: 1000000,
  },
  {
    question: "Connection Services",
    yes: 4500000,
    no: 1200000,
    unanswered: 1300000,
  },
  {
    question: "Grievance Information",
    yes: 4100000,
    no: 900000,
    unanswered: 2000000,
  },
];

export default function AdminDashboard() {
  // const [filters, setFilters] = useState(initialFilters);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const {adminToken}=useAppAuth()
  const [consumerConsentDetails ,setConsumerConsentDetails]=useState<any|null>(null)
  // const filteredConsumers = useMemo(() => {
  //   return sampleConsumers.filter((consumer) => {
  //     const matchesCircle =
  //       filters.circle === "all" || consumer.circle === filters.circle;

  //     const matchesDivision =
  //       filters.division === "all" || consumer.division === filters.division;

  //     const matchesStatus =
  //       filters.status === "all" || consumer.status === filters.status;

  //     const matchesDate =
  //       !consumer.submitted_at ||
  //       (consumer.submitted_at >= filters.from &&
  //         consumer.submitted_at <= filters.to);

  //     const searchValue = search.trim().toLowerCase();
  //     const matchesSearch =
  //       !searchValue ||
  //       consumer.consumer_no.includes(searchValue) ||
  //       consumer.consumer_name.toLowerCase().includes(searchValue) ||
  //       consumer.mobile.includes(searchValue);

  //     return (
  //       matchesCircle &&
  //       matchesDivision &&
  //       matchesStatus &&
  //       matchesDate &&
  //       matchesSearch
  //     );
  //   });
  // }, [filters, search]);

  // const pageSize = 5;
  // const totalPages = Math.max(
  //   1,
  //   Math.ceil(filteredConsumers.length / pageSize),
  // );

  // const paginatedConsumers = filteredConsumers.slice(
  //   (page - 1) * pageSize,
  //   page * pageSize,
  // );

  // const handleApplyFilters = (nextFilters: DashboardFilters) => {
  //   setFilters(nextFilters);
  //   setPage(1);
  // };
  const fetchConsumersConsentDetails = useCallback(async (token: string) => {
  try {
    const response = await getConsumerConsentByDeparment(token);
    console.log(response, "Consumer Consent Details Response");
    if (response) {
      setConsumerConsentDetails(response);
    }

  } catch (error: unknown) {
    console.error("Failed to fetch consumer consent details:", error);
  }
}, []);

useEffect(() => {
  if (!adminToken) return;
  fetchConsumersConsentDetails(adminToken);
}, [adminToken, fetchConsumersConsentDetails]);

const TOTAL_CONSUMERS = 7000000;

const summary = useMemo(() => {
  const apiSummary = consumerConsentDetails?.summary;

  const totalIVRS = apiSummary?.total_ivrs ?? 0;
  const completedIVRS = apiSummary?.completed_ivrs ?? 0;

  return {
    totalConsumers: TOTAL_CONSUMERS,
    consentGiven: totalIVRS,
    pending: Math.max(0, TOTAL_CONSUMERS - totalIVRS),
    fullyCompleted: completedIVRS,
  };
}, [consumerConsentDetails]);

  return (
    <main className="min-h-screen w-full   space-y-6 bg-[#f5f8fd] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-2 animate-slideUp">
        <div className="flex flex-col gap-4 rounded-2xl border border-blue-100 bg-linear-to-r from-white via-blue-50/60 to-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4">
            {/* Icon badge */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30">
              <LayoutDashboard size={24} />
            </div>

            <div>
              <span className="inline-block rounded-full bg-blue-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest text-blue-700">
                MPEZ Admin Panel
              </span>
              <h1 className="mt-1.5 bg-linear-to-r from-[#142b57] to-blue-700 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
                CMS Dashboard
              </h1>
              <p className="mt-0.5 text-sm text-[#71809b]">
                Consumer consent monitoring and management
              </p>
            </div>
          </div>

          {/* Status chip */}
          <div className="flex items-center gap-2 self-start rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 sm:self-center">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Live
          </div>
        </div>
        {/* <AreaFilters filters={filters} onApply={handleApplyFilters} /> */}
        <DashboardStats summary={summary} />
        {/* NEW: Consent Received MIS */}
        <ConsentReceivedMIS />
        {/* Existing Question-wise Analytics */}
        <ConsentAnalytics consentSummary={consumerConsentDetails?.consent_wise_summary } />
        <ConsumerSearch
          value={search}
          onSearch={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />
        {/* Existing Consumer Records */}
        {/* <ConsumerTable
          consumers={paginatedConsumers}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        /> */}
        {/* NEW: Revoked Consent MIS */}
        {/* <RevokedConsentMIS />
        <MISReports filters={filters} consumers={filteredConsumers} />{" "} */}
      </div>
    </main>
  );
}
