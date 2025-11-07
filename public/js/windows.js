// Windows page JavaScript

let childWindows = [];

document.addEventListener('DOMContentLoaded', function() {
    updateWindowInfo();
    
    // New Tab
    const newTabButton = document.getElementById('newTabButton');
    if (newTabButton) {
        newTabButton.addEventListener('click', function() {
            const newWindow = window.open('/new-window', '_blank');
            childWindows.push(newWindow);
            document.getElementById('newTabResult').innerHTML = 
                '<div class="alert alert-success">New tab opened!</div>';
        });
    }
    
    // New Window
    const newWindowButton = document.getElementById('newWindowButton');
    if (newWindowButton) {
        newWindowButton.addEventListener('click', function() {
            const newWindow = window.open('/new-window', 'newWindow', 'width=600,height=400');
            childWindows.push(newWindow);
            document.getElementById('newWindowResult').innerHTML = 
                '<div class="alert alert-success">New window opened!</div>';
        });
    }
    
    // Multiple Windows
    const multipleWindowsButton = document.getElementById('multipleWindowsButton');
    if (multipleWindowsButton) {
        multipleWindowsButton.addEventListener('click', function() {
            for (let i = 1; i <= 3; i++) {
                const newWindow = window.open('/new-window', `window${i}`, `width=400,height=300,left=${i*50},top=${i*50}`);
                childWindows.push(newWindow);
            }
            document.getElementById('multipleWindowsResult').innerHTML = 
                '<div class="alert alert-success">Opened 3 windows!</div>';
        });
    }
    
    // Custom Window
    const customWindowButton = document.getElementById('customWindowButton');
    if (customWindowButton) {
        customWindowButton.addEventListener('click', function() {
            const width = document.getElementById('windowWidth').value || 600;
            const height = document.getElementById('windowHeight').value || 400;
            const newWindow = window.open('/new-window', 'customWindow', `width=${width},height=${height}`);
            childWindows.push(newWindow);
        });
    }
    
    // Window with Message
    const messageWindowButton = document.getElementById('messageWindowButton');
    if (messageWindowButton) {
        messageWindowButton.addEventListener('click', function() {
            const message = document.getElementById('messageInput').value || 'Hello!';
            const newWindow = window.open(`/new-window?message=${encodeURIComponent(message)}`, 'messageWindow', 'width=500,height=400');
            childWindows.push(newWindow);
            
            document.getElementById('messageWindowResult').innerHTML = 
                `<div class="alert alert-success">Window opened with message: ${message}</div>`;
        });
    }
    
    // Close All
    const closeAllButton = document.getElementById('closeAllButton');
    if (closeAllButton) {
        closeAllButton.addEventListener('click', function() {
            let closedCount = 0;
            childWindows.forEach(win => {
                if (win && !win.closed) {
                    win.close();
                    closedCount++;
                }
            });
            childWindows = [];
            
            document.getElementById('closeAllResult').innerHTML = 
                `<div class="alert alert-success">Closed ${closedCount} window(s)</div>`;
        });
    }
    
    // Refresh Info
    const refreshInfoButton = document.getElementById('refreshInfoButton');
    if (refreshInfoButton) {
        refreshInfoButton.addEventListener('click', updateWindowInfo);
    }
    
    // Listen for messages from child windows
    window.addEventListener('message', function(event) {
        console.log('Received message from child window:', event.data);
        alert(`Message from child window: ${event.data}`);
    });
});

function updateWindowInfo() {
    document.getElementById('windowName').textContent = window.name || '(unnamed)';
    document.getElementById('screenWidth').textContent = screen.width + 'px';
    document.getElementById('screenHeight').textContent = screen.height + 'px';
    document.getElementById('innerWidth').textContent = window.innerWidth + 'px';
    document.getElementById('innerHeight').textContent = window.innerHeight + 'px';
}
