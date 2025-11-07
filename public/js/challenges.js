// Challenges page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Challenge 1: Dynamic IDs
    setupDynamicIds();
    
    // Challenge 2: Hidden Elements
    setupHiddenElements();
    
    // Challenge 3: Slow Loading
    setupSlowLoading();
    
    // Challenge 4: Disappearing Element
    setupDisappearingElement();
    
    // Challenge 5: Shadow DOM
    setupShadowDOM();
    
    // Challenge 6: Overlapping Elements
    setupOverlappingElements();
    
    // Challenge 7: Stale Elements
    setupStaleElements();
    
    // Challenge 8: Infinite Scroll
    setupInfiniteScroll();
    
    // Challenge 9: Context Menu
    setupContextMenu();
    
    // Challenge 10: File Download
    setupFileDownload();
    
    // Challenge 11: Canvas
    setupCanvas();
    
    // Challenge 12: Chained Promises
    setupChainedPromises();
});

function setupDynamicIds() {
    const generateBtn = document.getElementById('generateDynamicBtn');
    const container = document.getElementById('dynamicContainer');
    
    if (generateBtn) {
        generateBtn.addEventListener('click', function() {
            const randomId = 'element-' + Math.random().toString(36).substr(2, 9);
            const newElement = document.createElement('div');
            newElement.id = randomId;
            newElement.className = 'dynamic-element';
            newElement.innerHTML = `
                <p>Dynamic Element with ID: <code>${randomId}</code></p>
                <button onclick="alert('Clicked ${randomId}')">Click Me</button>
            `;
            newElement.style.cssText = 'background: #f0f0f0; padding: 15px; margin: 10px 0; border-radius: 4px;';
            container.appendChild(newElement);
        });
    }
}

function setupHiddenElements() {
    const showBtn = document.getElementById('showHiddenBtn');
    const hiddenElement = document.getElementById('hiddenElement');
    
    if (showBtn && hiddenElement) {
        showBtn.addEventListener('click', function() {
            hiddenElement.style.display = 'block';
            this.textContent = 'Hide Element';
            this.onclick = function() {
                hiddenElement.style.display = 'none';
                this.textContent = 'Show Hidden Element';
                setupHiddenElements();
            };
        });
    }
}

function setupSlowLoading() {
    const loadBtn = document.getElementById('loadSlowBtn');
    const container = document.getElementById('slowContainer');
    const spinner = document.getElementById('loadingSpinner');
    
    if (loadBtn) {
        loadBtn.addEventListener('click', async function() {
            this.disabled = true;
            spinner.style.display = 'block';
            
            await new Promise(resolve => setTimeout(resolve, 5000));
            
            spinner.style.display = 'none';
            const slowElement = document.createElement('div');
            slowElement.setAttribute('data-testid', 'slow-element');
            slowElement.innerHTML = '<div class="alert alert-success">Element loaded after 5 seconds! 🎉</div>';
            container.appendChild(slowElement);
            this.disabled = false;
        });
    }
}

function setupDisappearingElement() {
    const flashBtn = document.getElementById('flashBtn');
    const flashMessage = document.getElementById('flashMessage');
    
    if (flashBtn && flashMessage) {
        flashBtn.addEventListener('click', function() {
            flashMessage.style.display = 'block';
            setTimeout(() => {
                flashMessage.style.display = 'none';
            }, 2000);
        });
    }
}

function setupShadowDOM() {
    const shadowHost = document.getElementById('shadowHost');
    if (shadowHost && !shadowHost.shadowRoot) {
        const shadowRoot = shadowHost.attachShadow({ mode: 'open' });
        shadowRoot.innerHTML = `
            <style>
                .shadow-content {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 20px;
                    border-radius: 8px;
                }
                button {
                    background: white;
                    color: #667eea;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 4px;
                    cursor: pointer;
                }
            </style>
            <div class="shadow-content">
                <h3>Content in Shadow DOM</h3>
                <p data-testid="shadow-text">This content is inside a Shadow DOM</p>
                <button data-testid="shadow-button">Shadow Button</button>
            </div>
        `;
        
        const shadowButton = shadowRoot.querySelector('button');
        shadowButton.addEventListener('click', () => alert('Shadow button clicked!'));
    }
}

function setupOverlappingElements() {
    const removeBtn = document.getElementById('removeOverlayBtn');
    const overlay = document.getElementById('overlay');
    const backBtn = document.getElementById('backBtn');
    const result = document.getElementById('overlapResult');
    
    if (removeBtn && overlay) {
        removeBtn.addEventListener('click', function() {
            overlay.style.display = 'none';
            result.innerHTML = '<div class="alert alert-success">Overlay removed!</div>';
        });
    }
    
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            result.innerHTML = '<div class="alert alert-success">Background button clicked!</div>';
        });
    }
}

function setupStaleElements() {
    const recreateBtn = document.getElementById('recreateBtn');
    const container = document.getElementById('staleContainer');
    
    if (recreateBtn) {
        recreateBtn.addEventListener('click', function() {
            const oldElement = container.querySelector('#staleElement');
            if (oldElement) {
                oldElement.remove();
            }
            
            const newElement = document.createElement('div');
            newElement.id = 'staleElement';
            newElement.setAttribute('data-testid', 'stale-element');
            newElement.innerHTML = `
                <input type="text" data-testid="stale-input" placeholder="New element created..." value="Recreated ${Date.now()}">
                <button data-testid="stale-button" onclick="alert('New element clicked!')">Click Me</button>
            `;
            container.appendChild(newElement);
        });
    }
}

function setupInfiniteScroll() {
    const scrollContainer = document.getElementById('scrollContainer');
    const scrollContent = document.getElementById('scrollContent');
    const scrollLoader = document.getElementById('scrollLoader');
    let itemCount = 0;
    let isLoading = false;
    
    // Initial items
    for (let i = 0; i < 20; i++) {
        addScrollItem();
    }
    
    if (scrollContainer) {
        scrollContainer.addEventListener('scroll', function() {
            if (isLoading) return;
            
            const scrollHeight = this.scrollHeight;
            const scrollTop = this.scrollTop;
            const clientHeight = this.clientHeight;
            
            if (scrollTop + clientHeight >= scrollHeight - 10) {
                loadMoreItems();
            }
        });
    }
    
    function addScrollItem() {
        itemCount++;
        const item = document.createElement('div');
        item.className = 'scroll-item';
        item.setAttribute('data-testid', `scroll-item-${itemCount}`);
        item.textContent = `Item ${itemCount}`;
        item.style.cssText = 'padding: 15px; border-bottom: 1px solid #ddd;';
        scrollContent.appendChild(item);
    }
    
    function loadMoreItems() {
        isLoading = true;
        scrollLoader.style.display = 'block';
        
        setTimeout(() => {
            for (let i = 0; i < 10; i++) {
                addScrollItem();
            }
            scrollLoader.style.display = 'none';
            isLoading = false;
        }, 1000);
    }
}

function setupContextMenu() {
    const contextArea = document.getElementById('contextArea');
    const contextMenu = document.getElementById('contextMenu');
    const result = document.getElementById('contextResult');
    
    if (contextArea && contextMenu) {
        contextArea.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            contextMenu.style.display = 'block';
            contextMenu.style.left = e.pageX + 'px';
            contextMenu.style.top = e.pageY + 'px';
        });
        
        document.addEventListener('click', function() {
            contextMenu.style.display = 'none';
        });
        
        const items = contextMenu.querySelectorAll('.context-item');
        items.forEach(item => {
            item.addEventListener('click', function() {
                result.innerHTML = `<div class="alert alert-success">Selected: ${this.textContent}</div>`;
            });
        });
    }
}

function setupFileDownload() {
    const downloadBtn = document.getElementById('downloadBtn');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            const content = 'This is a sample file for testing downloads.\nGenerated at: ' + new Date().toISOString();
            const blob = new Blob([content], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = 'sample-file.txt';
            a.click();
            
            URL.revokeObjectURL(url);
        });
    }
}

function setupCanvas() {
    const canvas = document.getElementById('drawCanvas');
    const clearBtn = document.getElementById('clearCanvas');
    
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let isDrawing = false;
        
        canvas.addEventListener('mousedown', function(e) {
            isDrawing = true;
            const rect = canvas.getBoundingClientRect();
            ctx.beginPath();
            ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
        });
        
        canvas.addEventListener('mousemove', function(e) {
            if (!isDrawing) return;
            const rect = canvas.getBoundingClientRect();
            ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
            ctx.stroke();
        });
        
        canvas.addEventListener('mouseup', function() {
            isDrawing = false;
        });
        
        if (clearBtn) {
            clearBtn.addEventListener('click', function() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            });
        }
        
        // Draw welcome text
        ctx.font = '20px Arial';
        ctx.fillText('Draw here with your mouse!', 50, 100);
    }
}

function setupChainedPromises() {
    const chainedBtn = document.getElementById('chainedBtn');
    
    if (chainedBtn) {
        chainedBtn.addEventListener('click', async function() {
            this.disabled = true;
            
            const step1 = document.getElementById('step1');
            const step2 = document.getElementById('step2');
            const step3 = document.getElementById('step3');
            const finalResult = document.getElementById('finalResult');
            
            step1.textContent = 'Step 1: Processing...';
            await new Promise(resolve => setTimeout(resolve, 1500));
            step1.textContent = 'Step 1: ✓ Complete';
            step1.style.color = 'green';
            
            step2.textContent = 'Step 2: Processing...';
            await new Promise(resolve => setTimeout(resolve, 1500));
            step2.textContent = 'Step 2: ✓ Complete';
            step2.style.color = 'green';
            
            step3.textContent = 'Step 3: Processing...';
            await new Promise(resolve => setTimeout(resolve, 1500));
            step3.textContent = 'Step 3: ✓ Complete';
            step3.style.color = 'green';
            
            finalResult.textContent = 'Final: ✓ All operations completed successfully!';
            finalResult.style.color = 'green';
            finalResult.style.fontWeight = 'bold';
            
            this.disabled = false;
        });
    }
}
