// AJAX page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const loadProductsBtn = document.getElementById('loadProductsBtn');
    const getProductBtn = document.getElementById('getProductBtn');
    const addProductForm = document.getElementById('addProductForm');
    const loadDelayedContent = document.getElementById('loadDelayedContent');
    const startCounter = document.getElementById('startCounter');
    const stopCounter = document.getElementById('stopCounter');
    
    let counterInterval = null;
    let counterValue = 0;

    // Load all products
    if (loadProductsBtn) {
        loadProductsBtn.addEventListener('click', async function() {
            const container = document.getElementById('productsContainer');
            const loading = document.getElementById('loadingIndicator');
            
            loading.style.display = 'block';
            container.innerHTML = '';
            
            try {
                const response = await fetch('/api/products');
                const data = await response.json();
                
                // Simulate loading time
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                loading.style.display = 'none';
                
                if (data.success) {
                    let html = '<div class="product-grid">';
                    data.products.forEach(product => {
                        html += `
                            <div class="product-card" data-testid="product-${product.id}">
                                <h3>${product.name}</h3>
                                <p class="price">$${product.price.toFixed(2)}</p>
                                <p class="stock">Stock: ${product.stock}</p>
                                <p class="category">${product.category}</p>
                            </div>
                        `;
                    });
                    html += '</div>';
                    container.innerHTML = html;
                }
            } catch (error) {
                loading.style.display = 'none';
                container.innerHTML = `<div class="alert alert-error">Error: ${error.message}</div>`;
            }
        });
    }

    // Get single product
    if (getProductBtn) {
        getProductBtn.addEventListener('click', async function() {
            const productId = document.getElementById('productId').value;
            const container = document.getElementById('singleProductContainer');
            
            if (!productId) {
                container.innerHTML = '<div class="alert alert-error">Please enter a product ID</div>';
                return;
            }
            
            container.innerHTML = '<div class="loading">Loading...</div>';
            
            try {
                const response = await fetch(`/api/products/${productId}`);
                const data = await response.json();
                
                if (data.success) {
                    container.innerHTML = `
                        <div class="product-detail" data-testid="product-detail">
                            <h3>${data.product.name}</h3>
                            <p><strong>Price:</strong> $${data.product.price.toFixed(2)}</p>
                            <p><strong>Stock:</strong> ${data.product.stock}</p>
                            <p><strong>Category:</strong> ${data.product.category}</p>
                        </div>
                    `;
                } else {
                    container.innerHTML = `<div class="alert alert-error">${data.message}</div>`;
                }
            } catch (error) {
                container.innerHTML = `<div class="alert alert-error">Error: ${error.message}</div>`;
            }
        });
    }

    // Add new product
    if (addProductForm) {
        addProductForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const resultDiv = document.getElementById('addProductResult');
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Convert numeric fields
            data.price = parseFloat(data.price);
            data.stock = parseInt(data.stock);
            
            resultDiv.innerHTML = '<div class="loading">Adding product...</div>';
            
            try {
                const response = await fetch('/api/products', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    resultDiv.innerHTML = `
                        <div class="alert alert-success" data-testid="add-success">
                            Product added successfully!
                            <pre>${JSON.stringify(result.product, null, 2)}</pre>
                        </div>
                    `;
                    this.reset();
                } else {
                    resultDiv.innerHTML = `<div class="alert alert-error">Error adding product</div>`;
                }
            } catch (error) {
                resultDiv.innerHTML = `<div class="alert alert-error">Error: ${error.message}</div>`;
            }
        });
    }

    // Load delayed content
    if (loadDelayedContent) {
        loadDelayedContent.addEventListener('click', async function() {
            const container = document.getElementById('delayedContent');
            
            this.disabled = true;
            container.innerHTML = '<div class="loading">Loading content in 2 seconds...</div>';
            
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            container.innerHTML = `
                <div class="alert alert-success" data-testid="delayed-content-loaded">
                    Content loaded after 2 second delay! 🎉
                </div>
            `;
            this.disabled = false;
        });
    }

    // Counter functionality
    if (startCounter && stopCounter) {
        startCounter.addEventListener('click', function() {
            if (counterInterval) return;
            
            counterValue = 0;
            const valueSpan = document.getElementById('counterValue');
            
            counterInterval = setInterval(() => {
                counterValue++;
                valueSpan.textContent = counterValue;
            }, 1000);
            
            this.disabled = true;
            stopCounter.disabled = false;
        });
        
        stopCounter.addEventListener('click', function() {
            if (counterInterval) {
                clearInterval(counterInterval);
                counterInterval = null;
            }
            
            this.disabled = true;
            startCounter.disabled = false;
        });
    }
});

// Add CSS for product cards
const style = document.createElement('style');
style.textContent = `
    .product-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }
    .product-card {
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
    .product-card h3 {
        margin-bottom: 10px;
        color: #667eea;
    }
    .product-card .price {
        font-size: 1.5rem;
        font-weight: bold;
        color: #333;
    }
    .product-detail {
        background: white;
        padding: 20px;
        border-radius: 8px;
        margin-top: 15px;
    }
    .counter-display {
        font-size: 2rem;
        font-weight: bold;
        margin-top: 15px;
        padding: 20px;
        background: #f8f9fa;
        border-radius: 8px;
        text-align: center;
    }
`;
document.head.appendChild(style);
