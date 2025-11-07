// Drag and Drop page JavaScript

let dragCount = 0;

document.addEventListener('DOMContentLoaded', function() {
    // Simple drag and drop
    setupDragAndDrop();
    
    // Sortable list
    setupSortableList();
    
    // Multiple drop zones
    setupMultipleDropZones();
    
    // File upload zone
    setupFileUploadZone();
    
    // Drag counter
    setupDragCounter();
    
    // Reset button
    const resetButton = document.getElementById('resetButton');
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            location.reload();
        });
    }
});

function setupDragAndDrop() {
    const draggables = document.querySelectorAll('.drag-source .draggable');
    const dropTarget = document.querySelector('.drag-target');
    
    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', function(e) {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/html', this.innerHTML);
            e.dataTransfer.setData('id', this.dataset.id);
            this.classList.add('dragging');
        });
        
        draggable.addEventListener('dragend', function() {
            this.classList.remove('dragging');
        });
    });
    
    if (dropTarget) {
        dropTarget.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('drag-over');
        });
        
        dropTarget.addEventListener('dragleave', function() {
            this.classList.remove('drag-over');
        });
        
        dropTarget.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            
            const id = e.dataTransfer.getData('id');
            const content = e.dataTransfer.getData('text/html');
            
            const newItem = document.createElement('div');
            newItem.className = 'draggable';
            newItem.innerHTML = content;
            newItem.dataset.testid = `dropped-${id}`;
            this.appendChild(newItem);
        });
    }
}

function setupSortableList() {
    const sortableList = document.getElementById('sortableList');
    if (!sortableList) return;
    
    const items = sortableList.querySelectorAll('.sortable-item');
    let draggedItem = null;
    
    items.forEach(item => {
        item.addEventListener('dragstart', function(e) {
            draggedItem = this;
            setTimeout(() => this.classList.add('dragging'), 0);
        });
        
        item.addEventListener('dragend', function() {
            this.classList.remove('dragging');
            draggedItem = null;
        });
        
        item.addEventListener('dragover', function(e) {
            e.preventDefault();
            const afterElement = getDragAfterElement(sortableList, e.clientY);
            if (afterElement == null) {
                sortableList.appendChild(draggedItem);
            } else {
                sortableList.insertBefore(draggedItem, afterElement);
            }
        });
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.sortable-item:not(.dragging)')];
    
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function setupMultipleDropZones() {
    const coloredItems = document.querySelectorAll('.draggable.colored');
    const dropZones = document.querySelectorAll('.drop-zone');
    
    coloredItems.forEach(item => {
        item.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('color', this.dataset.color);
            e.dataTransfer.setData('html', this.outerHTML);
        });
    });
    
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '#d0ebff';
        });
        
        zone.addEventListener('dragleave', function() {
            this.style.backgroundColor = '';
        });
        
        zone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '';
            
            const html = e.dataTransfer.getData('html');
            const dropHint = this.querySelector('.drop-hint');
            if (dropHint) dropHint.remove();
            
            this.insertAdjacentHTML('beforeend', html);
        });
    });
}

function setupFileUploadZone() {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const fileList = document.getElementById('fileList');
    
    if (uploadZone && fileInput) {
        uploadZone.addEventListener('click', () => fileInput.click());
        
        uploadZone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '#e7f5ff';
        });
        
        uploadZone.addEventListener('dragleave', function() {
            this.style.backgroundColor = '';
        });
        
        uploadZone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '';
            
            const files = e.dataTransfer.files;
            displayFiles(files);
        });
        
        fileInput.addEventListener('change', function() {
            displayFiles(this.files);
        });
    }
    
    function displayFiles(files) {
        fileList.innerHTML = '<h3>Selected Files:</h3>';
        Array.from(files).forEach(file => {
            const fileItem = document.createElement('div');
            fileItem.textContent = `${file.name} (${formatFileSize(file.size)})`;
            fileItem.style.padding = '5px';
            fileList.appendChild(fileItem);
        });
    }
    
    function formatFileSize(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / 1048576).toFixed(1) + ' MB';
    }
}

function setupDragCounter() {
    const counterItem = document.querySelector('.draggable-counter');
    const dragCountDisplay = document.getElementById('dragCount');
    
    if (counterItem) {
        counterItem.addEventListener('dragstart', function() {
            dragCount++;
            dragCountDisplay.textContent = dragCount;
        });
    }
}
