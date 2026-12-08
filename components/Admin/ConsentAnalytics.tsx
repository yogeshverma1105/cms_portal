
// interface Item {
//   question: string;
//   yes: number;
//   no: number;
//   unanswered: number;
// }

// export default function ConsentAnalytics({ data }: { data: Item[] }) {
//   return (
//     <section className="rounded-2xl border border-[#e3eaf4] bg-white p-5 shadow-sm">
//       <h2 className="text-lg font-bold text-[#142b57]">Question-wise Consent Analytics</h2>
//       <p className="mb-6 text-sm text-[#71809b]">Consent response breakdown for each question</p>

//       <div className="space-y-6">
//         {data.map((item) => {
//           const total = item.yes + item.no + item.unanswered;
//           const percent = (value: number) => total ? (value / total) * 100 : 0;

//           return (
//             <div key={item.question}>
//               <div className="mb-2 flex flex-wrap justify-between gap-2">
//                 <p className="text-sm font-semibold text-[#263b61]">{item.question}</p>
//                 <p className="text-xs text-gray-500">Total: {total.toLocaleString("en-IN")}</p>
//               </div>

//               <div className="flex h-3 overflow-hidden rounded-full bg-gray-100">
//                 <div className="bg-green-500" style={{ width: `${percent(item.yes)}%` }} />
//                 <div className="bg-red-400" style={{ width: `${percent(item.no)}%` }} />
//                 <div className="bg-amber-400" style={{ width: `${percent(item.unanswered)}%` }} />
//               </div>

//               <div className="mt-2 flex flex-wrap gap-4 text-xs">
//                 <span className="text-green-700">Yes: {item.yes.toLocaleString("en-IN")}</span>
//                 <span className="text-red-600">No: {item.no.toLocaleString("en-IN")}</span>
//                 <span className="text-amber-700">Not Answered: {item.unanswered.toLocaleString("en-IN")}</span>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }

interface Item {
  question: string;
  yes: number;
  no: number;
  unanswered?: number; // ab UI mein use nahi hota
}

const fmt = (n: number) => n.toLocaleString("en-IN");

export default function ConsentAnalytics({ data }: { data: Item[] }) {
  return (
    <section>
      <div className="mb-5">
        <h2 className="text-lg font-bold text-[#142b57]">Question-wise Consent Analytics</h2>
        <p className="text-sm text-[#71809b]">Consent response breakdown for each question</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.map((item) => {
          const total = item.yes + item.no;
          const percent = (value: number) => (total ? (value / total) * 100 : 0);

          return (
            <div
              key={item.question}
              className="flex flex-col rounded-2xl border border-[#e3eaf4] bg-white p-5 shadow-sm"
            >
              {/* Question + total */}
              <p className="min-h-10 text-sm font-semibold text-[#263b61]">{item.question}</p>
              <p className="mt-1 text-xs text-gray-500">Total: {fmt(total)}</p>

              {/* Progress bar */}
              <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-gray-100">
                <div className="bg-green-500" style={{ width: `${percent(item.yes)}%` }} />
                <div className="bg-red-400" style={{ width: `${percent(item.no)}%` }} />
              </div>

              {/* Stat boxes */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                <div className="rounded-xl bg-green-50 p-2">
                  <p className="text-base font-bold text-green-700">{fmt(item.yes)}</p>
                  <p className="text-[11px] text-green-700">Yes ({percent(item.yes).toFixed(0)}%)</p>
                </div>
                <div className="rounded-xl bg-red-50 p-2">
                  <p className="text-base font-bold text-red-600">{fmt(item.no)}</p>
                  <p className="text-[11px] text-red-600">No ({percent(item.no).toFixed(0)}%)</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}