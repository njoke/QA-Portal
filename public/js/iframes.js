// Iframes page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const loadIframeBtn = document.getElementById('loadIframeBtn');
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    
    // Load iframe dynamically
    if (loadIframeBtn) {
        loadIframeBtn.addEventListener('click', function() {
            const url = document.getElementById('iframeUrl').value;
            const iframe = document.getElementById('dynamicIframe');
            
            if (url) {
                iframe.src = url;
            } else {
                alert('Please enter a URL');
            }
        });
    }
    
    // Send message to iframe
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', function() {
            const iframe = document.getElementById('simpleIframe');
            const messageResponse = document.getElementById('messageResponse');
            
            if (iframe && iframe.contentWindow) {
                const message = 'Hello from parent window! ' + new Date().toLocaleTimeString();
                iframe.contentWindow.postMessage(message, '*');
                messageResponse.innerHTML = `<div class="alert alert-success">Message sent: ${message}</div>`;
            }
        });
    }
    
    // Listen for messages from iframes
    window.addEventListener('message', function(event) {
        console.log('Received message from iframe:', event.data);
        const messageResponse = document.getElementById('messageResponse');
        if (messageResponse) {
            messageResponse.innerHTML += `<div class="alert alert-info">Response: ${event.data}</div>`;
        }
    });
});
