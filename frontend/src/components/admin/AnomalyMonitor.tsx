"use client";

import React from "react";
import { useStore } from "@/lib/store";
import { AlertTriangle, ShieldAlert, CheckCircle2 } from "@/components/icons/Icons";

export default function AnomalyMonitor() {
  const { anomalies, resolveAnomaly } = useStore();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-xl bg-white border border-[#E5E5EA]">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-red-700">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold text-[#1D1D1F]">
                Assessment Integrity & Anomaly Detection
              </h3>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 font-medium">
                Live Audit
              </span>
            </div>
            <p className="text-xs text-[#6E6E73] mt-0.5">
              Automated anomaly detection for tab-blur events, rapid submission patterns, and proctoring alerts.
            </p>
          </div>
        </div>
      </div>

      {/* Anomalies List */}
      <div className="space-y-3">
        {anomalies.map((anom) => (
          <div
            key={anom.id}
            className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              anom.resolved
                ? "bg-[#F5F5F7] border-[#E5E5EA] opacity-60"
                : anom.severity === "high"
                ? "bg-red-50 border-red-200"
                : "bg-amber-50 border-amber-200"
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  anom.severity === "high" ? "text-red-700" : "text-amber-700"
                }`}
              />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-semibold text-[#1D1D1F]">{anom.type}</h4>
                  <span
                    className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded font-medium border ${
                      anom.severity === "high"
                        ? "bg-red-50 text-red-700 border-red-200"
                        : "bg-amber-50 text-amber-700 border-amber-200"
                    }`}
                  >
                    {anom.severity}
                  </span>
                  {anom.resolved && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F5F5F7] text-[#6E6E73]">
                      Resolved
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#333336] mt-1">{anom.description}</p>
                <div className="flex items-center gap-3 mt-1.5 text-[11px] text-[#6E6E73]">
                  <span>Logged: {anom.timestamp}</span>
                  {anom.candidateName && <span>Candidate: {anom.candidateName}</span>}
                  {anom.orgName && <span>Org: {anom.orgName}</span>}
                </div>
              </div>
            </div>

            {!anom.resolved && (
              <button
                onClick={() => resolveAnomaly(anom.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F5F5F7] border border-[#E5E5EA] text-xs font-medium text-[#333336] hover:text-[#1D1D1F] transition-colors shrink-0"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>Mark Resolved</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
