"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  X,
  RefreshCw,
} from "@/components/icons/Icons";
import GithubIcon from "@/components/icons/GithubIcon";
import {
  runDeepGitHubAudit,
  GitHubAuditResult,
} from "@/lib/backendApi";
import GitHubAuditView from "@/components/github/GitHubAuditView";

interface GitHubAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultUsername?: string;
  candidateName?: string;
}

export const GitHubAnalysisModal: React.FC<GitHubAnalysisModalProps> = ({
  isOpen,
  onClose,
  defaultUsername = "aaravsharma-dev",
  candidateName = "Aarav Sharma",
}) => {
  const [username, setUsername] = useState(defaultUsername);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"audit" | "discrepancies" | "repos" | "proof">("audit");
  const [auditResult, setAuditResult] = useState<GitHubAuditResult | null>(null);
  const [mintedProof, setMintedProof] = useState<string | null>(null);
  const [scanningStep, setScanningStep] = useState<string>("");

  const handleRunAudit = useCallback(async (targetUser: string) => {
    setLoading(true);
    setMintedProof(null);
    setScanningStep("Connecting to FastAPI CareerCompass router...");

    try {
      setTimeout(() => setScanningStep("Scanning public repository AST syntax trees..."), 300);
      setTimeout(() => setScanningStep("Computing cyclomatic complexity & test file density..."), 700);
      setTimeout(() => setScanningStep("Cross-referencing resume claims against committed code..."), 1100);

      const result = await runDeepGitHubAudit(targetUser);
      setTimeout(() => {
        setAuditResult(result);
        setLoading(false);
        setScanningStep("");
      }, 1400);
    } catch (e) {
      console.error(e);
      setLoading(false);
      setScanningStep("");
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      queueMicrotask(() => {
        handleRunAudit(defaultUsername);
      });
    }
  }, [isOpen, defaultUsername, handleRunAudit]);

  const handleMintBadge = () => {
    const hash = "0x" + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    setMintedProof(hash);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1D1D1F]/35 animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#F5F5F7] border border-[#E5E5EA] rounded-2xl shadow-sm overflow-hidden text-[#1D1D1F]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E5EA] bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] border border-[#D2D2D7] flex items-center justify-center text-[#0071E3]">
              <GithubIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-[#1D1D1F]">
                  GitHub AST Codebase & Commit Verifier
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[#0071E3] border border-[#D2D2D7]">
                  FastAPI Engine (/api/v1/career-compass)
                </span>
              </div>
              <p className="text-xs text-[#6E6E73]">
                Deep AST complexity scanner & resume claim anti-fraud verifier
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Bar */}
        <div className="px-6 py-3.5 bg-white border-b border-[#E5E5EA] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[280px]">
            <span className="text-xs font-mono text-[#6E6E73]">github.com/</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. aaravsharma-dev"
              className="flex-1 bg-[#F5F5F7] border border-[#E5E5EA] rounded-lg px-3 py-1.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] font-mono"
            />
            <button
              onClick={() => handleRunAudit(username)}
              disabled={loading}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium bg-[#0071E3] hover:bg-[#0077ED] text-white transition-all shadow disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>{loading ? "Auditing AST..." : "Audit GitHub Repos"}</span>
            </button>
          </div>

          {/* Preset Profiles */}
          <div className="flex items-center gap-1.5 text-xs text-[#6E6E73]">
            <span className="text-[11px] text-[#6E6E73]">Quick Test:</span>
            {[
              { label: "Aarav (Docker Discrepancy)", user: "aaravsharma-dev" },
              { label: "Pooja (Rust 94%)", user: "poojasundaram" },
              { label: "Aditya (FullStack)", user: "adityaverma-eng" },
            ].map((p) => (
              <button
                key={p.user}
                onClick={() => {
                  setUsername(p.user);
                  handleRunAudit(p.user);
                }}
                className={`text-[11px] px-2 py-1 rounded border transition-colors ${
                  username.toLowerCase().includes(p.user.slice(0, 5))
                    ? "bg-[#F5F5F7] border-[#D2D2D7] text-[#0071E3]"
                    : "bg-white border-[#E5E5EA] text-[#6E6E73] hover:text-[#1D1D1F]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Modal Body with Shared GitHubAuditView */}
        <div className="flex-1 overflow-y-auto p-6">
          <GitHubAuditView
            username={username}
            auditResult={auditResult}
            loading={loading}
            scanningStep={scanningStep}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            mintedProof={mintedProof}
            onMintProof={handleMintBadge}
            candidateName={candidateName}
            variant="modal"
          />
        </div>
      </div>
    </div>
  );
};

export default GitHubAnalysisModal;
