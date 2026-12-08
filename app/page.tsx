"use client";

import Login from "@/components/common/Forms/Login";
import Hera from "@/components/common/UI/Hera";

import HeroContent from "@/components/Home/HeroContent";
import Illustration from "@/components/Home/Illustration";

export default function Home() {
  return (
    <div className="flex flex-col text-[#10285e] lg:h-[calc(100dvh-116px)] lg:overflow-hidden">
      {/* Header / Hero Background */}
      <Hera />

      <main className="flex min-h-0 flex-1 items-center py-6 animate-slideUp lg:py-2">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-[1fr_380px] xl:grid-cols-[1.2fr_0.9fr_380px] xl:gap-8">
          {/* Left Content */}
          <HeroContent />

          {/* Illustration */}
          <section className="mx-auto mt-30 hidden w-full min-w-0 max-w-115 xl:block">
            <Illustration />
          </section>

          {/* Login Form */}
          <section className="flex w-full min-w-0 justify-center">
            <div className="w-full sm:mt-8">
              <Login />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
