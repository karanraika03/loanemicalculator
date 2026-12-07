export function calculateEMI(principal, annualRate, tenureMonths) {
  if (principal <= 0 || tenureMonths <= 0 || annualRate < 0) {
    return { emi: 0, totalInterest: 0, totalPayment: 0 }
  }

  const monthlyRate = annualRate / 12 / 100
  const emi = monthlyRate === 0
    ? principal / tenureMonths
    : (principal * monthlyRate * (1 + monthlyRate) ** tenureMonths) /
      ((1 + monthlyRate) ** tenureMonths - 1)

  const totalPayment = emi * tenureMonths
  const totalInterest = Math.max(0, totalPayment - principal)

  return { emi, totalInterest, totalPayment }
}

export function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0)
}