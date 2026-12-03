"use client";

import React from "react";
import Link from "next/link";
import BackendEngineTabs from "@/components/hub/BackendEngineTabs";

export default function BackendHubPage() {
  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-[#E5E5EA] shadow-sm">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-semibold text-[#1D1D1F] tracking-tight">
                Backend AI Suite and 13-Course Academy
              </h1>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                API Suite Ready
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#6E6E73] max-w-3xl leading-relaxed">
              Direct frontend access to Aspire AI backend modules: 13 modular courses with timed mock tests, 90-day Career Compass roadmaps, GitHub codebase verification, AI Interview Coach, and 60-JD skill matching.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/demo"
              className="px-4 py-2 rounded-full text-xs font-medium bg-[#F5F5F7] hover:bg-[#E8E8ED] border border-[#D2D2D7] text-[#1D1D1F] transition-colors"
            >
              Interactive Demo
            </Link>
            <Link
              href="/student"
              className="px-4 py-2 rounded-full text-xs font-medium bg-[#0071E3] hover:bg-[#0077ED] text-white transition-colors"
            >
              Student Workspace
            </Link>
          </div>
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-xs">
          <div className="p-4 rounded-xl bg-white border border-[#E5E5EA] space-y-1">
            <span className="text-[#6E6E73] text-[11px] uppercase font-mono">Academy Catalog</span>
            <div className="text-lg font-semibold text-[#1D1D1F]">13 Modular Courses</div>
            <p className="text-[11px] text-[#6E6E73]">LLM, AWS, Python, SQL, DSA, and Web</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E5E5EA] space-y-1">
            <span className="text-[#6E6E73] text-[11px] uppercase font-mono">Job Benchmark Feed</span>
            <div className="text-lg font-semibold text-[#1D1D1F]">60 Role Specs</div>
            <p className="text-[11px] text-[#6E6E73]">Deterministic skill match scores</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E5E5EA] space-y-1">
            <span className="text-[#6E6E73] text-[11px] uppercase font-mono">Verification Engine</span>
            <div className="text-lg font-semibold text-[#1D1D1F]">AST & GitHub Audit</div>
            <p className="text-[11px] text-[#6E6E73]">Resume claims vs repository history</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E5E5EA] space-y-1">
            <span className="text-[#6E6E73] text-[11px] uppercase font-mono">Backend Stack</span>
            <div className="text-lg font-semibold text-[#0071E3]">FastAPI + SQLAlchemy</div>
            <p className="text-[11px] text-[#6E6E73]">With offline fallback support</p>
          </div>
        </div>

        {/* The 6-Tab Backend Engine Modules */}
        <BackendEngineTabs initialTab={1} />
      </div>
    </div>
  );
}
