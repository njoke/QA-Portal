# QA Automation Demo Site

A comprehensive Node.js/Express web application specifically designed for QA automation testing practice and training with Playwright and Cypress.

## 🎯 Features

This demo site includes all the testing challenges you requested:

### ✅ Core Testing Scenarios
- **Forms**: Various input types, validations, and submissions
- **AJAX/Async Operations**: Dynamic content loading, delays, and async operations
- **Data Tables**: Sortable, filterable tables with dynamic data
- **Iframes**: Single, nested, and multiple iframes with interactions
- **JavaScript Alerts**: Alerts, confirms, prompts, and custom modals
- **Drag and Drop**: Interactive drag and drop elements and sortable lists
- **Multiple Windows/Tabs**: Window handling and inter-window communication

### 🎪 Advanced Testing Challenges
- **Dynamic IDs**: Elements with changing IDs
- **Hidden Elements**: Elements that need to be revealed
- **Slow Loading Elements**: Elements with delays
- **Disappearing Elements**: Flash messages and temporary content
- **Shadow DOM**: Elements inside Shadow DOM
- **Overlapping Elements**: Handling element overlap
- **Stale Elements**: DOM elements that get recreated
- **Infinite Scroll**: Dynamic content loading on scroll
- **Context Menus**: Right-click custom menus
- **File Upload**: Single and multiple file uploads with drag-and-drop
- **Canvas**: Interactive canvas element
- **Chained Promises**: Sequential async operations

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## 🚀 Installation

1. **Extract the project** (if you received a zip file) or navigate to the project directory:
```bash
cd qa-demo-site
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the server**:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

4. **Access the application**:
Open your browser and go to: `http://localhost:3000`

## 🔐 Test Credentials

Use these credentials for login testing:

- **Username**: `testuser` | **Password**: `password123`
- **Username**: `admin` | **Password**: `admin123`

## 📁 Project Structure

```
qa-demo-site/
├── server.js                 # Main Express server
├── package.json             # Project dependencies
├── views/                   # EJS templates
│   ├── index.ejs           # Home page
│   ├── login.ejs           # Login page
│   ├── dashboard.ejs       # Dashboard
│   ├── forms.ejs           # Forms testing
│   ├── ajax.ejs            # AJAX operations
│   ├── tables.ejs          # Data tables
│   ├── iframes.ejs         # Iframe testing
│   ├── alerts.ejs          # Alerts and dialogs
│   ├── drag-drop.ejs       # Drag and drop
│   ├── windows.ejs         # Multiple windows
│   ├── challenges.ejs      # Advanced challenges
│   ├── file-upload.ejs     # File uploads
│   └── partials/           # Reusable components
├── public/                  # Static assets
│   ├── css/
│   │   └── styles.css      # Main stylesheet
│   └── js/
│       ├── main.js         # Common JavaScript
│       ├── forms.js
│       ├── ajax.js
│       ├── tables.js
│       ├── iframes.js
│       ├── alerts.js
│       ├── dragdrop.js
│       ├── windows.js
│       ├── challenges.js
│       └── file-upload.js
└── uploads/                 # File upload directory
```

## 🧪 Testing with Playwright

### Example Playwright Test

```javascript
import { test, expect } from '@playwright/test';

test('login with valid credentials', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  
  await page.getByTestId('username-input').fill('testuser');
  await page.getByTestId('password-input').fill('password123');
  await page.getByTestId('login-button').click();
  
  await expect(page).toHaveURL(/.*dashboard/);
  await expect(page.getByTestId('dashboard-title')).toBeVisible();
});

test('handle JavaScript alert', async ({ page }) => {
  await page.goto('http://localhost:3000/alerts');
  
  page.once('dialog', dialog => {
    expect(dialog.message()).toBe('This is a simple JavaScript alert!');
    dialog.accept();
  });
  
  await page.getByTestId('alert-button').click();
});

test('drag and drop', async ({ page }) => {
  await page.goto('http://localhost:3000/drag-drop');
  
  const source = page.getByTestId('draggable-1');
  const target = page.getByTestId('drag-target');
  
  await source.dragTo(target);
});

test('interact with iframe', async ({ page }) => {
  await page.goto('http://localhost:3000/iframes');
  
  const iframe = page.frameLocator('[data-testid="simple-iframe"]');
  await iframe.getByTestId('iframe-input').fill('Test input');
  await iframe.getByTestId('iframe-button').click();
});
```

## 🧪 Testing with Cypress

### Example Cypress Test

```javascript
describe('QA Demo Site Tests', () => {
  
  it('should login successfully', () => {
    cy.visit('http://localhost:3000/login');
    
    cy.get('[data-testid="username-input"]').type('testuser');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-button"]').click();
    
    cy.url().should('include', '/dashboard');
    cy.get('[data-testid="dashboard-title"]').should('be.visible');
  });
  
  it('should handle AJAX request', () => {
    cy.visit('http://localhost:3000/ajax');
    
    cy.get('[data-testid="load-products-btn"]').click();
    cy.get('[data-testid="loading-indicator"]').should('be.visible');
    cy.get('[data-testid="products-container"]').should('be.visible');
    cy.get('[data-testid="product-1"]').should('exist');
  });
  
  it('should sort table', () => {
    cy.visit('http://localhost:3000/tables');
    
    cy.get('[data-testid="header-name"]').click();
    cy.get('[data-testid="table-body"] tr').first()
      .should('contain', 'Desk Chair');
  });
  
  it('should handle multiple windows', () => {
    cy.visit('http://localhost:3000/windows');
    
    cy.window().then((win) => {
      cy.stub(win, 'open').as('windowOpen');
    });
    
    cy.get('[data-testid="new-window-button"]').click();
    cy.get('@windowOpen').should('be.called');
  });
});
```

## 🎯 Testing Best Practices

### Using data-testid Attributes

Every interactive element has a `data-testid` attribute for reliable test selection:

```javascript
// Good - using data-testid
await page.getByTestId('login-button').click();

// Avoid - brittle selectors
await page.click('button.btn.btn-primary:nth-child(2)');
```

### Waiting for Elements

The site includes various async scenarios:

```javascript
// Wait for element to be visible
await page.waitForSelector('[data-testid="delayed-content"]');

// Wait for API response
await page.waitForResponse(resp => 
  resp.url().includes('/api/products') && resp.status() === 200
);
```

### Handling Dynamic IDs

Use data-testid or other stable attributes:

```javascript
// Dynamic ID element
const element = await page.locator('[data-testid="dynamic-container"] > div').first();
```

## 📚 Page Reference

| Page | URL | Key Features |
|------|-----|-------------|
| Home | `/` | Overview of all features |
| Login | `/login` | Authentication testing |
| Forms | `/forms` | All input types, validation |
| AJAX | `/ajax` | Async operations, loading states |
| Tables | `/tables` | Sorting, filtering, dynamic rows |
| Iframes | `/iframes` | Single, nested, multiple iframes |
| Alerts | `/alerts` | JS alerts, confirms, prompts, modals |
| Drag & Drop | `/drag-drop` | Draggable elements, sortable lists |
| Windows | `/windows` | New windows, tabs, popups |
| Challenges | `/challenges` | 12 advanced testing scenarios |

## 🛠 API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `POST /upload` - Upload file
- `POST /forms/submit` - Submit form data

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is taken, set a different port:
```bash
PORT=3001 npm start
```

### Dependencies Not Installing
Clear npm cache and try again:
```bash
npm cache clean --force
npm install
```

### File Upload Not Working
Ensure the `uploads/` directory exists:
```bash
mkdir -p uploads
```

## 📝 Training Exercises

### Beginner Level
1. Write tests for the login page
2. Test form validation
3. Verify table sorting works

### Intermediate Level
1. Handle AJAX operations with loading states
2. Interact with iframes
3. Test drag and drop functionality
4. Handle JavaScript alerts

### Advanced Level
1. Work with dynamic IDs
2. Handle stale element references
3. Test infinite scroll
4. Work with Shadow DOM
5. Test chained promises

## 🤝 Contributing

This is a demo application for testing purposes. Feel free to modify and extend it for your team's needs.

## 📄 License

MIT

## 🎓 Resources

- [Playwright Documentation](https://playwright.dev)
- [Cypress Documentation](https://www.cypress.io)
- [Express.js Documentation](https://expressjs.com)

## 💬 Support

For questions or issues, please contact your QA team lead or create an issue in your project repository.

---

**Happy Testing! 🚀**
