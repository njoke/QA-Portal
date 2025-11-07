// Main JavaScript file for common functionality

// Toggle mobile menu
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Utility function to show messages
function showMessage(elementId, message, type = 'success') {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
        element.style.display = 'block';
    }
}

// Utility function to clear messages
function clearMessage(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '';
        element.style.display = 'none';
    }
}

// Generate random ID
function generateRandomId(prefix = 'id') {
    return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

// Format currency
function formatCurrency(amount) {
    return `$${parseFloat(amount).toFixed(2)}`;
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if element is visible
function isElementVisible(element) {
    return element.offsetWidth > 0 && element.offsetHeight > 0;
}

// Wait for element to appear
function waitForElement(selector, timeout = 5000) {
    return new Promise((resolve, reject) => {
        const element = document.querySelector(selector);
        if (element) {
            resolve(element);
            return;
        }

        const observer = new MutationObserver((mutations) => {
            const element = document.querySelector(selector);
            if (element) {
                observer.disconnect();
                resolve(element);
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        setTimeout(() => {
            observer.disconnect();
            reject(new Error(`Element ${selector} not found within ${timeout}ms`));
        }, timeout);
    });
}

// Simulate async operation
function simulateAsyncOperation(duration = 1000) {
    return new Promise(resolve => setTimeout(resolve, duration));
}

// Log to console (helpful for debugging tests)
function logTestInfo(message, data = null) {
    console.log(`[TEST INFO] ${message}`, data || '');
}

// Initialize common functionality on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add data-testid to dynamically generated elements
    const addTestIds = () => {
        const elements = document.querySelectorAll('[id]:not([data-testid])');
        elements.forEach(el => {
            if (!el.dataset.testid && el.id) {
                el.dataset.testid = el.id;
            }
        });
    };
    
    addTestIds();
    
    // Re-run when DOM changes
    const observer = new MutationObserver(addTestIds);
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showMessage,
        clearMessage,
        generateRandomId,
        formatCurrency,
        debounce,
        isElementVisible,
        waitForElement,
        simulateAsyncOperation,
        logTestInfo
    };
}
