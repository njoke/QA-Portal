# Quick Start Guide

## Installation (3 steps)

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/
   - Choose LTS version
   - Verify installation: `node --version`

2. **Install Dependencies**
   ```bash
   cd qa-demo-site
   npm install
   ```

3. **Start the Server**
   ```bash
   npm start
   ```

## Access the Site

Open your browser: **http://localhost:3000**

## Test Credentials

- Username: `testuser` | Password: `password123`
- Username: `admin` | Password: `admin123`

## Quick Test Examples

### Playwright Quick Test
```javascript
import { test, expect } from '@playwright/test';

test('quick login test', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.getByTestId('username-input').fill('testuser');
  await page.getByTestId('password-input').fill('password123');
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('dashboard-title')).toBeVisible();
});
```

### Cypress Quick Test
```javascript
describe('Quick Test', () => {
  it('logs in', () => {
    cy.visit('http://localhost:3000/login');
    cy.get('[data-testid="username-input"]').type('testuser');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-button"]').click();
    cy.get('[data-testid="dashboard-title"]').should('be.visible');
  });
});
```

## Available Pages

- **Home**: http://localhost:3000/
- **Login**: http://localhost:3000/login
- **Forms**: http://localhost:3000/forms
- **AJAX**: http://localhost:3000/ajax
- **Tables**: http://localhost:3000/tables
- **Iframes**: http://localhost:3000/iframes
- **Alerts**: http://localhost:3000/alerts
- **Drag & Drop**: http://localhost:3000/drag-drop
- **Windows**: http://localhost:3000/windows
- **Challenges**: http://localhost:3000/challenges

## Need Help?

See README.md for detailed documentation.
