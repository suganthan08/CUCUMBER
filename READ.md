🧪 Playwright Automation Framework with Cucumber (BDD)

This project is a Playwright + CucumberJS automation framework built using TypeScript and Page Object Model (POM).
It contains Login and Search feature examples, clean folder structure, reusable hooks, and HTML reporting support.

📁 Project Folder Structure

Playwright-Cucumber-Framework/
│
├── features/
│     ├── login.feature
│     ├── search.feature
│
├── pages/
│     ├── BasePage.ts
│     ├── LoginPage.ts
│     ├── SearchPage.ts
│
├── step-definitions/
│     ├── loginSteps.ts
│     ├── searchSteps.ts
│
├── support/
│     ├── hooks.ts
│
├── reports/
│     ├── cucumber.json
│     ├── html/ (generated automatically)
│     └── report.js
│
├── package.json
├── tsconfig.json
└── README.md

⚙️ Project Setup
1️⃣ Install Dependencies

If not already installed:

bash
Copy code
npm install @cucumber/cucumber ts-node typescript playwright multiple-cucumber-html-reporter --save-dev
🚀 Running the Tests
Run Cucumber Tests
bash
Copy code
npm test
This command will:

Run your .feature files using Cucumber

Use Playwright for browser automation

Generate a JSON report file at reports/cucumber_report.json

🧾 Generating the HTML Report
Option 1: Run separately
After tests complete, generate the HTML report:

bash
Copy code
npm run report
Option 2: Auto-generate (recommended)
In your package.json, the test script is chained:

json
Copy code
"scripts": {
  "test": "npx @cucumber/cucumber --require-module ts-node/register --require ./step-definitions/**/*.ts --require ./support/*.ts --format json:./reports/cucumber_report.json && npm run report",
  "report": "node ./reports/generate-report.js"
}


