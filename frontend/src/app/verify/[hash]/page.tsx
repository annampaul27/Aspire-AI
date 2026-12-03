"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { verifyCredentialIntegrity } from "@/lib/crypto";
import { API_BASE_URL, fetchWithTimeout } from "@/lib/api/client";
import { ProofOfWorkCredential } from "@/types";
import {
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  KeyRound,
  Copy,
  Check,
  ChevronLeft,
  Share2,
  Printer,
  ExternalLink,
} from "@/components/icons/Icons";

export default function VerifyCredentialPage() {
  const params = useParams();
  const hashParam = Array.isArray(params.hash) ? params.hash[0] : (params.hash as string);
  const { credentials } = useStore();

  const [credential, setCredential] = useState<ProofOfWorkCredential | null>(null);
  const [isVerifying, setIsVerifying] = useState(Boolean(hashParam));
  const [isValid, setIsValid] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedBadge, setCopiedBadge] = useState(false);

  const sampleHash =
    credentials[0]?.hash ||
    "a4f89d3810c92bf2234e405e6081297e68cfb939e6a0d0a52479e0237d45f3ba";

  useEffect(() => {
    if (!hashParam) return;
    let isCancelled = false;

    (async () => {
      const found = credentials.find(
        (c) => c.hash.toLowerCase() === hashParam.toLowerCase()
      );

      if (found) {
        const res = await verifyCredentialIntegrity(found.hash, found.canonicalPayload);
        if (!isCancelled) {
          setCredential(found);
          setIsValid(res.isValid);
          setIsVerifying(false);
        }
        return;
      }

      try {
        const apiRes = await fetchWithTimeout(
          `${API_BASE_URL}/sprints/verify/${encodeURIComponent(hashParam)}`
        );
        if (apiRes.ok) {
          const data = await apiRes.json();
          const fetchedCred: ProofOfWorkCredential = {
            hash: data.hash,
            candidateId: data.candidate_id,
            candidateName: data.candidate_name,
            candidateEmail: "",
            skillId: data.skill_id,
            skillName: data.skill_name,
            score: data.score,
            passedQuestions: data.passed_questions,
            totalQuestions: data.total_questions,
            issuedAt: data.issued_at,
            issuerOrg: data.issuer_org || "Aspire AI Verification Engine",
            isSponsored: false,
            canonicalPayload: data.canonical_payload,
            answersLog: [],
            antiCheatAudit: { tabBlurEvents: 0, flagged: false },
          };
          const res = await verifyCredentialIntegrity(fetchedCred.hash, fetchedCred.canonicalPayload);
          if (!isCancelled) {
            setCredential(fetchedCred);
            setIsValid(Boolean(data.is_valid) && res.isValid);
            setIsVerifying(false);
          }
          return;
        }
      } catch {
        // Backend offline or hash absent
      }

      if (!isCancelled) {
        setCredential(null);
        setIsValid(false);
        setIsVerifying(false);
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, [hashParam, credentials]);

  const copyHash = () => {
    if (!hashParam) return;
    navigator.clipboard.writeText(hashParam);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const copyPublicUrl = () => {
    const url = typeof window !== "undefined" ? window.location.href : `/verify/${hashParam}`;
    navigator.clipboard.writeText(url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  const copyReadmeBadge = () => {
    const url = typeof window !== "undefined" ? window.location.href : `/verify/${hashParam}`;
    const badgeMarkdown = `[![Aspire AI Verified](https://img.shields.io/badge/Aspire_AI_SHA256-Verified_${credential?.score || 0}%25-10b981?style=for-the-badge)](${url})`;
    navigator.clipboard.writeText(badgeMarkdown);
    setCopiedBadge(true);
    setTimeout(() => setCopiedBadge(false), 2500);
  };

  const shareToLinkedIn = () => {
    const url = typeof window !== "undefined" ? encodeURIComponent(window.location.href) : "";
    if (!url) return;
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank", "width=600,height=600");
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F]">
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
        {/* Top Navigation & Share Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          {credential && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={copyPublicUrl}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs font-medium text-[#1D1D1F] transition-colors"
                title="Copy public verification URL"
              >
                {copiedUrl ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-700 font-semibold">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-[#0071E3]" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={copyReadmeBadge}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs font-medium text-[#1D1D1F] transition-colors"
                title="Copy Markdown badge for GitHub README"
              >
                {copiedBadge ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-700 font-semibold">Badge Copied</span>
                  </>
                ) : (
                  <span>Copy GitHub Badge</span>
                )}
              </button>

              <button
                type="button"
                onClick={shareToLinkedIn}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0071E3] hover:bg-[#0077ED] text-xs font-medium text-white transition-colors"
                title="Share credential on LinkedIn"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Share to LinkedIn</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                aria-label="Print credential"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Loading Skeleton State */}
        {isVerifying ? (
          <div className="rounded-2xl bg-white border border-[#E5E5EA] p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-6">
              <div className="space-y-2 w-2/3">
                <div className="h-4 w-32 bg-[#F5F5F7] rounded" />
                <div className="h-7 w-64 bg-[#F5F5F7] rounded" />
                <div className="h-3.5 w-48 bg-[#F5F5F7] rounded" />
              </div>
              <div className="h-12 w-20 bg-[#F5F5F7] rounded-lg" />
            </div>
            <div className="h-16 bg-[#F5F5F7] rounded-xl" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="h-24 bg-[#F5F5F7] rounded-xl" />
              <div className="h-24 bg-[#F5F5F7] rounded-xl" />
            </div>
          </div>
        ) : !credential ? (
          /* Credential Not Found Empty State */
          <div className="rounded-2xl bg-white border border-[#E5E5EA] p-8 sm:p-10 text-center space-y-5 shadow-sm">
            <div className="w-12 h-12 mx-auto rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-700">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-red-800 font-semibold px-2.5 py-0.5 rounded-full bg-red-50 border border-red-200">
                Verification Failed
              </span>
              <h1 className="text-2xl font-semibold text-[#1D1D1F] tracking-tight">
                Credential hash not found
              </h1>
              <p className="text-xs sm:text-sm text-[#6E6E73] max-w-md mx-auto leading-relaxed">
                No verified credential matches the SHA-256 digest in this browser ledger or the connected backend database. Check the hash or start the backend API to query persisted credentials.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] font-mono text-xs text-[#6E6E73] break-all max-w-xl mx-auto">
              {hashParam}
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/verify/${sampleHash}`}
                className="px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors"
              >
                Inspect Sample Credential
              </Link>
              <Link
                href="/"
                className="px-5 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] border border-[#D2D2D7] text-[#1D1D1F] text-xs font-medium transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : (
          /* Verified Certificate Card */
          <div className="rounded-2xl bg-white border border-[#E5E5EA] p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#E5E5EA]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] uppercase tracking-wider text-emerald-800 font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
                      Public Verified Credential
                    </span>
                    <span className="text-xs text-[#6E6E73] flex items-center gap-1 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" /> SHA-256 Checked
                    </span>
                  </div>
                  <h1 className="text-2xl font-semibold text-[#1D1D1F] mt-2 tracking-tight">
                    Skill Competency Verification
                  </h1>
                  <p className="text-xs text-[#6E6E73] mt-0.5">
                    Issued by <span className="text-[#1D1D1F] font-medium">{credential.issuerOrg}</span>
                  </p>
                </div>
              </div>

              <div className="sm:text-right sm:border-l sm:border-[#E5E5EA] sm:pl-6">
                <span className="text-4xl font-semibold font-mono text-emerald-700">
                  {credential.score}%
                </span>
                <span className="block text-[11px] text-[#6E6E73] uppercase tracking-wider mt-0.5 font-semibold">
                  Verified Score
                </span>
              </div>
            </div>

            {/* Verification Checksum Banner */}
            <div className="my-6">
              <div
                className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isValid
                    ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                    : "bg-red-50 border-red-200 text-red-950"
                }`}
              >
                <div className="flex items-center gap-3">
                  {isValid ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  ) : (
                    <ShieldAlert className="w-5 h-5 text-red-700 shrink-0" />
                  )}
                  <div>
                    <h2 className="text-sm font-semibold">
                      {isValid ? "Integrity Check: Cryptographically Valid" : "Integrity Check: Hash Mismatch"}
                    </h2>
                    <p className="text-xs text-[#6E6E73] mt-0.5">
                      {isValid
                        ? "The canonical JSON payload computes to the exact SHA-256 digest displayed below."
                        : "The canonical payload did not recompute to the supplied digest."}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs font-mono font-semibold px-2.5 py-1 rounded self-start sm:self-center border ${
                    isValid
                      ? "bg-white text-emerald-800 border-emerald-200"
                      : "bg-white text-red-800 border-red-200"
                  }`}
                >
                  {isValid ? "Authentic" : "Invalid"}
                </span>
              </div>
            </div>

            {/* Recipient & Competency Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
              <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-1">
                <span className="text-[10px] uppercase font-mono text-[#6E6E73] font-semibold">
                  Candidate
                </span>
                <p className="text-base font-semibold text-[#1D1D1F]">{credential.candidateName}</p>
                {credential.candidateEmail && (
                  <p className="text-xs text-[#6E6E73] font-mono">{credential.candidateEmail}</p>
                )}
              </div>

              <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-1">
                <span className="text-[10px] uppercase font-mono text-[#6E6E73] font-semibold">
                  Skill Assessed
                </span>
                <p className="text-base font-semibold text-[#1D1D1F]">{credential.skillName}</p>
                <p className="text-xs text-[#6E6E73]">
                  {credential.isSponsored
                    ? `Sponsored by ${credential.sponsorOrg}`
                    : `${credential.passedQuestions}/${credential.totalQuestions} questions passed`}
                </p>
              </div>
            </div>

            {/* SHA-256 Digest Box */}
            <div className="mt-4 p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-[#6E6E73] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <KeyRound className="w-3.5 h-3.5 text-[#0071E3]" />
                  Cryptographic Proof Digest (SHA-256)
                </span>
                <button
                  type="button"
                  onClick={copyHash}
                  className="flex items-center gap-1 text-xs text-[#0071E3] hover:underline font-medium"
                >
                  {copiedHash ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />{" "}
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> <span>Copy Hash</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs font-mono text-[#1D1D1F] break-all bg-white p-3 rounded-lg border border-[#E5E5EA]">
                {credential.hash}
              </p>
            </div>

            {/* Canonical JSON Payload */}
            <div className="mt-4 p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA]">
              <span className="text-xs font-mono text-[#6E6E73] uppercase tracking-wider block mb-2 font-semibold">
                Canonical Audit Payload
              </span>
              <pre className="text-xs font-mono text-[#1D1D1F] overflow-x-auto whitespace-pre-wrap leading-relaxed bg-white p-3 rounded-lg border border-[#E5E5EA]">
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

            {/* Footer */}
            <div className="mt-6 pt-4 border-t border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6E6E73]">
              <span>Proctored Assessment · {credential.antiCheatAudit?.tabBlurEvents || 0} Tab Blur Events</span>
              <span suppressHydrationWarning>
                Issued: {credential.issuedAt ? credential.issuedAt.split("T")[0] : ""}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
