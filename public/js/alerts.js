// Alerts page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Simple Alert
    const alertButton = document.getElementById('alertButton');
    if (alertButton) {
        alertButton.addEventListener('click', function() {
            alert('This is a simple JavaScript alert!');
            document.getElementById('alertResult').innerHTML = 
                '<div class="alert alert-success">Alert was displayed</div>';
        });
    }

    // Confirm Dialog
    const confirmButton = document.getElementById('confirmButton');
    if (confirmButton) {
        confirmButton.addEventListener('click', function() {
            const result = confirm('Do you want to proceed?');
            const resultDiv = document.getElementById('confirmResult');
            if (result) {
                resultDiv.innerHTML = '<div class="alert alert-success">You clicked OK!</div>';
            } else {
                resultDiv.innerHTML = '<div class="alert alert-info">You clicked Cancel!</div>';
            }
        });
    }

    // Prompt Dialog
    const promptButton = document.getElementById('promptButton');
    if (promptButton) {
        promptButton.addEventListener('click', function() {
            const name = prompt('What is your name?', 'Test User');
            const resultDiv = document.getElementById('promptResult');
            if (name !== null) {
                resultDiv.innerHTML = 
                    `<div class="alert alert-success">Hello, ${name || 'Anonymous'}!</div>`;
            } else {
                resultDiv.innerHTML = '<div class="alert alert-info">Prompt was cancelled</div>';
            }
        });
    }

    // Delayed Alert
    const delayedAlertButton = document.getElementById('delayedAlertButton');
    if (delayedAlertButton) {
        delayedAlertButton.addEventListener('click', function() {
            const resultDiv = document.getElementById('delayedAlertResult');
            resultDiv.innerHTML = '<div class="alert alert-info">Alert will appear in 3 seconds...</div>';
            
            setTimeout(function() {
                alert('This is a delayed alert after 3 seconds!');
                resultDiv.innerHTML = '<div class="alert alert-success">Delayed alert displayed</div>';
            }, 3000);
        });
    }

    // Multiple Alerts
    const multipleAlertsButton = document.getElementById('multipleAlertsButton');
    if (multipleAlertsButton) {
        multipleAlertsButton.addEventListener('click', function() {
            alert('First alert');
            alert('Second alert');
            alert('Third alert');
            document.getElementById('multipleAlertsResult').innerHTML = 
                '<div class="alert alert-success">Three alerts were displayed in sequence</div>';
        });
    }

    // Custom Modal
    const modalButton = document.getElementById('modalButton');
    const customModal = document.getElementById('customModal');
    const closeBtn = document.querySelector('.close');
    const modalSubmit = document.querySelector('[data-testid="modal-submit"]');
    const modalCancel = document.querySelector('[data-testid="modal-cancel"]');

    if (modalButton && customModal) {
        modalButton.addEventListener('click', function() {
            customModal.style.display = 'flex';
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                customModal.style.display = 'none';
            });
        }

        if (modalSubmit) {
            modalSubmit.addEventListener('click', function() {
                const input = document.getElementById('modalInput').value;
                document.getElementById('modalResult').innerHTML = 
                    `<div class="alert alert-success">Submitted: ${input || 'empty'}</div>`;
            });
        }

        if (modalCancel) {
            modalCancel.addEventListener('click', function() {
                customModal.style.display = 'none';
            });
        }

        window.addEventListener('click', function(event) {
            if (event.target === customModal) {
                customModal.style.display = 'none';
            }
        });
    }
});
