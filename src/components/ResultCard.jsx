import { IndianRupee, Percent, Wallet } from 'lucide-react'
import { formatINR } from '../utils/emi'

function Metric({ icon: Icon, label, value, accent = false }) {
  return (
    <div className="flex items-start gap-3">
      <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accent ? 'bg-blue-500/15 text-blue-200' : 'bg-white/10 text-blue-100'}`}>
        <Icon size={18} />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-blue-100/75">{label}</p>
        <p className="mt-1 break-words text-lg font-bold tracking-tight text-white sm:text-xl">{value}</p>
      </div>
    </div>
  )
}

export default function ResultCard({ result, valid, principal }) {
  const interestShare = valid && result.totalPayment > 0
    ? (result.totalInterest / result.totalPayment) * 100
    : 0

  return (
    <section className="motion-card motion-d3 relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-blue-800 p-6 text-white shadow-soft sm:p-8" aria-live="polite">
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-blue-400/10 blur-2xl" />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-blue-100">Your monthly EMI</p>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-100">ESTIMATE</span>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-medium text-blue-200">₹</span>
          <p className="break-all font-['Manrope'] text-4xl font-extrabold tracking-tight sm:text-5xl">
            {valid ? Math.round(result.emi).toLocaleString('en-IN') : '—'}
          </p>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-blue-100/65">This is your estimated fixed monthly payment.</p>

        <div className="my-7 h-px bg-white/15" />
        <div className="grid gap-6 sm:grid-cols-2">
          <Metric icon={Percent} label="Total interest" value={valid ? formatINR(result.totalInterest) : '—'} />
          <Metric icon={Wallet} label="Total amount payable" value={valid ? formatINR(result.totalPayment) : '—'} />
        </div>

        <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-blue-100">Payment breakdown</span>
            <span className="text-blue-100/70">{valid ? `${interestShare.toFixed(1)}% interest` : 'Enter valid details'}</span>
          </div>
          <div className="flex h-2.5 overflow-hidden rounded-full bg-white/15">
            <div className="rounded-full bg-cyan-300 transition-all duration-500" style={{ width: `${valid ? 100 - interestShare : 0}%` }} />
            <div className="bg-amber-300 transition-all duration-500" style={{ width: `${valid ? interestShare : 0}%` }} />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-blue-100/75">
            <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-cyan-300" /> Principal {valid ? formatINR(principal) : ''}</span>
            <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-amber-300" /> Interest {valid ? formatINR(result.totalInterest) : ''}</span>
          </div>
        </div>
      </div>
    </section>
  )
}