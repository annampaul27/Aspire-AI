"use client";

import React from "react";
import { useStore } from "@/lib/store";
import { Building2, CheckCircle, Ban } from "@/components/icons/Icons";

export default function OrgManager() {
  const { organizations, setOrganizations, addToast } = useStore();

  const handleToggleStatus = (orgId: string) => {
    setOrganizations((prev) =>
      prev.map((org) => {
        if (org.id !== orgId) return org;
        const newStatus = org.status === "active" ? "suspended" : "active";
        addToast({
          type: newStatus === "active" ? "success" : "warning",
          title: "Organization Status Updated",
          message: `${org.name} has been ${newStatus}. Access and seats updated accordingly.`,
        });
        return { ...org, status: newStatus };
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-xl bg-white border border-[#E5E5EA]">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0071E3]">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold text-[#1D1D1F]">
                Organization & Tenant Management
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5F5F7] text-[#333336] border border-[#E5E5EA] font-medium">
                Admin Console
              </span>
            </div>
            <p className="text-xs text-[#6E6E73] mt-0.5">
              Manage enterprise tenants, seat quotas, and subscription lifecycle.
            </p>
          </div>
        </div>
      </div>

      {/* Orgs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {organizations.map((org) => {
          const isActive = org.status === "active";

          return (
            <div
              key={org.id}
              className={`p-5 rounded-xl border transition-colors flex flex-col justify-between ${
                isActive
                  ? "bg-white border-[#E5E5EA]"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xl p-2 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
                      {org.logo}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-[#1D1D1F]">{org.name}</h4>
                      <p className="text-xs text-[#6E6E73] capitalize">
                        {org.type} • {org.plan} Plan
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-medium border ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                  >
                    {org.status}
                  </span>
                </div>

                {/* Seat Quotas & Metrics */}
                <div className="mt-4 pt-3 border-t border-[#E5E5EA] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#6E6E73]">Recruiter Seats:</span>
                    <span className="font-mono text-[#1D1D1F] font-medium">
                      {org.seatsUsed} / {org.seatsTotal} ({Math.round((org.seatsUsed / org.seatsTotal) * 100)}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#F5F5F7] overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${(org.seatsUsed / org.seatsTotal) * 100}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
                      <span className="text-[#6E6E73] text-[11px] block">Screened</span>
                      <span className="text-[#1D1D1F] font-medium">{org.metrics.candidatesScreened}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
                      <span className="text-[#6E6E73] text-[11px] block">Skill Sprints</span>
                      <span className="text-emerald-700 font-medium">{org.metrics.gapSprintsCompleted}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-5 pt-3 border-t border-[#E5E5EA] flex items-center justify-between">
                <span className="text-xs text-[#6E6E73]">
                  Added {org.createdDate}
                </span>
                <button
                  onClick={() => handleToggleStatus(org.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-red-50 hover:bg-red-100 text-red-700 border border-red-200"
                      : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200"
                  }`}
                >
                  {isActive ? (
                    <>
                      <Ban className="w-3.5 h-3.5" /> Suspend
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" /> Activate
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
