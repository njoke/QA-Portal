// File Upload page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Single File Upload
    const singleUploadForm = document.getElementById('singleUploadForm');
    const singleFileInput = document.getElementById('singleFile');
    
    if (singleFileInput) {
        singleFileInput.addEventListener('change', function() {
            const fileName = document.getElementById('singleFileName');
            if (this.files.length > 0) {
                fileName.textContent = `Selected: ${this.files[0].name}`;
            } else {
                fileName.textContent = '';
            }
        });
    }
    
    if (singleUploadForm) {
        singleUploadForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData();
            const fileInput = document.getElementById('singleFile');
            
            if (fileInput.files.length === 0) {
                alert('Please select a file');
                return;
            }
            
            formData.append('file', fileInput.files[0]);
            
            const resultDiv = document.getElementById('singleUploadResult');
            resultDiv.innerHTML = '<div class="loading">Uploading...</div>';
            
            try {
                const response = await fetch('/upload', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (result.success) {
                    resultDiv.innerHTML = `
                        <div class="alert alert-success">
                            <strong>File uploaded successfully!</strong><br>
                            Filename: ${result.filename}<br>
                            Size: ${formatFileSize(result.size)}
                        </div>
                    `;
                } else {
                    resultDiv.innerHTML = `<div class="alert alert-error">${result.message}</div>`;
                }
            } catch (error) {
                resultDiv.innerHTML = `<div class="alert alert-error">Upload failed: ${error.message}</div>`;
            }
        });
    }
    
    // Multiple Files Upload
    const multipleFilesInput = document.getElementById('multipleFiles');
    
    if (multipleFilesInput) {
        multipleFilesInput.addEventListener('change', function() {
            const fileNamesDiv = document.getElementById('multipleFileNames');
            if (this.files.length > 0) {
                let html = '<ul>';
                Array.from(this.files).forEach(file => {
                    html += `<li>${file.name} (${formatFileSize(file.size)})</li>`;
                });
                html += '</ul>';
                fileNamesDiv.innerHTML = html;
            } else {
                fileNamesDiv.innerHTML = '';
            }
        });
    }
    
    // Drag and Drop Upload Zone
    const dropZone = document.getElementById('dropZone');
    const dropInput = document.getElementById('dropInput');
    const droppedFiles = document.getElementById('droppedFiles');
    
    if (dropZone && dropInput) {
        dropZone.addEventListener('click', () => dropInput.click());
        
        dropZone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '#e7f5ff';
            this.style.borderColor = '#667eea';
        });
        
        dropZone.addEventListener('dragleave', function() {
            this.style.backgroundColor = '';
            this.style.borderColor = '#ddd';
        });
        
        dropZone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '';
            this.style.borderColor = '#ddd';
            
            const files = e.dataTransfer.files;
            displayDroppedFiles(files);
        });
        
        dropInput.addEventListener('change', function() {
            displayDroppedFiles(this.files);
        });
    }
    
    function displayDroppedFiles(files) {
        droppedFiles.innerHTML = '<h3>Dropped Files:</h3>';
        Array.from(files).forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.setAttribute('data-testid', `dropped-file-${index}`);
            fileItem.innerHTML = `
                <strong>${file.name}</strong><br>
                Size: ${formatFileSize(file.size)}<br>
                Type: ${file.type || 'unknown'}
            `;
            fileItem.style.cssText = 'background: #f8f9fa; padding: 10px; margin: 10px 0; border-radius: 4px;';
            droppedFiles.appendChild(fileItem);
        });
    }
    
    // Image Only Upload with Preview
    const imageOnlyInput = document.getElementById('imageOnly');
    const imagePreview = document.getElementById('imagePreview');
    
    if (imageOnlyInput) {
        imageOnlyInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                const file = this.files[0];
                
                if (!file.type.startsWith('image/')) {
                    imagePreview.innerHTML = '<div class="alert alert-error">Please select an image file</div>';
                    return;
                }
                
                const reader = new FileReader();
                reader.onload = function(e) {
                    imagePreview.innerHTML = `
                        <h3>Image Preview:</h3>
                        <img src="${e.target.result}" alt="Preview" style="max-width: 100%; height: auto; border-radius: 4px;">
                        <p>${file.name} (${formatFileSize(file.size)})</p>
                    `;
                };
                reader.readAsDataURL(file);
            }
        });
    }
});

function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
}
