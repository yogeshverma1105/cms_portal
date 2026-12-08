
import { Users, ShieldCheck, Clock3 } from "lucide-react";

interface Props {
  summary: {
    totalConsumers: number;
    consentGiven: number;
    pending: number;
    fullyCompleted: number;
  };
}

export default function DashboardStats({ summary }: Props) {
  const cards = [
    {
      title: "Total Consumers",
      value: summary.totalConsumers,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      title: "Consent Given",
      value: summary.consentGiven,
      icon: ShieldCheck,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      title: "Pending Consent",
      value: summary.pending,
      icon: Clock3,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className={`rounded-2xl border ${card.border} bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#71809b]">
                  {card.title}
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#142b57]">
                  {card.value.toLocaleString("en-IN")}
                </h2>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.bg} ${card.color}`}
              >
                <Icon size={23} strokeWidth={2} />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
