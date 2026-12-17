"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Home,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Zap,
  UserRound,
  LogIn,
  Headset,
} from "lucide-react";
import Button from "@/components/common/UI/Button";


export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-svh flex-col bg-[#0a1f3d] animate-slideUp">

      <main className="relative isolate flex flex-1 items-center overflow-hidden">

        <div
          className="absolute inset-0 -z-10 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(rgba(125,190,255,.55) 1px, transparent 1.5px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="absolute -left-40 top-0 -z-10 h-122 w-md rounded-full bg-[#0b5cbf]/25 blur-[120px]" />

        <svg
          className="absolute inset-x-0 bottom-0 -z-10 h-24 w-full text-[#14507f]/70 sm:h-32"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,120 C240,40 480,40 720,100 C960,160 1200,150 1440,70 L1440,200 L0,200 Z"
          />
        </svg>

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-0">

          {/* Left Section */}
          <section className="min-w-0 text-center lg:text-left">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              Error 404
            </div>

            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl xl:text-7xl">
              Page Not
              <span className="block text-[#ffc107]">Found</span>
            </h1>

            <div className="mx-auto mt-4 h-1 w-44 rounded bg-[#ffc107] lg:mx-0" />

            <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-blue-100/80 sm:text-lg lg:mx-0">
              The page you are looking for may have been moved or deleted,
              or the web address is incorrect. Go back to the consent portal
              to continue.
            </p>

            {/* Navigation Buttons */}
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

              <Link href="/">
                <Button
                  variant="primary"
                  size="md"
                  leftIcon={<Home size={18} />}
                  className="!rounded-xl !bg-[#ffc107]  !shadow-lg "
                >
                  Back to Home
                </Button>
              </Link>

              <Button
                variant="outline"
                size="md"
                leftIcon={<ArrowLeft size={18} />}
                onClick={() => router.back()}
                className="!rounded-xl !border-white/30 !text-white hover:!bg-white/10"
              >
                Go Back
              </Button>

            </div>

            {/* Trust Section */}
            <div className="mt-10 hidden items-center justify-center gap-6 text-xs font-semibold text-white/90 sm:flex lg:justify-start">

              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#ffc107]" />
                Secure & Trusted
              </span>

              <span className="h-4 w-px bg-white/30" />

              <span className="inline-flex items-center gap-2">
                <Zap size={16} className="text-[#ffc107]" />
                Quick & Easy Access
              </span>

            </div>
          </section>

          {/* Right Section */}
          <section className="mx-auto w-full max-w-md">

            <div className="rounded-4xl bg-white p-8 text-center shadow-2xl shadow-black/30 sm:p-8">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#dbe9ff]">
                <UserRound size={34} className="text-[#0b2a5b]" />
              </div>

              <p className="mt-6 text-7xl font-black leading-none text-[#0b2a5b] sm:text-8xl">
                404
              </p>

              <h2 className="mt-3 text-2xl font-extrabold text-[#0b4fa8]">
                Lost your way?
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Choose where you want to go next.
              </p>

              {/* Quick Navigation */}
              <div className="mt-7 space-y-3">

                <Link href="/" className="block">
                  <Button
                    variant="primary"
                    fullWidth
                    size="md"
                    leftIcon={<LogIn size={18} />}
                    rightIcon={<ArrowRight size={16} />}
                  >
                    Consumer Login
                  </Button>
                </Link>

                <Link href="/admin/login" className="block">
                  <Button
                    variant="outline"
                    fullWidth
                    size="md"
                    leftIcon={<ShieldCheck size={18} />}
                  >
                    Admin Login
                  </Button>
                </Link>

                <a href="tel:1912" className="block">
                  <Button
                    variant="secondary"
                    fullWidth
                    size="md"
                    leftIcon={<Headset size={18} />}
                  >
                    Call Helpline 1912
                  </Button>
                </a>

              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#07152e] px-4 py-4 text-center text-xs text-blue-100/60 sm:px-6">
        <p>
          © 2026 MPEZ Consent Management System ·
          Madhya Pradesh Poorv Kshetra Vidyut Vitaran Co. Ltd.
        </p>
      </footer>

    </div>
  );
}
