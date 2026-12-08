
type IconName = "shield" | "bell" | "lock";

const TEXT = {
  badge: "Official DISCOM Consumer Portal",
  title1: "MP East Zone",
  title2: "Consent Management",
  title3: "System",
  desc: "A secure and transparent platform to manage your consent for communication, service updates and important notifications.",
  features: [
    "Secure & Trusted",
    "Your Data Your Control",
    "Quick & Easy Access",
  ],
};

const PATHS: Record<IconName, string> = {
  shield:
    "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zm-3.5-10 2.5 2.5 4.5-5",
  bell:
    "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
  lock:
    "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
};

const FEATURE_ICONS: IconName[] = ["shield", "bell", "lock"];

const Icon = ({
  name,
  size = 24,
}: {
  name: IconName;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={PATHS[name]} />
  </svg>
);

export default function HeroContent() {
  return (
    <section className="flex min-w-0 flex-col items-start text-left">
      {/* Badge */}
      <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm text-white">
        <span className="h-2 w-2 rounded-full bg-green-500 animate-breathe" />
        {TEXT.badge}
      </span>

      {/* Heading */}
      <h1 className="flex flex-col text-left leading-[1.05] tracking-tight">
        <span className="text-2xl font-extrabold text-[#F2F2F2] sm:text-5xl">
          {TEXT.title1}
        </span>

        <span className="mt-1 text-2xl font-extrabold text-[#F2F2F2] sm:text-4xl">
          {TEXT.title2}
        </span>

        <span className="mt-1 text-2xl font-extrabold text-amber-400 sm:text-4xl">
          {TEXT.title3}
        </span>
      </h1>

      {/* Yellow Line */}
      <div className="my-2 h-1 w-24 rounded-full bg-[#f5c518] sm:my-4 sm:w-36" />

      {/* Description */}
      <p className="max-w-[52ch] text-base leading-relaxed text-[#dbdddf]">
        {TEXT.desc}
      </p>

      {/* Features */}
      <ul className="mt-6  hidden w-full grid-cols-3 gap-y-4 sm:grid">
        {TEXT.features.map((feature, index) => (
          <li
            key={feature}
            className="flex flex-col items-center gap-2 px-1 text-center sm:border-x sm:border-[#c5d5ee] sm:first:border-l"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#d3e0f5] text-white shadow-md sm:h-12 sm:w-12">
              <Icon name={FEATURE_ICONS[index]} />
            </span>

            <span className="text-[9px] font-semibold leading-snug text-white sm:text-[10px]">
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
