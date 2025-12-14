function fetchData() {
    fetch('/data')
        .then(response => response.json())
        .then(data => updateDisplay(data))
        .catch(error => console.error('Fetch error:', error));
}

function updateDisplay(data) {
    const displayElement = document.getElementById('data-display');
    displayElement.innerHTML = `
        <h2>X-Plane Data</h2>
        <pre>${JSON.stringify(data, null, 2)}</pre>
    `;
}

// Poll for new data every second
fetchData();
setInterval(fetchData, 1000);
