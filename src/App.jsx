import { useMemo, useState } from 'react'
import { ArrowRight, Calculator, CheckCircle2, Info, RotateCcw, Sparkles } from 'lucide-react'
import Header from './components/Header'
import Field from './components/Field'
import ResultCard from './components/ResultCard'
import { calculateEMI, formatINR } from './utils/emi'

const PRESETS = [
  { label: 'Personal loan', amount: '300000', rate: '12', years: '3' },
  { label: 'Car loan', amount: '800000', rate: '9', years: '5' },
  { label: 'Home loan', amount: '2500000', rate: '8.5', years: '20' },
]

function App() {
  const [amount, setAmount] = useState('500000')
  const [rate, setRate] = useState('10')
  const [tenure, setTenure] = useState('5')
  const [tenureUnit, setTenureUnit] = useState('years')
  const [touched, setTouched] = useState(false)

  const principal = Number(amount)
  const annualRate = Number(rate)
  const tenureValue = Number(tenure)
  const tenureMonths = tenureUnit === 'years' ? tenureValue * 12 : tenureValue

  const errors = useMemo(() => ({
    amount: amount.trim() === '' || !Number.isFinite(principal) || principal <= 0
      ? 'Enter a loan amount greater than ₹0.'
      : principal > 1000000000 ? 'Loan amount cannot exceed ₹100 crore.' : '',
    rate: rate.trim() === '' || !Number.isFinite(annualRate) || annualRate < 0
      ? 'Enter an interest rate of 0% or more.'
      : annualRate > 100 ? 'Interest rate cannot exceed 100%.' : '',
    tenure: tenure.trim() === '' || !Number.isFinite(tenureValue) || tenureValue <= 0
      ? 'Enter a tenure greater than 0.'
      : tenureMonths > 600 ? 'Maximum tenure is 600 months (50 years).' : '',
  }), [amount, rate, tenure, tenureUnit, principal, annualRate, tenureValue, tenureMonths])

  const isValid = !errors.amount && !errors.rate && !errors.tenure
  const result = useMemo(
    () => isValid ? calculateEMI(principal, annualRate, tenureMonths) : { emi: 0, totalInterest: 0, totalPayment: 0 },
    [isValid, principal, annualRate, tenureMonths],
  )

  const updateTenureUnit = (unit) => {
    if (unit === tenureUnit) return
    const currentMonths = tenureUnit === 'years' ? Number(tenure) * 12 : Number(tenure)
    setTenure(unit === 'years' ? String(Math.max(1, Math.round(currentMonths / 12))) : String(Math.max(1, currentMonths)))
    setTenureUnit(unit)
  }

  const applyPreset = (preset) => {
    setAmount(preset.amount)
    setRate(preset.rate)
    setTenure(preset.years)
    setTenureUnit('years')
    setTouched(false)
  }

  const reset = () => {
    setAmount('500000')
    setRate('10')
    setTenure('5')
    setTenureUnit('years')
    setTouched(false)
  }

  const showErrors = touched
  const amountError = showErrors ? errors.amount : ''
  const rateError = showErrors ? errors.rate : ''
  const tenureError = showErrors ? errors.tenure : ''

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/70 via-slate-50 to-slate-100">
      <Header />

      <main className="mx-auto max-w-6xl px-4 pb-12 pt-9 sm:px-6 sm:pt-14 lg:px-8">
        <div className="motion-card motion-d1 mx-auto mb-9 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
            <Sparkles size={14} /> PLAN YOUR LOAN WITH CONFIDENCE
          </div>
          <h1 className="font-['Manrope'] text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Loan EMI <span className="text-blue-600">Calculator</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Get a clear picture of your monthly payments. Adjust the details below to estimate your EMI, total interest and overall repayment.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          <section className="motion-card motion-d2 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-slate-900">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Calculator size={19} /></span>
                  <h2 className="font-['Manrope'] text-lg font-extrabold">Loan details</h2>
                </div>
                <p className="mt-2 text-xs text-slate-400">Enter your loan information to get started.</p>
              </div>
              <button onClick={reset} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold text-slate-500 transition hover:bg-slate-100 hover:text-blue-700">
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div className="mt-7 space-y-6">
              <Field id="loan-amount" label="Loan amount" prefix="₹" value={amount} onChange={setAmount} min="1" max="1000000000" error={amountError} hint="Enter the amount you wish to borrow." />
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="amount-range" className="text-sm font-semibold text-slate-700">Adjust loan amount</label>
                  <span className="text-sm font-bold text-blue-700">{principal > 0 ? formatINR(principal) : '₹0'}</span>
                </div>
                <input id="amount-range" className="range-control" type="range" min="50000" max="10000000" step="10000" value={Math.min(10000000, Math.max(50000, Number(amount) || 50000))} onChange={(e) => setAmount(e.target.value)} />
                <div className="flex justify-between text-[11px] text-slate-400"><span>₹50,000</span><span>₹1 Crore</span></div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="interest-rate" label="Interest rate" value={rate} onChange={setRate} suffix="% p.a." min="0" max="100" step="0.01" error={rateError} hint="Annual interest rate." />
                <div className="space-y-2">
                  <label htmlFor="loan-tenure" className="block text-sm font-semibold text-slate-700">Loan tenure</label>
                  <div className={`flex h-12 items-center rounded-xl border bg-white px-3 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 ${tenureError ? 'border-rose-300' : 'border-slate-200'}`}>
                    <input id="loan-tenure" type="number" inputMode="numeric" min="1" max={tenureUnit === 'years' ? 50 : 600} value={tenure} onChange={(e) => setTenure(e.target.value)} className="number-input min-w-0 flex-1 bg-transparent text-base font-semibold text-slate-900 outline-none" aria-invalid={Boolean(tenureError)} />
                    <div className="ml-2 flex rounded-lg bg-slate-100 p-0.5">
                      <button type="button" onClick={() => updateTenureUnit('years')} className={`rounded-md px-2 py-1 text-xs font-bold ${tenureUnit === 'years' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'}`}>Yr</button>
                      <button type="button" onClick={() => updateTenureUnit('months')} className={`rounded-md px-2 py-1 text-xs font-bold ${tenureUnit === 'months' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'}`}>Mo</button>
                    </div>
                  </div>
                  {tenureError ? <p className="text-xs font-medium text-rose-600">{tenureError}</p> : <p className="text-xs text-slate-400">Choose years or months.</p>}
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Quick examples</p>
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((preset) => (
                    <button key={preset.label} onClick={() => applyPreset(preset)} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700">
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={() => setTouched(true)} className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20">
                Calculate EMI <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </button>
              {showErrors && !isValid && <p className="text-center text-xs font-medium text-rose-600">Please correct the highlighted fields to calculate your EMI.</p>}
            </div>
          </section>

          <div className="space-y-5">
            <ResultCard result={result} valid={isValid} principal={principal} />
            <div className="motion-card motion-d4 rounded-2xl border border-blue-100 bg-blue-50/80 p-4">
              <div className="flex gap-3">
                <Info size={18} className="mt-0.5 shrink-0 text-blue-600" />
                <div>
                  <p className="text-sm font-bold text-slate-800">How is EMI calculated?</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">Your EMI is calculated using the standard reducing-balance formula based on the principal, monthly interest rate and number of instalments.</p>
                  <p className="mt-2 font-mono text-[11px] font-semibold text-blue-800">EMI = P × r × (1+r)ⁿ / ((1+r)ⁿ − 1)</p>
                </div>
              </div>
            </div>
            <div className="motion-card motion-d5 flex items-start gap-2 px-1 text-[11px] leading-5 text-slate-400">
              <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-500" />
              <p>Estimates are for guidance only. Actual loan terms may vary based on lender fees, taxes, insurance and applicable policies.</p>
            </div>
          </div>
        </div>

        <footer className="motion-card motion-d6 mt-12 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          <p>© {new Date().getFullYear()} ClearPlan. Built to make loan planning easier.</p>
          <p className="mt-1">A simple EMI estimate — clear, transparent and easy to understand.</p>
        </footer>
      </main>
    </div>
  )
}

export default App