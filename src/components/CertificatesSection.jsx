import React from 'react'
import { certificationsShowcase, executiveBio } from '../constants/portfolioData'
import { Award, ExternalLink, FileText, ShieldCheck, Clock, Sparkles } from 'lucide-react'

const CertificatesSection = () => {
  return (
    <section
      id="certifications"
      className="relative w-full py-24 px-4 sm:px-6 lg:px-8 bg-[#030308] overflow-hidden border-t border-cyan-500/20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-xs mb-3">
            <Award className="size-3.5 text-amber-400" />
            <span>34 VERIFIED CREDENTIALS &bull; 1,172.5 AUDITED HOURS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-mono font-black text-white tracking-tight">
            Verified <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-pink-400 bg-clip-text text-transparent">Certificates Vault</span>
          </h2>
          <p className="text-xs sm:text-sm font-mono text-gray-400 mt-3 leading-relaxed">
            Top 10 flagship credentials across Forward Deployed AI, Model Context Protocol (MCP), Hybrid RAG, LLMOps, Zero-Trust AI Security, Apache Iceberg, and Multi-Cloud Architecture. Inspect all 34 original PDFs and Udemy verification URLs on{' '}
            <a href={executiveBio.certificatesUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline font-bold">
              certificate.kishor.tech
            </a>.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={executiveBio.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-mono text-xs font-extrabold tracking-wider shadow-[0_0_24px_rgba(0,212,255,0.35)] transition"
            >
              <Sparkles className="size-4" />
              <span>LAUNCH ALL 34 VERIFIED CERTIFICATES &amp; PDFs</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Top 10 Flagship Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 font-mono">
          {certificationsShowcase.map((cert) => (
            <article
              key={cert.id}
              className="p-5 rounded-2xl bg-[#090915] border border-cyan-500/25 hover:border-cyan-400/60 transition-all duration-200 flex flex-col justify-between gap-4 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-[10px] font-bold uppercase">
                    {cert.category}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-[10px] font-bold">
                    ★ PICK #{cert.rank}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-white leading-snug mb-1.5">
                  {cert.title}
                </h3>
                <p className="text-[11px] text-blue-300 mb-2">
                  Instructor: {cert.instructor}
                </p>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  {cert.summary}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] text-gray-400 bg-black/40 px-2.5 py-1.5 rounded-lg border border-white/5">
                  <span className="flex items-center gap-1">
                    <Clock className="size-3 text-cyan-400" /> {cert.hours}
                  </span>
                  <span className="text-emerald-400 truncate max-w-[165px]" title={cert.credentialId}>
                    {cert.credentialId}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`${executiveBio.certificatesUrl}/?pdf=${cert.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 text-[11px] font-bold transition"
                  >
                    <FileText className="size-3" />
                    <span>Inspect PDF</span>
                  </a>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold transition"
                  >
                    <ShieldCheck className="size-3" />
                    <span>Verify ↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CertificatesSection
