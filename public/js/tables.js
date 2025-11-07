// Tables page JavaScript

let products = initialProducts || [];
let currentSort = { column: null, direction: 'asc' };

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const tableBody = document.getElementById('tableBody');
    const sortableHeaders = document.querySelectorAll('.sortable');
    
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', debounce(filterTable, 300));
    }
    
    // Category filter
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterTable);
    }
    
    // Sorting
    sortableHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const column = this.dataset.column;
            sortTable(column);
        });
    });
    
    function filterTable() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const category = categoryFilter ? categoryFilter.value : '';
        
        const rows = tableBody.querySelectorAll('tr');
        let visibleCount = 0;
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const rowCategory = row.children[4] ? row.children[4].textContent : '';
            
            const matchesSearch = text.includes(searchTerm);
            const matchesCategory = !category || rowCategory === category;
            
            if (matchesSearch && matchesCategory) {
                row.style.display = '';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });
        
        const rowCount = document.getElementById('rowCount');
        if (rowCount) {
            rowCount.textContent = visibleCount;
        }
    }
    
    function sortTable(column) {
        const tbody = tableBody;
        const rows = Array.from(tbody.querySelectorAll('tr'));
        
        if (currentSort.column === column) {
            currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
        } else {
            currentSort.column = column;
            currentSort.direction = 'asc';
        }
        
        rows.sort((a, b) => {
            const aValue = a.children[getColumnIndex(column)].textContent;
            const bValue = b.children[getColumnIndex(column)].textContent;
            
            let comparison = 0;
            if (column === 'price' || column === 'stock' || column === 'id') {
                comparison = parseFloat(aValue.replace('$', '')) - parseFloat(bValue.replace('$', ''));
            } else {
                comparison = aValue.localeCompare(bValue);
            }
            
            return currentSort.direction === 'asc' ? comparison : -comparison;
        });
        
        rows.forEach(row => tbody.appendChild(row));
        updateSortIndicators();
    }
    
    function getColumnIndex(column) {
        const columns = { id: 0, name: 1, price: 2, stock: 3, category: 4 };
        return columns[column] || 0;
    }
    
    function updateSortIndicators() {
        document.querySelectorAll('.sort-indicator').forEach(indicator => {
            indicator.textContent = '';
        });
        
        if (currentSort.column) {
            const header = document.querySelector(`[data-column="${currentSort.column}"]`);
            const indicator = header.querySelector('.sort-indicator');
            indicator.textContent = currentSort.direction === 'asc' ? ' ↑' : ' ↓';
        }
    }
    
    // Dynamic table functionality
    const addRowBtn = document.getElementById('addRowBtn');
    const deleteLastRowBtn = document.getElementById('deleteLastRowBtn');
    const dynamicTableBody = document.getElementById('dynamicTableBody');
    let dynamicRowCount = 1;
    
    if (addRowBtn) {
        addRowBtn.addEventListener('click', function() {
            dynamicRowCount++;
            const newRow = document.createElement('tr');
            newRow.setAttribute('data-testid', `dynamic-row-${dynamicRowCount}`);
            newRow.innerHTML = `
                <td>${dynamicRowCount}</td>
                <td data-testid="dynamic-id-${dynamicRowCount}">ID-${String(dynamicRowCount).padStart(3, '0')}</td>
                <td data-testid="status-${dynamicRowCount}">Active</td>
                <td>
                    <button class="btn btn-small btn-danger" data-testid="remove-${dynamicRowCount}" onclick="removeRow(${dynamicRowCount})">
                        Remove
                    </button>
                </td>
            `;
            dynamicTableBody.appendChild(newRow);
        });
    }
    
    if (deleteLastRowBtn) {
        deleteLastRowBtn.addEventListener('click', function() {
            const rows = dynamicTableBody.querySelectorAll('tr');
            if (rows.length > 0) {
                rows[rows.length - 1].remove();
            }
        });
    }
});

function viewProduct(id) {
    alert(`Viewing product ${id}`);
}

function editProduct(id) {
    alert(`Editing product ${id}`);
}

function removeRow(rowNum) {
    const row = document.querySelector(`[data-testid="dynamic-row-${rowNum}"]`);
    if (row) {
        row.remove();
    }
}
