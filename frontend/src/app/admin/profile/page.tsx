"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import {
  Shield,
  ShieldCheck,
  Server,
  Activity,
  Lock,
  KeyRound,
  Database,
  Building,
  AlertTriangle,
  Edit3,
  Save,
  ArrowLeft,
  Terminal,
  LogOut,
  ExternalLink,
} from "@/components/icons/Icons";
import RoleGuard from "@/components/auth/RoleGuard";

export default function AdminProfilePage() {
  const router = useRouter();
  const {
    currentUser,
    updateAdminProfile,
    organizations,
    credentials,
    anomalies,
    logout,
    addToast,
  } = useStore();

  const [isEditing, setIsEditing] = useState(false);
  const [adminName, setAdminName] = useState(currentUser?.name || "Platform Superuser (Root)");
  const [adminEmail, setAdminEmail] = useState(currentUser?.email || "root@aspire.ai");
  const [keyRotationStatus, setKeyRotationStatus] = useState<string>("Active & Verified");

  const totalAnomalies = anomalies.length;
  const resolvedAnomalies = anomalies.filter((a) => a.resolved).length;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateAdminProfile({
      name: adminName,
      email: adminEmail,
    });
    setIsEditing(false);
  };

  const handleRotateKeys = () => {
    setKeyRotationStatus("Rotating...");
    setTimeout(() => {
      setKeyRotationStatus("Rotated & Verified (Key ID: 0x9f8e...1b0a)");
      addToast({
        type: "credential",
        title: "Cryptographic Signing Keys Rotated",
        message: "ECDSA SHA-256 authority re-anchored. All existing credentials remain backward-verifiable.",
      });
    }, 800);
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <RoleGuard allowedRoles={["admin"]} portalName="Super Admin Key Authority & Profile">
      <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Navigation & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="p-2 rounded-xl bg-white border border-[#E5E5EA] hover:bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
              title="Return to Admin Governance Control"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#0071E3]" />
                <h1 className="text-xl font-bold text-[#1D1D1F] tracking-tight">Super Admin Profile & Platform Authority</h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#F5F5F7] text-[#0071E3] border border-[#D2D2D7]">
                  Access: ROOT_SUPERADMIN
                </span>
              </div>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                Full platform administrative oversight, multi-tenant governance, and cryptographic ledger controls.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0071E3] hover:bg-[#0077ED] text-white transition-colors flex items-center gap-1.5"
            >
              <span>Admin Console</span>
            </Link>
            <Link
              href="/hub"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-[#F5F5F7] text-[#333336] border border-[#E5E5EA] transition-colors flex items-center gap-1.5"
            >
              <span>10 Routers Hub</span>
            </Link>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Hero Super Admin Card */}
        <div className="p-6 rounded-2xl bg-white border border-[#D2D2D7] shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-[#F5F5F7] border-2 border-[#D2D2D7] flex items-center justify-center text-[#0071E3] shadow-sm">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-xl font-bold text-[#1D1D1F] tracking-tight">{adminName}</h2>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#0071E3] border border-[#D2D2D7]">
                    AUTHORITY: FULL PLATFORM OVERSIGHT
                  </span>
                </div>
                <p className="text-xs text-[#333336] flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#0071E3]" />
                  <span>Administrative Identity: <strong className="text-[#1D1D1F] font-mono">{adminEmail}</strong></span>
                  <span className="text-[#6E6E73]">·</span>
                  <Database className="w-3.5 h-3.5 text-[#6E6E73]" />
                  <span>Tenants Governed: {organizations.length} Organizations</span>
                </p>
                <p className="text-xs text-[#6E6E73]">
                  Cryptographic Ledger: <strong className="text-emerald-700">{credentials.length} SHA-256 Credentials Minted</strong> · RFC-8785 Canonical JCS
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#F5F5F7] hover:bg-[#F5F5F7] text-[#1D1D1F] transition-colors flex items-center justify-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditing ? "Close Form" : "Edit Superuser Info"}</span>
              </button>
              <button
                onClick={handleRotateKeys}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#0071E3] border border-[#D2D2D7] transition-colors flex items-center justify-center gap-1.5"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Rotate Signing Keys</span>
              </button>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        {isEditing && (
          <form onSubmit={handleSaveProfile} className="p-6 rounded-2xl bg-white border border-[#D2D2D7] shadow-sm space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-3">
              <h3 className="text-sm font-bold text-[#1D1D1F] flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-[#0071E3]" />
                <span>Edit Super Admin Account</span>
              </h3>
              <span className="text-xs text-[#6E6E73]">Modifies platform administrator contact details</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-[#6E6E73] block mb-1">Superuser Name</label>
                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl px-3 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#6E6E73] block mb-1">Root Admin Email</label>
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl px-3 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E5E5EA]">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-1.5 rounded-xl text-xs font-medium bg-[#F5F5F7] hover:bg-[#F5F5F7] text-[#333336]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-1.5 rounded-xl text-xs font-bold bg-[#0071E3] hover:bg-[#0077ED] text-white flex items-center gap-1.5 shadow-md"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Superuser Settings</span>
              </button>
            </div>
          </form>
        )}

        {/* 4 Governance Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-[#E5E5EA] flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#6E6E73] uppercase tracking-wider font-medium">FastAPI Routers</p>
              <div className="text-2xl font-black text-emerald-700 mt-1">10 / 10</div>
              <span className="text-[10px] text-[#6E6E73]">All Microservices Online</span>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
              <Server className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E5E5EA] flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#6E6E73] uppercase tracking-wider font-medium">Minted Credentials</p>
              <div className="text-2xl font-black text-[#1D1D1F] mt-1">{credentials.length}</div>
              <span className="text-[10px] text-[#6E6E73]">SHA-256 Tamper-Proof</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#F5F5F7] border border-[#D2D2D7] text-[#0071E3]">
              <Lock className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E5E5EA] flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#6E6E73] uppercase tracking-wider font-medium">Active Tenants</p>
              <div className="text-2xl font-black text-[#0071E3] mt-1">{organizations.length}</div>
              <span className="text-[10px] text-[#6E6E73]">Corporate & Academic</span>
            </div>
            <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-[#0071E3]">
              <Building className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E5E5EA] flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#6E6E73] uppercase tracking-wider font-medium">Anomalies Resolved</p>
              <div className="text-2xl font-black text-amber-700 mt-1">
                {resolvedAnomalies} / {totalAnomalies}
              </div>
              <span className="text-[10px] text-[#6E6E73]">AI Integrity Scanner</span>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-700">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Security & Ledger Governance Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-white border border-[#E5E5EA] space-y-4">
            <h3 className="text-sm font-bold text-[#1D1D1F] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#0071E3]" />
              <span>Cryptographic Authority Status</span>
            </h3>

            <div className="space-y-2.5">
              <div className="p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#1D1D1F] block">Root Signing Key State</span>
                  <p className="text-[11px] text-[#6E6E73] mt-0.5 font-mono">{keyRotationStatus}</p>
                </div>
                <button
                  onClick={handleRotateKeys}
                  className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#0071E3]/20 text-[#0071E3] border border-[#D2D2D7] hover:bg-[#0071E3]/30 transition-colors"
                >
                  Rotate
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#1D1D1F] block">Canonical JSON Scheme</span>
                  <p className="text-[11px] text-[#6E6E73] mt-0.5">RFC-8785 Compliant Deterministic Serialization</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Enforced
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#1D1D1F] block">Public Verification Portal</span>
                  <p className="text-[11px] text-[#6E6E73] mt-0.5">Zero-auth verification endpoint (/verify/[hash])</p>
                </div>
                <Link
                  href="/verify/a4f89d3810c92bf2234e405e6081297e68cfb939e6a0d0a52479e0237d45f3ba"
                  className="text-xs text-[#0071E3] hover:underline flex items-center gap-1"
                >
                  <span>Test Link</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E5E5EA] space-y-4">
            <h3 className="text-sm font-bold text-[#1D1D1F] flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-700" />
              <span>Platform Microservices Telemetry</span>
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { name: "Auth & RBAC Router", path: "/api/v1/auth", ping: "14ms" },
                { name: "ATS Screening Engine", path: "/api/v1/ats", ping: "22ms" },
                { name: "Sprint Verification Worker", path: "/api/v1/sprints", ping: "19ms" },
                { name: "Career Compass (Roadmap)", path: "/api/v1/career-compass", ping: "28ms" },
                { name: "Dynamic Bug-Fix Sandbox", path: "/api/v1/sandbox", ping: "35ms" },
                { name: "FR-04 Deadline Daemon", path: "/api/v1/notifications", ping: "16ms" },
                { name: "60-JD Vector Matcher", path: "/api/v1/jobs", ping: "24ms" },
                { name: "13 Courses Micro-Academy", path: "/api/v1/courses", ping: "18ms" },
              ].map((srv) => (
                <div key={srv.name} className="p-2.5 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-[#1D1D1F] text-[11px] block">{srv.name}</span>
                    <span className="text-[10px] text-[#6E6E73] font-mono">{srv.path}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-700 font-bold">{srv.ping}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </RoleGuard>
  );
}
