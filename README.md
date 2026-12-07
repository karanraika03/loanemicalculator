# Loan EMI Calculator

A responsive Loan EMI Calculator built using **React.js, JavaScript, Vite, and Tailwind CSS**. It helps users calculate their monthly loan EMI, total interest payable, and total repayment amount based on the loan amount, annual interest rate, and loan tenure.

## Features

- Calculate monthly loan EMI.
- Calculate total interest payable.
- Calculate total repayment amount.
- Enter loan amount and annual interest rate.
- Select loan tenure in months or years.
- Input validation to prevent invalid values.
- Handles 0% interest rate correctly.
- Quick example presets for personal, car, and home loans.
- Reset calculator inputs.
- Responsive design for desktop, tablet, and mobile devices.
- Reusable React components.
- Separate utility function for EMI calculations.

## Tech Stack

- React.js
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- Lucide React Icons

## Project Structure

```text
loan-emi-calculator/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Field.jsx
│   │   └── ResultCard.jsx
│   │
│   ├── utils/
│   │   └── emi.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/karanraika03/loanemicalculator.git
```

### 2. Navigate to the Project Folder

```bash
cd loanemicalculator
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to use the application.

## Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The production-ready files will be generated inside the `dist` folder.

## EMI Calculation Formula

The calculator uses the standard reducing balance EMI formula:

**EMI = [P × R × (1 + R)ⁿ] / [(1 + R)ⁿ − 1]**

Where:

- **P** = Principal Loan Amount
- **R** = Monthly Interest Rate (Annual Interest Rate / 12 / 100)
- **n** = Total Number of Monthly Installments

For a 0% interest rate, EMI is calculated as:

**EMI = Principal Loan Amount / Total Number of Months**

## Example Calculation

For example:

- Loan Amount: ₹5,00,000
- Annual Interest Rate: 10%
- Loan Tenure: 5 Years (60 Months)

The calculator estimates:

- Monthly EMI: ₹10,624
- Total Interest: ₹1,37,411
- Total Repayment: ₹6,37,411

*Values are rounded for display.*

## Deployment

This project can be deployed on platforms such as **Vercel**.

### Vercel Deployment Steps

1. Push the project to GitHub.
2. Log in to [Vercel](https://vercel.com/).
3. Import the GitHub repository.
4. Select **Vite** as the framework preset.
5. Set the build command:

   ```bash
   npm run build
   ```

6. Set the output directory:

   ```text
   dist
   ```

7. Click **Deploy**.

## Live Demo

Add your deployed Vercel URL here:

[Loan EMI Calculator – Live Demo](https://loanemicalculator-one.vercel.app/)

## GitHub Repository

[https://github.com/karanraika03/loanemicalculator](https://github.com/karanraika03/loanemicalculator)

## Note

This calculator provides an estimated EMI based on the standard reducing balance method. Actual EMI amounts may vary depending on the lender's interest calculation method, processing fees, additional charges, and loan terms.

---

**Developed by Karanveer Raika**
