// Dynamic Content page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const generateTextBtn = document.getElementById('generateTextBtn');
    const toggleVisibility = document.getElementById('toggleVisibility');
    const replaceContent = document.getElementById('replaceContent');
    const addElement = document.getElementById('addElement');
    const removeElement = document.getElementById('removeElement');
    
    // Random Text Generator
    if (generateTextBtn) {
        generateTextBtn.addEventListener('click', function() {
            const texts = [
                'The quick brown fox jumps over the lazy dog.',
                'Testing is an essential part of software development.',
                'Automation helps improve efficiency and accuracy.',
                'Quality assurance ensures product reliability.',
                'Playwright and Cypress are powerful testing tools.'
            ];
            const randomText = texts[Math.floor(Math.random() * texts.length)];
            const randomNumber = Math.floor(Math.random() * 1000);
            
            document.getElementById('randomText').innerHTML = `
                <p>${randomText}</p>
                <p><strong>Random Number:</strong> ${randomNumber}</p>
                <p><strong>Generated at:</strong> ${new Date().toLocaleTimeString()}</p>
            `;
        });
    }
    
    // Toggle Visibility
    if (toggleVisibility) {
        toggleVisibility.addEventListener('click', function() {
            const element = document.getElementById('toggleElement');
            if (element.style.display === 'none') {
                element.style.display = 'block';
                this.textContent = 'Hide Element';
            } else {
                element.style.display = 'none';
                this.textContent = 'Show Element';
            }
        });
    }
    
    // Replace Content
    if (replaceContent) {
        let isOriginal = true;
        replaceContent.addEventListener('click', function() {
            const element = document.getElementById('replaceableContent');
            if (isOriginal) {
                element.innerHTML = `
                    <h3>New Content!</h3>
                    <p>This content has been dynamically replaced.</p>
                    <p>Timestamp: ${Date.now()}</p>
                `;
                this.textContent = 'Restore Original';
            } else {
                element.textContent = 'Original Content';
                this.textContent = 'Replace Content';
            }
            isOriginal = !isOriginal;
        });
    }
    
    // Add/Remove Elements
    let elementCount = 0;
    
    if (addElement) {
        addElement.addEventListener('click', function() {
            elementCount++;
            const newElement = document.createElement('div');
            newElement.className = 'dynamic-item';
            newElement.setAttribute('data-testid', `dynamic-item-${elementCount}`);
            newElement.innerHTML = `
                <strong>Element ${elementCount}</strong>
                <p>Created at: ${new Date().toLocaleTimeString()}</p>
            `;
            newElement.style.cssText = 'background: #f0f0f0; padding: 15px; margin: 10px 0; border-radius: 4px;';
            document.getElementById('elementsContainer').appendChild(newElement);
        });
    }
    
    if (removeElement) {
        removeElement.addEventListener('click', function() {
            const container = document.getElementById('elementsContainer');
            const items = container.querySelectorAll('.dynamic-item');
            if (items.length > 0) {
                items[items.length - 1].remove();
            }
        });
    }
});
