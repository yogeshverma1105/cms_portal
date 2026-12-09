

// interface Item {
//   question: string;
//   yes: number;
//   no: number;
//   unanswered?: number; 
// }

// const fmt = (n: number) => n.toLocaleString("en-IN");

// export default function ConsentAnalytics({ data }: { data: Item[] }) {
//   return (
//     <section>
//       <div className="mb-5">
//         <h2 className="text-lg font-bold text-[#142b57]">Question-wise Consent Analytics</h2>
//         <p className="text-sm text-[#71809b]">Consent response breakdown for each question</p>
//       </div>

//       <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
//         {data.map((item) => {
//           const total = item.yes + item.no;
//           const percent = (value: number) => (total ? (value / total) * 100 : 0);

//           return (
//             <div
//               key={item.question}
//               className="flex flex-col rounded-2xl border border-[#e3eaf4] bg-white p-5 shadow-sm"
//             >
//               {/* Question + total */}
//               <p className="min-h-10 text-sm font-semibold text-[#263b61]">{item.question}</p>
//               <p className="mt-1 text-xs text-gray-500">Total: {fmt(total)}</p>

//               {/* Progress bar */}
//               <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-gray-100">
//                 <div className="bg-green-500" style={{ width: `${percent(item.yes)}%` }} />
//                 <div className="bg-red-400" style={{ width: `${percent(item.no)}%` }} />
//               </div>

//               {/* Stat boxes */}
//               <div className="mt-4 grid grid-cols-2 gap-2 text-center">
//                 <div className="rounded-xl bg-green-50 p-2">
//                   <p className="text-base font-bold text-green-700">{fmt(item.yes)}</p>
//                   <p className="text-[11px] text-green-700">Yes ({percent(item.yes).toFixed(0)}%)</p>
//                 </div>
//                 <div className="rounded-xl bg-red-50 p-2">
//                   <p className="text-base font-bold text-red-600">{fmt(item.no)}</p>
//                   <p className="text-[11px] text-red-600">No ({percent(item.no).toFixed(0)}%)</p>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }
import {type ConsentItem} from "@/components/services/getConsumerConsentByDeparment";


const fmt = (n: number) => n.toLocaleString("en-IN");

export default function ConsentAnalytics({
  consentSummary ,
}: {
  consentSummary: ConsentItem[];
}) {
  return (
    <section>
      <div className="mb-5">
        <h2 className="text-lg font-bold text-[#142b57]">
          Question-wise Consent Analytics
        </h2>
        <p className="text-sm text-[#71809b]">
          Consent response breakdown for each question
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {consentSummary?.map((item) => {
          const total =
            item.agreed_count +
            item.declined_count +
            item.pending_count;

          const percent = (value: number) =>
            total > 0 ? (value / total) * 100 : 0;

          return (
            <div
              key={item.consent_id}
              className="flex flex-col rounded-2xl border border-[#e3eaf4] bg-white p-5 shadow-sm"
            >
              {/* Consent Heading */}
              <p className="min-h-10 text-sm font-semibold text-[#263b61]">
                {item.consent_heading}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Total: {fmt(total)}
              </p>

              {/* Progress Bar */}
              <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="bg-green-500"
                  style={{ width: `${percent(item.agreed_count)}%` }}
                />

                <div
                  className="bg-red-400"
                  style={{ width: `${percent(item.declined_count)}%` }}
                />

                {/* <div
                  className="bg-yellow-400"
                  style={{ width: `${percent(item.pending_count)}%` }}
                /> */}
              </div>

              {/* Stats */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-center">

                {/* Agreed */}
                <div className="rounded-xl bg-green-50 p-2">
                  <p className="text-base font-bold text-green-700">
                    {fmt(item.agreed_count)}
                  </p>
                  <p className="text-[11px] text-green-700">
                    Agreed ({percent(item.agreed_count).toFixed(0)}%)
                  </p>
                </div>

                {/* Declined */}
                <div className="rounded-xl bg-red-50 p-2">
                  <p className="text-base font-bold text-red-600">
                    {fmt(item.declined_count)}
                  </p>
                  <p className="text-[11px] text-red-600">
                    Declined ({percent(item.declined_count).toFixed(0)}%)
                  </p>
                </div>

                {/* Pending */}
                {/* <div className="rounded-xl bg-yellow-50 p-2">
                  <p className="text-base font-bold text-yellow-700">
                    {fmt(item.pending_count)}
                  </p>
                  <p className="text-[11px] text-yellow-700">
                    Pending ({percent(item.pending_count).toFixed(0)}%)
                  </p>
                </div> */}

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
