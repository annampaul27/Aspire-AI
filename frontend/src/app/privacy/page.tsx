import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Aspire AI",
  description: "Privacy Policy explaining data collection, acoustic telemetry processing, and cryptographic ledger transparency at Aspire AI.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F]">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="border-b border-[#E5E5EA] pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F7] border border-[#E5E5EA] text-xs font-medium text-[#1D1D1F] mb-4">
            <span>Data Protection & Privacy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F]">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#6E6E73]">
            Last Updated: October 18, 2026. Version 2.2. Draft for operational review.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none space-y-10 text-sm leading-relaxed text-[#333336]">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
              1. Our Data Principles
            </h2>
            <p>
              Aspire AI builds verifiable skill verification infrastructure. We do not sell, rent,
              broker, or monetize candidate personal information. We collect only the information
              strictly necessary to evaluate technical proficiencies, protect code execution environments
              from fraud, and issue cryptographically verifiable credentials.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
              2. Information We Collect
            </h2>
            <p>
              Depending on your interactions with the platform, we collect the following categories
              of information:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-[#424245]">
              <li>
                <strong>Account Credentials:</strong> Full name, email address, bcrypt password hashes,
                and institutional affiliation (university or employer).
              </li>
              <li>
                <strong>Code Assessment Data:</strong> Source code submissions, unit test execution logs,
                time-to-completion metrics, and execution latency telemetry.
              </li>
              <li>
                <strong>Acoustic and Conversational Telemetry:</strong> In the Multimodal Interview Coach Studio,
                speech transcripts and microphone telemetry are analyzed for speaking pace (words per minute),
                filler rate, and technical lexicon clarity. When Groq/Gemini LLM keys are configured, evaluation
                prompts are sent to the configured inference provider; otherwise local heuristic scoring is used.
              </li>
              <li>
                <strong>Public GitHub Information:</strong> When you analyze a GitHub handle, we inspect
                public repository metadata, commit activity, and dependency/config files to assess engineering
                readiness.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
              3. Public Ledger and Credential Hashes
            </h2>
            <p>
              When a verified credential is minted, a canonical JSON payload containing the evaluation score,
              date, skill identifier, and candidate identifier is hashed using SHA-256. This 64-character
              hexadecimal digest is recorded in the verification ledger.
            </p>
            <p>
              Public verification links display the assessment title, verified score, candidate display name,
              and canonical audit payload. [DRAFT: Review whether public pages should omit or mask any identifier fields prior to public release.]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
              4. Multi-Tenant Isolation and Data Storage
            </h2>
            <p>
              Organization data is partitioned by organization identifier (`org_id`) and role-based access
              dependencies (`require_role`). Database storage uses SQLAlchemy-backed SQLite in local development
              or PostgreSQL in production deployments. [DRAFT: Specify hosting region, backup retention schedule, and encryption-at-rest configuration once production infrastructure is provisioned.]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
              5. Third-Party Data Processors
            </h2>
            <p>
              Depending on deployment configuration, Aspire AI integrates with external providers:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#424245]">
              <li>
                <strong>Payment Infrastructure:</strong> Razorpay (INR) and Stripe (USD) for subscription billing.
              </li>
              <li>
                <strong>LLM & Code Sandbox Providers:</strong> Groq or Google Gemini APIs (when configured) and optional remote Judge0 execution containers.
              </li>
              <li>
                <strong>Source Code Platforms:</strong> GitHub REST API for public repository audits.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
              6. Your Rights and Data Retention
            </h2>
            <p>
              [DRAFT - PENDING LEGAL REVIEW: Define formal data retention windows, automated erasure SLA,
              and verified GDPR/CCPA/DPDP contact channel before external launch.]
            </p>
            <p>
              Privacy Inquiries: <span className="font-mono text-[#0071E3]">[DRAFT: privacy-contact@example.com]</span>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[#1D1D1F] tracking-tight">
              7. Security Disclosures
            </h2>
            <p>
              [DRAFT - PENDING LEGAL REVIEW: Replace with monitored security disclosure email and PGP key before public deployment.]{" "}
              Contact: <span className="font-mono text-[#0071E3]">[DRAFT: security-contact@example.com]</span>.
            </p>
          </section>

          <div className="pt-8 border-t border-[#E5E5EA] flex items-center justify-between">
            <Link
              href="/"
              className="text-xs font-medium text-[#0071E3] hover:underline"
            >
              &larr; Return to Homepage
            </Link>
            <Link
              href="/terms"
              className="text-xs font-medium text-[#0071E3] hover:underline"
            >
              View Terms of Service &rarr;
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
