"use client";

import React, { useState, useEffect } from "react";
import {
  GraduationCap,
  Users,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  Target,
  BarChart3,
  BookOpen,
  RefreshCw,
} from "@/components/icons/Icons";
import { tpoApi } from "@/lib/api/tpo";
import { Cohort, CohortStudent, BatchDispatch } from "@/types";

export default function CohortBatchManager() {
  const [cohorts, setCohorts] = useState<Cohort[]>([]);
  const [selectedCohort, setSelectedCohort] = useState<Cohort | null>(null);
  const [students, setStudents] = useState<CohortStudent[]>([]);
  const [dispatches, setDispatches] = useState<BatchDispatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [rosterExpanded, setRosterExpanded] = useState(false);

  // Batch dispatch modal states
  const [showDispatchModal, setShowDispatchModal] = useState(false);
  const [dispatchType, setDispatchType] = useState<"gap_sprint" | "mock_assessment">("gap_sprint");
  const [dispatchTitle, setDispatchTitle] = useState("Distributed Caching & Redis Idempotency 48h Sprint");
  const [targetSkill, setTargetSkill] = useState("Distributed Systems");
  const [deadlineHours, setDeadlineHours] = useState(48);
  const [dispatching, setDispatching] = useState(false);
  const [dispatchSuccessMsg, setDispatchSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function loadInitialData() {
      setLoading(true);
      try {
        const [cRes, dRes] = await Promise.all([
          tpoApi.getCohorts(),
          tpoApi.getBatchDispatches(),
        ]);
        setCohorts(cRes.cohorts);
        setDispatches(dRes.dispatches);
        if (cRes.cohorts.length > 0) {
          const first = cRes.cohorts[0];
          setSelectedCohort(first);
          const detail = await tpoApi.getCohortDetail(first.id);
          setStudents(detail.students);
        }
      } catch (err) {
        console.error("Failed to load cohort data", err);
      } finally {
        setLoading(false);
      }
    }
    loadInitialData();
  }, []);

  const handleSelectCohort = async (cohort: Cohort) => {
    setSelectedCohort(cohort);
    try {
      const detail = await tpoApi.getCohortDetail(cohort.id);
      setStudents(detail.students);
    } catch (err) {
      console.error("Failed to load students", err);
    }
  };

  const handleBatchDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCohort) return;
    setDispatching(true);
    setDispatchSuccessMsg(null);
    try {
      const res = await tpoApi.dispatchBatchSprint({
        cohort_id: selectedCohort.id,
        dispatch_type: dispatchType,
        title: dispatchTitle,
        target_skill: targetSkill,
        deadline_hours: deadlineHours,
      });
      setDispatchSuccessMsg(res.message);
      // Refresh dispatches
      const dRes = await tpoApi.getBatchDispatches(selectedCohort.id);
      setDispatches(dRes.dispatches);
      setTimeout(() => {
        setShowDispatchModal(false);
        setDispatchSuccessMsg(null);
      }, 2000);
    } catch (err) {
      console.error("Dispatch failed", err);
    } finally {
      setDispatching(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-[#6E6E73] bg-white border border-[#E5E5EA] rounded-xl">
        <RefreshCw className="w-6 h-6 animate-spin mx-auto text-[#0071E3] mb-2" />
        <p className="text-sm">Loading university cohorts & institutional rosters...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-xl bg-white border border-[#E5E5EA]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-[#1D1D1F]">
                  Institutional TPO Cohort & Batch Dispatch Engine
                </h3>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                  University Suite
                </span>
              </div>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                Manage academic cohorts, monitor deficit skill clusters, and trigger 1-click batch sprint interventions.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowDispatchModal(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>1-Click Batch Dispatch</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cohort Selector & Card Summary */}
      {selectedCohort && (
        <div className="p-5 rounded-xl bg-white border border-[#E5E5EA] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold text-[#1D1D1F]">{selectedCohort.name}</h4>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F5F5F7] text-[#333336]">
                  Batch {selectedCohort.graduation_year}
                </span>
              </div>
              <p className="text-xs text-[#6E6E73] mt-0.5">
                Department: {selectedCohort.department} • Target Role: {selectedCohort.target_role}
              </p>
            </div>

            {cohorts.length > 1 && (
              <select
                aria-label="Select Academic Cohort"
                value={selectedCohort.id}
                onChange={(e) => {
                  const found = cohorts.find((c) => c.id === e.target.value);
                  if (found) handleSelectCohort(found);
                }}
                className="bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#1D1D1F] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#0071E3]"
              >
                {cohorts.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
              <span className="text-[11px] text-[#6E6E73] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#0071E3]" />
                Enrolled Students
              </span>
              <p className="text-lg font-semibold text-[#1D1D1F] mt-1">
                {selectedCohort.student_count}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
              <span className="text-[11px] text-[#6E6E73] flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-emerald-700" />
                Mean Readiness
              </span>
              <p className="text-lg font-semibold text-emerald-700 mt-1">
                {selectedCohort.mean_readiness_score}%
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
              <span className="text-[11px] text-[#6E6E73] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                Job-Ready / Bridgeable
              </span>
              <p className="text-lg font-semibold text-[#1D1D1F] mt-1">
                <span className="text-emerald-700">{selectedCohort.tier_distribution.job_ready}</span>
                <span className="text-[#6E6E73]"> / </span>
                <span className="text-amber-700">{selectedCohort.tier_distribution.bridgeable}</span>
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA]">
              <span className="text-[11px] text-[#6E6E73] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-red-700" />
                Developing (Deficit)
              </span>
              <p className="text-lg font-semibold text-red-700 mt-1">
                {selectedCohort.tier_distribution.developing}
              </p>
            </div>
          </div>

          {/* Top Deficit Skills */}
          {selectedCohort.top_deficits && selectedCohort.top_deficits.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-[#6E6E73]">Common Skill Deficits:</span>
              {selectedCohort.top_deficits.map((skill) => (
                <span
                  key={skill}
                  className="text-[11px] px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          {/* Toggle Roster Expander */}
          <button
            onClick={() => setRosterExpanded(!rosterExpanded)}
            className="flex items-center gap-1.5 text-xs text-[#0071E3] hover:text-[#0071E3] transition-colors pt-1"
          >
            <span>{rosterExpanded ? "Hide Enrolled Student Roster" : `View Enrolled Student Roster (${students.length})`}</span>
            {rosterExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}

      {/* Student Roster Table */}
      {rosterExpanded && (
        <div className="p-5 rounded-xl bg-white border border-[#E5E5EA] space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold text-[#1D1D1F] uppercase tracking-wider">
              Enrolled Candidate Roster & Competency Benchmarks
            </h4>
            <span className="text-xs text-[#6E6E73]">{students.length} Total Enrolled</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#333336]">
              <thead className="bg-[#F5F5F7] text-[#6E6E73] uppercase text-[10px]">
                <tr>
                  <th className="px-3 py-2">Roll No</th>
                  <th className="px-3 py-2">Candidate</th>
                  <th className="px-3 py-2">Email</th>
                  <th className="px-3 py-2">Baseline</th>
                  <th className="px-3 py-2">Current</th>
                  <th className="px-3 py-2">Uplift</th>
                  <th className="px-3 py-2">Tier</th>
                  <th className="px-3 py-2">Deficit Skills</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5EA]">
                {students.map((st) => {
                  const uplift = st.current_readiness - st.baseline_readiness;
                  return (
                    <tr key={st.id} className="hover:bg-[#F5F5F7]">
                      <td className="px-3 py-2.5 font-mono text-[#6E6E73]">{st.roll_number || " - "}</td>
                      <td className="px-3 py-2.5 font-medium text-[#1D1D1F]">{st.student_name}</td>
                      <td className="px-3 py-2.5 text-[#6E6E73]">{st.student_email}</td>
                      <td className="px-3 py-2.5 font-mono text-[#6E6E73]">{st.baseline_readiness}%</td>
                      <td className="px-3 py-2.5 font-mono font-semibold text-emerald-700">{st.current_readiness}%</td>
                      <td className="px-3 py-2.5 font-mono">
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">
                          +{uplift}%
                        </span>
                      </td>
                      <td className="px-3 py-2.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                            st.current_tier === "job_ready"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : st.current_tier === "bridgeable"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          {st.current_tier.replace("_", " ")}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-[#6E6E73]">
                        {st.deficit_skills && st.deficit_skills.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {st.deficit_skills.map((d) => (
                              <span key={d} className="px-1.5 py-0.2 rounded text-[9px] bg-red-50 text-red-700">
                                {d}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-emerald-700 text-[11px]">Clear</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Dispatched Batches Table */}
      <div className="p-5 rounded-xl bg-white border border-[#E5E5EA] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-emerald-700" />
            <h4 className="text-sm font-semibold text-[#1D1D1F]">Active & Historical Batch Dispatches</h4>
          </div>
          <span className="text-xs text-[#6E6E73]">{dispatches.length} Total Dispatched</span>
        </div>

        {dispatches.length === 0 ? (
          <div className="p-6 text-center text-[#6E6E73] border border-[#E5E5EA] rounded-lg">
            No batch dispatches have been triggered yet. Click &quot;1-Click Batch Dispatch&quot; to launch.
          </div>
        ) : (
          <div className="space-y-3">
            {dispatches.map((dispatch) => (
              <div
                key={dispatch.id}
                className="p-4 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-medium border ${
                        dispatch.dispatch_type === "gap_sprint"
                          ? "bg-[#F5F5F7] text-[#0071E3] border-[#D2D2D7]"
                          : "bg-blue-50 text-[#0071E3] border-blue-200"
                      }`}
                    >
                      {dispatch.dispatch_type.replace("_", " ")}
                    </span>
                    <h5 className="text-xs font-semibold text-[#1D1D1F]">{dispatch.title}</h5>
                  </div>
                  <p className="text-xs text-[#6E6E73] flex items-center gap-2">
                    <span>Target: <strong className="text-[#333336]">{dispatch.target_skill}</strong></span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-700" />
                      {dispatch.deadline_hours}h SLA
                    </span>
                    <span>•</span>
                    <span>Cohort: {dispatch.cohort_name}</span>
                  </p>
                </div>

                <div className="flex items-center gap-4 sm:shrink-0">
                  <div className="text-right">
                    <span className="text-[11px] text-[#6E6E73]">Completion</span>
                    <p className="text-xs font-mono font-semibold text-[#1D1D1F]">
                      {dispatch.completed_students} / {dispatch.total_students} ({dispatch.completion_rate}%)
                    </p>
                    <div className="w-24 bg-[#F5F5F7] h-1.5 rounded-full mt-1 overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all"
                        style={{ width: `${Math.min(dispatch.completion_rate, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] text-[#6E6E73]">Mean Score</span>
                    <p className="text-xs font-mono font-semibold text-emerald-700">
                      {dispatch.mean_score}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 1-Click Batch Dispatch Modal */}
      {showDispatchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1D1F]/35">
          <div className="w-full max-w-lg p-6 bg-white border border-[#E5E5EA] rounded-2xl shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-3">
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4 text-emerald-700" />
                <h4 className="text-sm font-semibold text-[#1D1D1F]">1-Click Batch Dispatch</h4>
              </div>
              <button
                onClick={() => setShowDispatchModal(false)}
                className="text-[#6E6E73] hover:text-[#1D1D1F] text-xs font-semibold"
              >
                Close
              </button>
            </div>

            {dispatchSuccessMsg && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{dispatchSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleBatchDispatch} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-[#333336] mb-1">Target Cohort</label>
                <input
                  type="text"
                  disabled
                  value={selectedCohort ? selectedCohort.name : "Select Cohort"}
                  className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-lg px-3 py-2 text-xs text-[#6E6E73]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#333336] mb-1">Intervention Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDispatchType("gap_sprint")}
                    className={`p-2.5 rounded-lg border text-xs text-left transition-colors ${
                      dispatchType === "gap_sprint"
                        ? "bg-[#F5F5F7] border-[#D2D2D7] text-[#0071E3]"
                        : "bg-[#F5F5F7] border-[#E5E5EA] text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    <div className="font-semibold flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#0071E3]" />
                      48h Skill Gap Sprint
                    </div>
                    <p className="text-[10px] text-[#6E6E73] mt-0.5">Automated code challenge & sandbox test</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDispatchType("mock_assessment")}
                    className={`p-2.5 rounded-lg border text-xs text-left transition-colors ${
                      dispatchType === "mock_assessment"
                        ? "bg-blue-50 border-blue-200 text-[#0071E3]"
                        : "bg-[#F5F5F7] border-[#E5E5EA] text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    <div className="font-semibold flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-[#0071E3]" />
                      Proctored Assessment
                    </div>
                    <p className="text-[10px] text-[#6E6E73] mt-0.5">Multimodal interview & code assessment</p>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#333336] mb-1">Dispatch Title</label>
                <input
                  type="text"
                  value={dispatchTitle}
                  onChange={(e) => setDispatchTitle(e.target.value)}
                  required
                  placeholder="e.g. Distributed Caching & Redis Idempotency 48h Sprint"
                  className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-lg px-3 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#333336] mb-1">Target Skill Domain</label>
                  <input
                    type="text"
                    value={targetSkill}
                    onChange={(e) => setTargetSkill(e.target.value)}
                    required
                    placeholder="e.g. Distributed Systems"
                    className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-lg px-3 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#333336] mb-1">Deadline Window (Hours)</label>
                  <input
                    type="number"
                    min="12"
                    max="168"
                    value={deadlineHours}
                    onChange={(e) => setDeadlineHours(Number(e.target.value))}
                    required
                    className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-lg px-3 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E5E5EA]">
                <button
                  type="button"
                  onClick={() => setShowDispatchModal(false)}
                  className="px-3 py-1.5 rounded-lg bg-[#F5F5F7] hover:bg-[#F5F5F7] text-xs text-[#333336]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={dispatching}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-xs font-semibold text-white shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{dispatching ? "Dispatching to Cohort..." : `Dispatch to All ${selectedCohort?.student_count || 20} Students`}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
