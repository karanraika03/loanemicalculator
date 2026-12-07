import { Calculator, ShieldCheck } from 'lucide-react'

export default function Header() {
  return (
    <header className="motion-card border-b border-slate-200/80 bg-white/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="ClearPlan home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <Calculator size={21} strokeWidth={2.2} />
          </span>
          <span>
            <span className="block font-['Manrope'] text-lg font-extrabold tracking-tight text-slate-900">ClearPlan</span>
            <span className="block text-[11px] font-medium tracking-wide text-slate-500">SMARTER MONEY DECISIONS</span>
          </span>
        </a>
        <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 sm:flex">
          <ShieldCheck size={15} /> Simple and transparent
        </div>
      </div>
    </header>
  )
}