export default function Field({ label, value, onChange, prefix, suffix, min, max, step = 1, error, hint, id }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700">{label}</label>
      <div className={`flex h-12 items-center rounded-xl border bg-white px-3 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 ${error ? 'border-rose-300' : 'border-slate-200'}`}>
        {prefix && <span className="mr-2 text-sm font-semibold text-slate-400">{prefix}</span>}
        <input
          id={id}
          className="number-input min-w-0 flex-1 bg-transparent text-base font-semibold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-300"
          type="number"
          inputMode="decimal"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        />
        {suffix && <span className="ml-2 whitespace-nowrap text-sm font-medium text-slate-400">{suffix}</span>}
      </div>
      {error ? <p id={`${id}-error`} className="text-xs font-medium text-rose-600">{error}</p> : hint ? <p id={`${id}-hint`} className="text-xs text-slate-400">{hint}</p> : null}
    </div>
  )
}