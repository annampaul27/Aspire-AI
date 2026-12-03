"use client";

import React, { useState } from "react";
import { Candidate, ProofOfWorkCredential } from "@/types";
import { useStore } from "@/lib/store";
import { useCollaborationSocket } from "@/lib/useCollaborationSocket";
import { collaborationApi } from "@/lib/api/collaboration";
import CandidateScorecardDrawer from "./CandidateScorecardDrawer";
import { ShieldCheck, Star, ArrowRight, ArrowLeft } from "@/components/icons/Icons";

interface PipelineKanbanProps {
  onSelectCandidate: (candidate: Candidate) => void;
  onAuditCredential: (cred: ProofOfWorkCredential, cand: Candidate) => void;
}

const STAGES: { id: Candidate["pipelineStatus"]; title: string; color: string }[] = [
  { id: "applied", title: "Applied", color: "border-[#E5E5EA] text-[#6E6E73]" },
  { id: "screened", title: "Screened", color: "border-[#0071E3]/30 text-[#0071E3]" },
  { id: "shortlisted", title: "Shortlisted", color: "border-sky-300 text-sky-700" },
  { id: "interview", title: "Interview", color: "border-amber-300 text-amber-700" },
  { id: "offer", title: "Offer Extended", color: "border-emerald-300 text-emerald-700" },
];

export default function PipelineKanban({
  onSelectCandidate,
  onAuditCredential,
}: PipelineKanbanProps) {
  const {
    candidates,
    currentOrg,
    updateCandidatePipelineStatus,
    isAnonymizedScreening,
  } = useStore();

  const [scorecardCandidate, setScorecardCandidate] = useState<Candidate | null>(null);

  // Real-Time WebSocket Synchronization Hook
  const { isConnected, peerCount } = useCollaborationSocket({
    orgId: currentOrg?.id || "org-acme",
  });

  const handleMoveStage = async (
    candidateId: string,
    currentStatus: Candidate["pipelineStatus"],
    direction: "next" | "prev"
  ) => {
    const stageIds = STAGES.map((s) => s.id);
    const currentIndex = stageIds.indexOf(currentStatus);
    const targetIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1;

    if (targetIndex >= 0 && targetIndex < stageIds.length) {
      const targetStage = stageIds[targetIndex];

      // Optimistic update
      updateCandidatePipelineStatus(
        candidateId,
        targetStage,
        "Recruiter Kanban Action"
      );

      // Persist to backend and broadcast via WebSocket
      try {
        await collaborationApi.movePipelineStage(
          candidateId,
          currentStatus,
          targetStage,
          `Moved via live collaborative Kanban to ${targetStage.toUpperCase()}`
        );
      } catch (err) {
        console.warn("Backend pipeline stage sync warning:", err);
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Kanban Header with Live Sync Telemetry */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#1D1D1F]">
            Hiring Pipeline
          </h3>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Collaborative team stages and verified skill credentials.
          </p>
        </div>

        {/* WebSocket Real-Time Badge */}
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono border transition-all ${
              isConnected
                ? "bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm"
                : "bg-white text-[#6E6E73] border-[#E5E5EA]"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isConnected ? "bg-emerald-400" : "bg-gray-500"
              }`}
            />
            <span className="font-semibold">
              {isConnected ? `Live Sync Active (${peerCount} ${peerCount === 1 ? 'peer' : 'peers'})` : "Sync Connecting..."}
            </span>
          </div>
        </div>
      </div>

      {/* 5-Stage Kanban Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 overflow-x-auto min-h-[480px]">
        {STAGES.map((stage, idx) => {
          const stageCandidates = candidates.filter((c) => c.pipelineStatus === stage.id);

          return (
            <div
              key={stage.id}
              className="flex flex-col rounded-xl p-3 border border-[#E5E5EA] bg-white min-w-[220px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#E5E5EA]">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${stage.color.split("")[1]}`} />
                  <span className="text-xs font-semibold text-[#1D1D1F]">{stage.title}</span>
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#F5F5F7] border border-[#E5E5EA] text-[#6E6E73]">
                  {stageCandidates.length}
                </span>
              </div>

              {/* Cards Container */}
              <div className="flex-1 space-y-2.5 overflow-y-auto">
                {stageCandidates.map((candidate) => {
                  const displayName = isAnonymizedScreening
                    ? candidate.anonymizedId
                    : candidate.fullName;

                  return (
                    <div
                      key={candidate.id}
                      className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] hover:border-[#E5E5EA] transition-colors space-y-2 group shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-1">
                        <button
                          onClick={() => onSelectCandidate(candidate)}
                          className="text-left font-medium text-xs text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors truncate max-w-[140px]"
                        >
                          {displayName}
                        </button>
                        <span
                          className={`text-[10px] font-mono font-semibold ${
                            candidate.readinessScore >= 85
                              ? "text-emerald-700"
                              : candidate.readinessScore >= 68
                              ? "text-amber-700"
                              : "text-red-700"
                          }`}
                        >
                          {candidate.readinessScore}%
                        </span>
                      </div>

                      <p className="text-[11px] text-[#6E6E73] truncate">
                        {isAnonymizedScreening
                          ? candidate.anonymizedCollege
                          : candidate.college}
                      </p>

                      {/* Cryptographic Badges */}
                      <div className="flex flex-wrap gap-1">
                        {candidate.credentials.map((cred) => (
                          <button
                            key={cred.hash}
                            onClick={() => onAuditCredential(cred, candidate)}
                            className="text-[10px] px-1.5 py-0.5 rounded bg-white text-[#0071E3] border border-[#E5E5EA] flex items-center gap-1 hover:border-[#E5E5EA]"
                            title="Audit SHA-256 hash"
                          >
                            <ShieldCheck className="w-3 h-3 text-[#0071E3]" />
                            {cred.skillName.split(" ")[0]}
                          </button>
                        ))}
                      </div>

                      {/* Scorecard Evaluation Trigger Button */}
                      <div className="pt-1">
                        <button
                          onClick={() => setScorecardCandidate(candidate)}
                          className="w-full py-1 px-2 rounded bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#0071E3] border border-[#D2D2D7] text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors"
                        >
                          <Star className="w-3 h-3 text-[#0071E3] fill-purple-400/30" />
                          <span>Team Scorecards & Notes</span>
                        </button>
                      </div>

                      {/* Stage Move Controls */}
                      <div className="pt-2 border-t border-gray-850 flex items-center justify-between">
                        {idx > 0 ? (
                          <button
                            onClick={() => handleMoveStage(candidate.id, candidate.pipelineStatus, "prev")}
                            className="text-xs text-[#6E6E73] hover:text-[#1D1D1F] transition-colors flex items-center gap-0.5"
                          >
                            <ArrowLeft className="w-3 h-3" />
                            <span>Prev</span>
                          </button>
                        ) : (
                          <span />
                        )}
                        {idx < STAGES.length - 1 && (
                          <button
                            onClick={() => handleMoveStage(candidate.id, candidate.pipelineStatus, "next")}
                            className="text-xs font-medium text-[#0071E3] hover:text-[#0071E3] transition-colors flex items-center gap-0.5"
                          >
                            <span>Advance</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {stageCandidates.length === 0 && (
                  <div className="py-8 text-center text-xs text-[#6E6E73] font-mono italic">
                    Empty Stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Candidate Scorecard & Notes Drawer */}
      <CandidateScorecardDrawer
        candidate={scorecardCandidate}
        isOpen={!!scorecardCandidate}
        onClose={() => setScorecardCandidate(null)}
      />
    </div>
  );
}
