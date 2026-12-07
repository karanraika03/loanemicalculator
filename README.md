<<<<<<< HEAD
# Loan EMI Calculator

A responsive loan EMI calculator built with React, JavaScript, Vite and Tailwind CSS.

## Features

- Calculate monthly EMI, total interest and total repayment.
- Inputs for loan amount, annual interest rate and loan tenure.
- Supports tenure in months or years.
- Handles 0% interest rate.
- Input validation with clear error messages.
- Quick example presets.
- Responsive layout for desktop, tablet and mobile.
- No backend or external API required.

## Tech stack

- React 18
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- Lucide React icons

## Getting started

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in the `dist` folder.

## EMI formula

For a monthly reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` = principal loan amount
- `r` = monthly interest rate as a decimal (annual rate / 12 / 100)
- `n` = total number of monthly instalments

When the interest rate is 0%, EMI is `P / n`.

Total interest = `(EMI × n) − P`  
Total repayment = `EMI × n`

## Deployment on Vercel

1. Push this project to a public GitHub repository.
2. Sign in to Vercel using GitHub.
3. Select **Add New → Project** and import this repository.
4. Keep Framework Preset as **Vite**.
5. Set Build Command to `npm run build`.
6. Set Output Directory to `dist`.
7. Click **Deploy**.

No environment variables are required.

## Notes

This calculator provides an estimate using a standard monthly reducing-balance formula. Actual lender calculations may vary due to fees, taxes, insurance, disbursement dates and lender-specific rounding rules.
=======
# loanemicalculator
>>>>>>> origin/main
