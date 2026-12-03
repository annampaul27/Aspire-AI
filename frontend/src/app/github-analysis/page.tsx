"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  RefreshCw,
  ArrowLeft,
} from "@/components/icons/Icons";
import GithubIcon from "@/components/icons/GithubIcon";
import { runDeepGitHubAudit, GitHubAuditResult } from "@/lib/backendApi";
import GitHubAuditView from "@/components/github/GitHubAuditView";

export default function GitHubAnalysisPage() {
  const [username, setUsername] = useState("aaravsharma-dev");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"audit" | "discrepancies" | "repos" | "proof">("audit");
  const [auditResult, setAuditResult] = useState<GitHubAuditResult | null>(null);
  const [mintedProof, setMintedProof] = useState<string | null>(null);
  const [scanningStep, setScanningStep] = useState<string>("");

  const handleRunAudit = useCallback(async (targetUser: string) => {
    setLoading(true);
    setMintedProof(null);
    setScanningStep("Querying FastAPI GitHub analysis endpoint...");

    try {
      const result = await runDeepGitHubAudit(targetUser);
      setAuditResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setScanningStep("");
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void handleRunAudit("aaravsharma-dev");
    }, 0);
    return () => clearTimeout(timer);
  }, [handleRunAudit]);

  const handleMintBadge = () => {
    const hash = "0x" + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    setMintedProof(hash);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Navigation & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/student"
              aria-label="Back to Student Workspace"
              className="p-2 rounded-lg bg-white border border-[#E5E5EA] hover:bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-semibold text-[#1D1D1F] flex items-center gap-2 tracking-tight">
                  <GithubIcon className="w-5 h-5 text-[#1D1D1F]" />
                  <span>GitHub Repository & Commit Verifier</span>
                </h1>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#6E6E73] border border-[#E5E5EA]">
                  FastAPI Engine
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#6E6E73] mt-1">
                Inspects public repositories, evaluates codebase metrics, and compares resume claims against committed files.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/student/github-security"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white border border-[#D2D2D7] hover:bg-[#F5F5F7] text-[#1D1D1F] transition-colors inline-flex items-center gap-1.5"
              title="Audit public repos for secret leaks and generate fixes"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Secret Shield</span>
            </Link>
            <Link
              href="/demo"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white border border-[#D2D2D7] hover:bg-[#F5F5F7] text-[#1D1D1F] transition-colors"
            >
              Demo Cockpit
            </Link>
            <Link
              href="/student"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#0071E3] hover:bg-[#0077ED] text-white transition-colors"
            >
              Student Dashboard
            </Link>
          </div>
        </div>

        {/* Search & Audit Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E5E5EA] shadow-sm space-y-3">
          <label htmlFor="github-username-input" className="sr-only">
            GitHub Username
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-[#6E6E73]">
                github.com/
              </span>
              <input
                id="github-username-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="aaravsharma-dev"
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl pl-24 pr-4 py-2.5 text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3] font-mono"
              />
            </div>
            <button
              type="button"
              onClick={() => handleRunAudit(username)}
              disabled={loading}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#0071E3] hover:bg-[#0077ED] text-white transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>{loading ? "Auditing Repos..." : "Audit GitHub Repos"}</span>
            </button>
          </div>

          {/* Preset Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="text-[#6E6E73]">Sample Profiles:</span>
            {[
              { label: "Aarav Sharma (Docker Gap)", user: "aaravsharma-dev" },
              { label: "Pooja Sundaram (Rust 94%)", user: "poojasundaram" },
              { label: "Aditya Verma (FullStack)", user: "adityaverma-eng" },
            ].map((p) => (
              <button
                key={p.user}
                type="button"
                onClick={() => {
                  setUsername(p.user);
                  handleRunAudit(p.user);
                }}
                className={`px-2.5 py-1 rounded-lg border text-xs transition-colors ${
                  username.toLowerCase().includes(p.user.slice(0, 5))
                    ? "bg-[#1D1D1F] border-[#1D1D1F] text-white font-medium"
                    : "bg-[#F5F5F7] border-[#E5E5EA] text-[#6E6E73] hover:text-[#1D1D1F]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Consolidated Reusable GitHub Audit View */}
        <GitHubAuditView
          username={username}
          auditResult={auditResult}
          loading={loading}
          scanningStep={scanningStep}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          mintedProof={mintedProof}
          onMintProof={handleMintBadge}
          candidateName={username}
          variant="page"
        />
      </div>
    </div>
  );
}
