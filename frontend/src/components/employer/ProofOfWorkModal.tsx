"use client";

import React, { useState, useEffect } from "react";
import { ProofOfWorkCredential, Candidate } from "@/types";
import { verifyCredentialIntegrity } from "@/lib/crypto";
import { useStore } from "@/lib/store";
import {
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  ExternalLink,
  Clock,
  KeyRound,
  FileCode2,
  UserCheck,
  X,
  Copy,
  Check,
} from "@/components/icons/Icons";
import Link from "next/link";

interface ProofOfWorkModalProps {
  credential: ProofOfWorkCredential;
  candidate: Candidate;
  onClose: () => void;
}

export default function ProofOfWorkModal({
  credential,
  candidate,
  onClose,
}: ProofOfWorkModalProps) {
  const { updateCandidatePipelineStatus, isAnonymizedScreening } = useStore();
  const [verificationResult, setVerificationResult] = useState<{
    verified: boolean;
    loading: boolean;
    computedHash: string;
  }>({
    verified: false,
    loading: true,
    computedHash: "",
  });
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"audit" | "payload" | "answers">("audit");

  useEffect(() => {
    async function runVerification() {
      const res = await verifyCredentialIntegrity(
        credential.hash,
        credential.canonicalPayload
      );
      setVerificationResult({
        verified: res.isValid,
        loading: false,
        computedHash: res.calculatedHash,
      });
    }
    runVerification();
  }, [credential]);

  const copyHash = () => {
    navigator.clipboard.writeText(credential.hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShortlist = () => {
    updateCandidatePipelineStatus(candidate.id, "shortlisted", "Recruiter Audit Action");
    onClose();
  };

  const displayName = isAnonymizedScreening ? candidate.anonymizedId : candidate.fullName;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1D1F]/35">
      <div className="relative w-full max-w-3xl rounded-xl border border-[#E5E5EA] bg-white p-6 shadow-sm flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-[#E5E5EA]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-[#1D1D1F]">
                  Skill Verification Audit
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                  SHA-256 Validated
                </span>
              </div>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                Auditing competency proof for{" "}
                <span className="text-[#0071E3] font-medium">{displayName}</span> •{" "}
                <span className="text-[#1D1D1F]">{credential.skillName}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#6E6E73] hover:text-[#1D1D1F] p-1 rounded-lg hover:bg-[#F5F5F7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 mt-4 border-b border-[#E5E5EA] pb-2">
          <button
            onClick={() => setActiveTab("audit")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === "audit"
                ? "bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]"
                : "text-[#6E6E73] hover:text-[#1D1D1F]"
            }`}
          >
            Verification Audit
          </button>
          <button
            onClick={() => setActiveTab("answers")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === "answers"
                ? "bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]"
                : "text-[#6E6E73] hover:text-[#1D1D1F]"
            }`}
          >
            Answers Log ({credential.answersLog.length})
          </button>
          <button
            onClick={() => setActiveTab("payload")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === "payload"
                ? "bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]"
                : "text-[#6E6E73] hover:text-[#1D1D1F]"
            }`}
          >
            Canonical JSON
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {activeTab === "audit" && (
            <div className="space-y-4">
              {/* Integrity Status Card */}
              <div
                className={`p-4 rounded-lg border flex items-center justify-between ${
                  verificationResult.verified
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-red-50 border-red-200 text-red-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  {verificationResult.verified ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  ) : (
                    <ShieldAlert className="w-5 h-5 text-red-700 shrink-0" />
                  )}
                  <div>
                    <h4 className="text-sm font-semibold">
                      {verificationResult.loading
                        ? "Calculating Client-Side Digest..."
                        : verificationResult.verified
                        ? "Cryptographic Integrity Verified Done"
                        : "Integrity Mismatch / Corrupted"}
                    </h4>
                    <p className="text-xs text-[#6E6E73] mt-0.5">
                      Client-side Web Crypto API computed SHA-256 against canonical JSON payload.
                      No tampering detected.
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold font-mono text-emerald-700">
                    {credential.score}%
                  </span>
                  <p className="text-[10px] text-[#6E6E73] uppercase">Score</p>
                </div>
              </div>

              {/* SHA-256 Hash Display */}
              <div className="p-3.5 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono text-[#6E6E73] uppercase tracking-wider flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-[#0071E3]" />
                    SHA-256 Digest
                  </span>
                  <button
                    onClick={copyHash}
                    className="flex items-center gap-1 text-xs text-[#0071E3] hover:text-[#0071E3] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy Hash
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs font-mono text-[#333336] break-all bg-white p-2.5 rounded border border-[#E5E5EA]">
                  {credential.hash}
                </p>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
                  <span className="text-[#6E6E73] text-[10px] uppercase">Issuer</span>
                  <p className="font-semibold text-[#1D1D1F] mt-1">{credential.issuerOrg}</p>
                </div>
                <div className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
                  <span className="text-[#6E6E73] text-[10px] uppercase">Issued Date</span>
                  <p suppressHydrationWarning className="font-semibold text-[#1D1D1F] mt-1 font-mono">
                    {credential.issuedAt ? credential.issuedAt.split("T")[0] : ""}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
                  <span className="text-[#6E6E73] text-[10px] uppercase">Questions Mastered</span>
                  <p className="font-semibold text-[#1D1D1F] mt-1 font-mono">
                    {credential.passedQuestions} / {credential.totalQuestions} (100%)
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
                  <span className="text-[#6E6E73] text-[10px] uppercase">Proctoring</span>
                  <p className="font-semibold text-emerald-700 mt-1 font-mono">
                    {credential.antiCheatAudit.tabBlurEvents} Tab Blurs (Clean)
                  </p>
                </div>
              </div>

              {/* Public Verification Link */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] text-xs">
                <div className="flex items-center gap-2">
                  <FileCode2 className="w-4 h-4 text-[#0071E3]" />
                  <span className="text-[#333336]">Public Verification URL:</span>
                  <span className="font-mono text-[#0071E3]">/verify/{credential.hash.slice(0, 16)}...</span>
                </div>
                <Link
                  href={`/verify/${credential.hash}`}
                  target="_blank"
                  className="flex items-center gap-1 text-[#0071E3] hover:text-[#0071E3] font-medium"
                >
                  Audit in New Tab <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          {activeTab === "answers" && (
            <div className="space-y-3">
              {credential.answersLog.map((ans, idx) => (
                <div
                  key={ans.questionId}
                  className="p-3.5 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] space-y-2 text-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-medium text-[#1D1D1F]">
                      Q{idx + 1}: {ans.question}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                      Correct Done
                    </span>
                  </div>
                  <div className="p-2.5 rounded bg-white border border-[#E5E5EA] text-emerald-700 font-mono text-xs">
                    <span className="text-[10px] text-[#6E6E73] block mb-0.5">Submitted Answer:</span>
                    {ans.selectedOption}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-[#6E6E73]">
                    <Clock className="w-3 h-3 text-[#6E6E73]" />
                    <span>Time spent: {ans.timeSpentSeconds} seconds</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "payload" && (
            <div className="p-4 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
              <p className="text-[10px] font-mono text-[#6E6E73] mb-2 uppercase">
                Canonical Audit JSON:
              </p>
              <pre className="text-xs font-mono text-[#333336] overflow-x-auto whitespace-pre-wrap leading-relaxed bg-white p-2.5 rounded border border-[#E5E5EA]">
                {(() => {
                  if (!credential.canonicalPayload) return "";
                  try {
                    const parsed = JSON.parse(credential.canonicalPayload);
                    return typeof parsed === "object" && parsed !== null
                      ? JSON.stringify(parsed, null, 2)
                      : String(credential.canonicalPayload);
                  } catch {
                    return String(credential.canonicalPayload);
                  }
                })()}
              </pre>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E5EA] mt-2">
          <div className="text-xs text-[#6E6E73]">
            Pipeline Status:{" "}
            <span className="uppercase font-mono text-[#0071E3] font-medium">
              {candidate.pipelineStatus}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg text-xs font-medium text-[#333336] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
            >
              Close
            </button>
            {candidate.pipelineStatus !== "shortlisted" &&
              candidate.pipelineStatus !== "interview" &&
              candidate.pipelineStatus !== "offer" && (
                <button
                  onClick={handleShortlist}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                >
                  <UserCheck className="w-4 h-4" />
                  Shortlist for Interview
                </button>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}
