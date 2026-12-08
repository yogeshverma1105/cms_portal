
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Cookies from "js-cookie";

import {
  Bell,
  ShieldCheck,
  LogOut,
  UserPlus,
} from "lucide-react";

import { usePathname, useRouter } from "next/navigation";

import MainModel from "@/components/common/UI/Model";
import Button from "../UI/Button";

import AdminLoginForm, {
  AdminLoginCredentials,
} from "../Forms/AdminLoginForm";
import { useAppAuth } from "@/context/AuthAppContext";

import { departmentLogin } from "@/components/services/adminLogin";

type AdminView = "login" | "register";

export default function Navbar() {
  const {setAdminAuthData,adminLogout} = useAppAuth();
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminView, setAdminView] = useState<AdminView>("login");
  const [isLoading, setIsLoading] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const showAdminLogin = pathname === "/";
  const showAdminLogout = pathname === "/admin";

  // Open modal
  const openAdminModal = () => {
    setAdminView("login");
    setIsAdminModalOpen(true);
  };

  // Close modal
  const closeAdminModal = () => {
    if (isLoading) return;

    setIsAdminModalOpen(false);
    setAdminView("login");
  };

  // Admin Login API
  const handleAdminLogin = async (
    credentials: AdminLoginCredentials
  ): Promise<void> => {
    setIsLoading(true);

    try {
      const response = await departmentLogin({
        username: credentials.username,
        password: credentials.password,
      });

      if (response.status !== "SUCCESS") {
        throw new Error(response.message || "Invalid login credentials");
      }

        setAdminAuthData(
      response.data.access,
      response.data.refresh
    );

    setIsAdminModalOpen(false);

      // Close modal and redirect
      setIsAdminModalOpen(false);
      router.push("/admin");

    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
        error?.message ||
        "Department login failed"
      );
    } finally {
      setIsLoading(false);
    }
  };


  const handleAdminLogout = async () => {
  await adminLogout();

  router.replace("/");
  router.refresh();
};

  return (
    <>
      <header className="relative z-30 border-b border-[#e5ebf5] bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 px-3 py-0.5 sm:px-6 sm:py-2 lg:px-10">

          {/* Logo */}
          <Link
            href="/consent_dashboard"
            className="flex min-w-0 items-center gap-1"
          >
            <div className="relative h-12 w-16.5 shrink-0 sm:h-13">
              <Image
                src="/vidhut_logo_3.0.png"
                alt="MPEZ Logo"
                fill
                priority
                sizes="66px"
                className="object-contain"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-y-0.5 sm:gap-2">
                <span className="text-base font-black tracking-tight text-[#102e70] sm:text-xl">
                  MPEZ
                </span>

                <span className="mx-1 rounded-lg bg-blue-600 px-3 py-0.5 text-xs font-bold text-white sm:mx-0 sm:text-sm">
                  CMS
                </span>

                <span className="hidden h-7 w-px bg-gray-300 sm:block" />

                <span className="text-xs font-extrabold text-[#102e70] sm:text-xl">
                  Consent Portal
                </span>
              </div>

              <p className="mt-1 hidden text-sm font-medium text-[#142b50] sm:block">
                Empowering Consumers. Ensuring Transparency.
              </p>
            </div>
          </Link>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">

            <button
              type="button"
              aria-label="Notifications"
              className="relative hidden rounded-full p-2 text-[#172b50] transition hover:bg-blue-50 sm:flex"
            >
              <Bell size={23} />
              <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500" />
            </button>

            {/* Admin Login */}
            {showAdminLogin && (
              <Button
                type="button"
                variant="primary"
                size="sm"
                leftIcon={<ShieldCheck size={17} />}
                onClick={openAdminModal}
                className="h-8 px-2 text-[11px] sm:h-10 sm:px-4 sm:text-sm"
              >
                Admin Login
              </Button>
            )}

            {/* Admin Logout */}
            {showAdminLogout && (
              <Button
                type="button"
                variant="danger"
                size="sm"
                leftIcon={<LogOut size={17} />}
                onClick={handleAdminLogout}
                className="h-8 px-2 text-[11px] sm:h-10 sm:px-4 sm:text-sm"
              >
                Logout
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <MainModel
          open={isAdminModalOpen}
          onClose={closeAdminModal}
          title={
            adminView === "login"
              ? "Admin Login"
              : "Admin Registration"
          }
          subtitle="Sign in to access the CMS administration portal."
          icon={<ShieldCheck size={22} />}
        >
          {adminView === "login" ? (
            <AdminLoginForm
              onSubmit={handleAdminLogin}
              onRegister={() => setAdminView("register")}
              isLoading={isLoading}
            />
          ) : (
            <div className="p-4 text-center">
              <p>Registration form needs to be connected here.</p>
              <button
                type="button"
                onClick={() => setAdminView("login")}
                className="mt-3 text-sm font-bold text-blue-700"
              >
                Back to Login
              </button>
            </div>
          )}
        </MainModel>
      )}
    </>
  );
}
