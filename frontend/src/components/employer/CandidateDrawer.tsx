"use client";

import React, { useState } from "react";
import { Candidate, ProofOfWorkCredential } from "@/types";
import { useStore } from "@/lib/store";
import {
  X,
  Code2,
  Globe,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Calendar,
  Send,
  Zap,
  Shield,
} from "@/components/icons/Icons";
import GithubIcon from "@/components/icons/GithubIcon";
import { GitHubAnalysisModal } from "@/components/student/GitHubAnalysisModal";

interface CandidateDrawerProps {
  candidate: Candidate;
  onClose: () => void;
  onAuditCredential: (cred: ProofOfWorkCredential) => void;
  onDispatchSprint: (candId: string, skillId: string, skillName: string) => void;
}

export default function CandidateDrawer({
  candidate,
  onClose,
  onAuditCredential,
  onDispatchSprint,
}: CandidateDrawerProps) {
  const { isAnonymizedScreening, completeGapSprint } = useStore();
  const [isGitHubAnalysisOpen, setIsGitHubAnalysisOpen] = useState(false);

  const displayName = isAnonymizedScreening ? candidate.anonymizedId : candidate.fullName;
  const displayCollege = isAnonymizedScreening
    ? candidate.anonymizedCollege
    : candidate.college;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1D1D1F]/35">
      <div className="w-full max-w-xl h-full bg-white border-l border-[#E5E5EA] p-6 flex flex-col shadow-sm overflow-y-auto">
        {/* Drawer Header */}
        <div className="flex items-start justify-between pb-4 border-b border-[#E5E5EA]">
          <div className="flex items-center gap-3">
            {isAnonymizedScreening ? (
              <div className="w-12 h-12 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] flex items-center justify-center text-[#6E6E73]">
                <Shield className="w-6 h-6" />
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={candidate.avatarUrl}
                alt={candidate.fullName}
                className="w-12 h-12 rounded-lg object-cover border border-[#E5E5EA]"
              />
            )}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-[#1D1D1F]">{displayName}</h3>
                <span
                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-medium ${
                    candidate.currentTier === "job_ready"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : candidate.currentTier === "bridgeable"
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {candidate.currentTier.replace("_", " ")} ({candidate.readinessScore}%)
                </span>
              </div>
              <p className="text-xs text-[#6E6E73] flex items-center gap-1.5 mt-0.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#6E6E73]" />
                {displayCollege} • Class of {candidate.gradYear}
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

        {/* Links bar */}
        {!isAnonymizedScreening && (
          <div className="flex items-center gap-3 py-3 border-b border-[#E5E5EA] text-xs">
            {candidate.githubUrl && (
              <>
                <a
                  href={candidate.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] text-[#333336] hover:text-[#1D1D1F] transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>

                <button
                  onClick={() => setIsGitHubAnalysisOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F5F7] border border-[#D2D2D7] text-[#0071E3] hover:text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors font-medium"
                  title="Run Deep AST Codebase & Commit Verifier on candidate"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-[#0071E3]" />
                  <span>AST Code Audit</span>
                </button>
              </>
            )}
            {candidate.linkedinUrl && (
              <a
                href={candidate.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] text-[#333336] hover:text-[#1D1D1F] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            )}
          </div>
        )}

        {/* Missing Competencies Alert & Dispatch */}
        {candidate.missingCompetencies.length > 0 && (
          <div className="mt-4 p-4 rounded-lg bg-amber-50 border border-amber-200">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <h4 className="text-xs font-semibold text-amber-700">
                  Target Skill Delta (Missing {candidate.missingCompetencies.length} Skill)
                </h4>
              </div>
              <span className="text-[10px] text-amber-700 font-medium">Bridgeable</span>
            </div>
            <p className="text-xs text-[#333336] mt-1.5 leading-relaxed">
              Missing verified proofs for:{" "}
              <strong className="text-[#1D1D1F]">
                {candidate.missingCompetencies.join(", ")}
              </strong>
            </p>
            <div className="mt-3">
              {candidate.sprintAssigned?.status === "pending" ? (
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
                  <span className="text-xs text-amber-700 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    Sprint Active: {candidate.sprintAssigned.skillName}
                  </span>
                  <button
                    onClick={() =>
                      completeGapSprint(
                        candidate.id,
                        candidate.sprintAssigned?.skillId || "postgres_optimization",
                        94
                      )
                    }
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors"
                    title="Simulate candidate completing challenge"
                  >
                    <span>Simulate Pass</span>
                  </button>
                </div>
              ) : candidate.sprintAssigned?.status === "passed" ? (
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Gap closed. Candidate evaluated and elevated to Job-Ready.</span>
                </div>
              ) : (
                <button
                  onClick={() =>
                    onDispatchSprint(
                      candidate.id,
                      candidate.missingCompetencies[0]?.toLowerCase().replace(/\s+/g, "_") || "postgres_optimization",
                      candidate.missingCompetencies[0] || "PostgreSQL Indexing & Optimization"
                    )
                  }
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Dispatch Gap Sprint</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Competency & Credential Ledger */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs uppercase font-medium tracking-wider text-[#6E6E73]">
              Verified Skills vs Self-Reported
            </h4>
            <span className="text-xs text-[#6E6E73]">
              Only verified skills count toward fit
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {candidate.skills.map((skill) => (
              <div
                key={skill.skillId}
                className={`p-3 rounded-lg border flex items-center justify-between text-xs ${
                  skill.isVerified
                    ? "bg-[#F5F5F7] border-emerald-900/60"
                    : "bg-[#F5F5F7] border-[#E5E5EA] text-[#6E6E73]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {skill.isVerified ? (
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-[#6E6E73] shrink-0" />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-[#1D1D1F]">{skill.skillName}</span>
                      <span className="text-[10px] text-[#6E6E73] capitalize">
                        [{skill.level}]
                      </span>
                    </div>
                    {skill.isVerified ? (
                      <span className="text-[11px] text-emerald-700 block">
                        SHA-256 Verified • Score: {skill.score}%
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#6E6E73] block">
                        Self-declared on resume
                      </span>
                    )}
                  </div>
                </div>

                {skill.isVerified && skill.credentialHash && (
                  <button
                    onClick={() => {
                      const c = candidate.credentials.find(
                        (cr) => cr.skillId === skill.skillId
                      );
                      if (c) onAuditCredential(c);
                    }}
                    className="px-2.5 py-1 rounded bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] hover:bg-[#F5F5F7] text-xs transition-colors"
                  >
                    View Proof
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Parsed Work Experience */}
        {candidate.workExperience && candidate.workExperience.length > 0 && (
          <div className="mt-6 space-y-3">
            <h4 className="text-xs uppercase font-medium tracking-wider text-[#6E6E73] flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#6E6E73]" />
              Work Experience ({candidate.workExperience.length})
            </h4>
            <div className="space-y-2">
              {candidate.workExperience.map((exp, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-[#1D1D1F] block">{exp.title}</span>
                      <span className="text-[#6E6E73] text-xs">{exp.company}</span>
                    </div>
                    <span className="text-[10px] text-[#6E6E73] flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-[#E5E5EA]">
                      <Calendar className="w-3 h-3 text-[#6E6E73]" />
                      {exp.startDate} - {exp.endDate || "Present"}
                    </span>
                  </div>
                  {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                    <ul className="list-disc list-inside space-y-1 text-[#333336] text-xs pt-1">
                      {exp.bulletPoints.map((bp, bidx) => (
                        <li key={bidx} className="leading-relaxed">
                          {bp}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Verified Projects */}
        <div className="mt-6 space-y-3">
          <h4 className="text-xs uppercase font-medium tracking-wider text-[#6E6E73] flex items-center gap-1.5">
            <FolderGit2 className="w-3.5 h-3.5 text-[#6E6E73]" />
            Projects ({candidate.projects.length})
          </h4>
          <div className="space-y-2">
            {candidate.projects.map((proj, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#1D1D1F]">{proj.title}</span>
                  {proj.link && !isAnonymizedScreening && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0071E3] hover:text-[#0071E3] flex items-center gap-1 text-xs"
                    >
                      Repo <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <p className="text-[#6E6E73] leading-relaxed text-xs">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.tech.map((t, tidx) => (
                    <span
                      key={tidx}
                      className="text-[10px] px-2 py-0.5 rounded bg-white text-[#333336] border border-[#E5E5EA]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status History */}
        <div className="mt-6 pt-4 border-t border-[#E5E5EA] space-y-2 text-xs">
          <h4 className="text-xs uppercase font-medium tracking-wider text-[#6E6E73]">
            Pipeline History
          </h4>
          <div className="space-y-1.5">
            {candidate.statusHistory.map((h, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2 rounded bg-[#F5F5F7] border border-[#E5E5EA] text-xs"
              >
                <span className="text-[#0071E3] uppercase font-medium">
                  {h.status}
                </span>
                <span className="text-[#6E6E73]">{h.updatedBy}</span>
                <span className="text-[#6E6E73] font-mono text-[11px]">{h.timestamp}</span>
              </div>
            ))}
          </div>
        </div>

        {isGitHubAnalysisOpen && (
          <GitHubAnalysisModal
            isOpen={isGitHubAnalysisOpen}
            onClose={() => setIsGitHubAnalysisOpen(false)}
            defaultUsername={
              candidate.githubUrl
                ? candidate.githubUrl.split("/").filter(Boolean).pop() || "aaravsharma-dev"
                : "aaravsharma-dev"
            }
            candidateName={displayName}
          />
        )}
      </div>
    </div>
  );
}
