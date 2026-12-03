"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store";
import {
  GraduationCap,
  Download,
  Rocket,
  Zap,
  Clock,
  TrendingUp,
  CheckCircle2,
  X,
} from "@/components/icons/Icons";

export default function UniversityCohortAnalytics() {
  const { currentOrg, addToast } = useStore();
  const [exported, setExported] = useState(false);
  const [isSprintModalOpen, setIsSprintModalOpen] = useState(false);
  const [isBatchSprintActive, setIsBatchSprintActive] = useState(false);

  const cohortDeficits = [
    {
      skill: "PostgreSQL Indexing & Query Tuning",
      studentsAssessed: 480,
      deficitCount: 268,
      deficitPercentage: 55.8,
      status: "Severe Deficit",
      recommendedAction: "Mandatory 48-Hour Sprint",
    },
    {
      skill: "FastAPI Async Workers & Redis Queues",
      studentsAssessed: 480,
      deficitCount: 182,
      deficitPercentage: 37.9,
      status: "Moderate Deficit",
      recommendedAction: "Bridgeable via 10-minute micro-learning modules",
    },
    {
      skill: "Docker Multi-stage Builds & Security",
      studentsAssessed: 480,
      deficitCount: 144,
      deficitPercentage: 30.0,
      status: "Normal Dispersion",
      recommendedAction: "Elective workshop",
    },
  ];

  const handleExportNAAC = () => {
    setExported(true);
    addToast({
      type: "success",
      title: "NAAC/NIRF Accreditation Dossier Exported",
      message:
        "Generated NAAC Criterion 5.1.4 / NIRF Placement Readiness Compliance CSV and verifiable cryptographic hash summary.",
    });
    setTimeout(() => setExported(false), 4000);
  };

  const handleConfirmSprint = () => {
    setIsSprintModalOpen(false);
    setIsBatchSprintActive(true);
    addToast({
      type: "success",
      title: "Placement Sprint Dispatched (NAAC Criterion 5)",
      message:
        "Dispatched PostgreSQL & FastAPI gap sprints to 64 bridgeable students. Auto-grading enabled.",
    });
  };

  return (
    <div className="space-y-6">
      {/* University Cohort Header */}
      <div className="p-6 rounded-xl bg-white border border-[#E5E5EA]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0071E3]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-[#1D1D1F]">
                  University Cohort Readiness & NAAC/NIRF Analytics
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5F5F7] text-[#333336] border border-[#E5E5EA] font-medium">
                  TPO Portal
                </span>
              </div>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                Aggregated cohort skill deficit metrics for {currentOrg?.name || "Anna University / Partner Colleges"} • Class of 2026 (480 Candidates)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Header Action Button: TPO 1-Click Batch Placement Sprint */}
            <button
              onClick={() => setIsSprintModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-3.5 py-2 rounded-lg flex items-center gap-2 text-xs transition-colors"
            >
              <Rocket className="w-4 h-4" />
              <span>Launch 48-Hour Campus Placement Sprint</span>
            </button>

            <button
              onClick={handleExportNAAC}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#F5F5F7] hover:bg-[#F5F5F7] border border-[#E5E5EA] text-[#1D1D1F] transition-colors shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{exported ? "Dossier Exported Done" : "Export NAAC/NIRF Dossier"}</span>
            </button>
          </div>
        </div>

        {/* Accreditation Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-5 border-t border-[#E5E5EA]">
          <div>
            <span className="text-xs text-[#6E6E73] uppercase font-medium">Batch Fit</span>
            <p className="text-lg font-bold font-mono text-emerald-700 mt-0.5">76.4% Avg</p>
            <span className="text-[11px] text-[#6E6E73]">+14% post gap-sprints</span>
          </div>
          <div>
            <span className="text-xs text-[#6E6E73] uppercase font-medium">Bridgeable Rate</span>
            <p className="text-lg font-bold font-mono text-amber-700 mt-0.5">42.8% of Batch</p>
            <span className="text-[11px] text-[#6E6E73]">185 students ready to bridge</span>
          </div>
          <div>
            <span className="text-xs text-[#6E6E73] uppercase font-medium">Verified Credentials</span>
            <p className="text-lg font-bold font-mono text-[#0071E3] mt-0.5">432 Minted</p>
            <span className="text-[11px] text-[#6E6E73]">SHA-256 verified proof of work</span>
          </div>
          <div>
            <span className="text-xs text-[#6E6E73] uppercase font-medium">NIRF Employability</span>
            <p className="text-lg font-bold font-mono text-[#0071E3] mt-0.5">Rank Band 94</p>
            <span className="text-[11px] text-[#6E6E73]">Tier-1 Alignment</span>
          </div>
        </div>
      </div>

      {/* Active Batch Sprint Banner */}
      {isBatchSprintActive && (
        <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-900/60 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-emerald-700">
                  Active Batch Sprint: PostgreSQL Optimization  -  47h 59m remaining (64 students enrolled, 18 already completed)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-900/80 text-emerald-700 border border-emerald-200 flex items-center gap-1 font-mono">
                  <Clock className="w-3 h-3" /> Live
                </span>
              </div>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                Curriculum remediation in progress • Direct alignment with Swiggy, Zoho &amp; Snowflake active openings
              </p>
            </div>
          </div>
          <div className="w-full md:w-56 shrink-0 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#6E6E73]">
              <span>Cohort Progress</span>
              <span className="text-emerald-700 font-medium">18 / 64 (28%)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#F5F5F7] overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: "28.1%" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Cohort Skill Deficit Table */}
      <div className="rounded-xl bg-white border border-[#E5E5EA] p-6 space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-[#1D1D1F]">
            Cohort-Wide Skill Gap Heatmap
          </h4>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Identifies exact curriculum gaps based on real employer job requisition benchmarks.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E5EA] text-[#6E6E73] uppercase text-[10px] tracking-wider">
                <th className="pb-3 font-medium">Skill</th>
                <th className="pb-3 font-medium">Assessed</th>
                <th className="pb-3 font-medium">Deficit Rate</th>
                <th className="pb-3 font-medium">Diagnosis</th>
                <th className="pb-3 font-medium">Recommended Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5EA] font-sans">
              {cohortDeficits.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F5F5F7] transition-colors">
                  <td className="py-3.5 font-medium text-[#1D1D1F]">
                    {row.skill}
                  </td>
                  <td className="py-3.5 text-[#6E6E73] font-mono">
                    {row.studentsAssessed} Students
                  </td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 rounded-full bg-[#F5F5F7] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            row.deficitPercentage > 50
                              ? "bg-rose-500"
                              : row.deficitPercentage > 35
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                          }`}
                          style={{ width: `${row.deficitPercentage}%` }}
                        />
                      </div>
                      <span className="font-mono text-[#333336]">
                        {row.deficitPercentage}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-medium border ${
                        row.deficitPercentage > 50
                          ? "bg-red-50 text-red-700 border-red-200"
                          : row.deficitPercentage > 35
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-[#6E6E73] text-xs">
                    {row.recommendedAction}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Confirmation Modal */}
      {isSprintModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#1D1D1F]/35 flex items-center justify-center p-4">
          <div className="relative w-full max-w-xl rounded-xl border border-[#E5E5EA] bg-white p-6 md:p-8 space-y-6 shadow-sm">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#1D1D1F]">
                    Launch 48-Hour Batch Placement Sprint (NAAC Criterion 5)
                  </h3>
                  <p className="text-xs text-[#6E6E73] mt-0.5">
                    Institutional Targeted Upskilling for {currentOrg?.name || "Anna University / Partner Colleges"} • Class of 2026
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsSprintModalOpen(false)}
                className="p-1 rounded text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cohort Target Stats */}
            <div className="grid grid-cols-1 gap-2 p-4 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-gray-850">
                <span className="text-[#6E6E73]">Target Audience</span>
                <span className="text-emerald-700 font-medium">
                  64 &apos;Bridgeable&apos; Students (Missing 1-2 skills)
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-gray-850">
                <span className="text-[#6E6E73]">Target Sprint Modules</span>
                <span className="text-[#0071E3] font-medium">
                  PostgreSQL Indexing &amp; FastAPI Async Workers
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-[#6E6E73]">Employer Partner Benchmarks</span>
                <span className="text-[#1D1D1F] font-medium text-right">
                  Direct alignment with Swiggy, Zoho &amp; Snowflake active openings
                </span>
              </div>
            </div>

            {/* Impact Projection Card */}
            <div className="p-4 rounded-lg border border-emerald-200 bg-emerald-50 space-y-2">
              <div className="flex items-center gap-1.5 text-emerald-700 font-medium text-xs">
                <TrendingUp className="w-4 h-4" />
                <span>Accreditation &amp; Placement Impact Projection</span>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Projected Placement Readiness: <strong>+28% eligibility</strong></span>
                </div>
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span><strong>21 additional students</strong> unlock immediate technical interview shortlists</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setIsSprintModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-medium bg-[#F5F5F7] hover:bg-gray-750 text-[#333336] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmSprint}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Confirm &amp; Dispatch Sprints to 64 Students</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
