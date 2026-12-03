"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/useMounted";
import { RoleType } from "@/types";
import { ShieldAlert, Lock, ArrowRight, GraduationCap, Briefcase, ShieldCheck, LogIn } from "@/components/icons/Icons";

interface RoleGuardProps {
  allowedRoles: RoleType[];
  portalName?: string;
  children: React.ReactNode;
}

export default function RoleGuard({
  allowedRoles,
  portalName = "Restricted Workspace",
  children,
}: RoleGuardProps) {
  const { isAuthenticated, currentUser } = useStore();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FBFBFD]">
        <div className="w-7 h-7 rounded-full border-2 border-[#0071E3] border-t-transparent animate-spin" />
      </div>
    );
  }

  // Case 1: Unauthenticated
  if (!isAuthenticated || !currentUser) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 bg-[#FBFBFD]">
        <div className="max-w-lg w-full p-8 rounded-2xl bg-white border border-[#E5E5EA] text-center space-y-5 shadow-sm">
          <div className="w-12 h-12 mx-auto rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-center justify-center text-[#0071E3]">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-amber-800 font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200">
              Authentication Required
            </span>
            <h2 className="text-2xl font-semibold text-[#1D1D1F] tracking-tight pt-1">
              Sign in to access {portalName}
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6E73] max-w-md mx-auto leading-relaxed">
              Log in with your account credentials or choose a role profile on the sign-in page to enter this workspace.
            </p>
          </div>
          <div className="pt-2 flex justify-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-xs transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Go to Sign In</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Case 2: Role Mismatch
  if (!allowedRoles.includes(currentUser.role)) {
    const isStudentTryingEmployer =
      currentUser.role === "student" && allowedRoles.includes("employer");
    const isStudentTryingAdmin =
      currentUser.role === "student" && allowedRoles.includes("admin");
    const isEmployerTryingStudent =
      currentUser.role === "employer" && allowedRoles.includes("student");

    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 bg-[#FBFBFD]">
        <div className="max-w-2xl w-full p-8 rounded-2xl bg-white border border-[#E5E5EA] text-center space-y-6 shadow-sm">
          <div className="w-12 h-12 mx-auto rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-700">
            <ShieldAlert className="w-6 h-6" />
          </div>

          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-800 text-[11px] font-semibold">
              <span>Role-Based Access Restricted</span>
            </div>

            <h1 className="text-2xl font-semibold text-[#1D1D1F] tracking-tight">
              {portalName} is restricted
            </h1>

            <div className="max-w-lg mx-auto p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-left text-xs space-y-1.5 mt-4">
              <div className="flex items-center justify-between text-[#6E6E73] font-mono text-[11px] pb-1.5 border-b border-[#E5E5EA]">
                <span>Active Account Identity</span>
                <span className="capitalize font-semibold text-[#1D1D1F] px-2 py-0.5 rounded bg-white border border-[#D2D2D7]">
                  {currentUser.role}
                </span>
              </div>
              <p className="text-[#1D1D1F] font-semibold pt-1">
                {currentUser.name}{" "}
                <span className="text-[#6E6E73] font-mono font-normal">({currentUser.email})</span>
              </p>
              <p className="text-[#6E6E73] leading-relaxed text-[11px]">
                {isStudentTryingEmployer &&
                  "Your active Student Candidate account cannot view employer ATS candidate queues or dispatch recruitment sprints."}
                {isStudentTryingAdmin &&
                  "Your active Student Candidate account cannot access institutional governance or key administration."}
                {isEmployerTryingStudent &&
                  "Your active Employer Recruiter account cannot view private student assessment vaults."}
                {!isStudentTryingEmployer &&
                  !isStudentTryingAdmin &&
                  !isEmployerTryingStudent &&
                  "Your active role permissions do not grant access to this workspace."}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            {currentUser.role === "student" ? (
              <Link
                href="/student"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-xs transition-colors"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Return to Student Dashboard</span>
              </Link>
            ) : currentUser.role === "employer" ? (
              <Link
                href="/employer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-xs transition-colors"
              >
                <Briefcase className="w-4 h-4" />
                <span>Return to Employer ATS</span>
              </Link>
            ) : (
              <Link
                href="/admin"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-xs transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Return to Admin Console</span>
              </Link>
            )}

            <Link
              href="/login"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] border border-[#D2D2D7] text-[#1D1D1F] text-xs font-medium transition-colors"
            >
              <span>Switch Account</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#6E6E73]" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Case 3: Allowed
  return <>{children}</>;
}
