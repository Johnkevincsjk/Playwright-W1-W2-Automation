# Playwright W1 & W2 Automation

## Project Overview

This project is part of my Playwright learning assignment covering Week 1 and Week 2.

The project focuses on UI automation using Playwright with TypeScript, following basic automation framework practices.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Git & GitHub

## Application Under Test

**SauceDemo:** https://www.saucedemo.com/

## Concepts Covered

### Week 1 – Playwright Fundamentals
- Playwright installation and configuration
- Locators and assertions
- UI automation
- Test execution and debugging
- Test independence

### Week 2 – Test Design and Framework Structure
- Page Object Model (POM)
- Custom fixtures using `test.extend()`
- Reusable test data
- `beforeEach()` hooks
- Test organisation and tagging

## Test Scenarios

### Login
- Valid login
- Invalid password
- Locked-out user
- Empty username
- Empty password

### Inventory
- Verify product visibility
- Sort products by name
- Sort products by price
- Verify product details
- Add product to cart

### Cart
- Cart navigation
- Product details validation
- Cart item removal

## Installation and Execution

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

View HTML report:

```bash
npx playwright show-report
```

## Project Structure

- `Pages/` – Page Object Model classes
- `Fixtures/` – Custom Playwright fixtures
- `testData/` – Reusable test data
- `tests/` – Test specifications
- `playwright.config.ts` – Playwright configuration

