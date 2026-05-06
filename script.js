const infoForm = document.getElementById('infoForm');
const infoList = document.getElementById('infoList');
const searchInput = document.getElementById('searchInput');

// Load data on start
document.addEventListener('DOMContentLoaded', displayEntries);

// Add Entry
infoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const label = document.getElementById('label').value;
    const value = document.getElementById('value').value;
    
    const entry = { id: Date.now(), label, value };
    const entries = getEntries();
    entries.push(entry);
    localStorage.setItem('personalEntries', JSON.stringify(entries));
    
    infoForm.reset();
    displayEntries();
});

// Get entries from LocalStorage
function getEntries() {
    return JSON.parse(localStorage.getItem('personalEntries')) || [];
}

// Display Entries
function displayEntries(filter = '') {
    const entries = getEntries();
    infoList.innerHTML = '';

    entries
        .filter(e => e.label.toLowerCase().includes(filter.toLowerCase()))
        .forEach(entry => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${entry.label}</td>
                <td>${entry.value}</td>
                <td><button class="delete-btn" onclick="deleteEntry(${entry.id})">Delete</button></td>
            `;
            infoList.appendChild(row);
        });
}

// Delete Entry
function deleteEntry(id) {
    let entries = getEntries();
    entries = entries.filter(entry => entry.id !== id);
    localStorage.setItem('personalEntries', JSON.stringify(entries));
    displayEntries();
}

// Search Functionality
searchInput.addEventListener('input', (e) => {
    displayEntries(e.target.value);
});