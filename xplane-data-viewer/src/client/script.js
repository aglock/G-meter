const socket = new WebSocket('ws://localhost:3000'); // Adjust the port if necessary

socket.onopen = function() {
    console.log('Connected to the server');
};

socket.onmessage = function(event) {
    const data = JSON.parse(event.data);
    updateDisplay(data);
};

function updateDisplay(data) {
    // Update the web page with the received data
    const displayElement = document.getElementById('data-display');
    displayElement.innerHTML = `
        <h2>X-Plane Data</h2>
        <pre>${JSON.stringify(data, null, 2)}</pre>
    `;
}

socket.onerror = function(error) {
    console.error('WebSocket Error: ', error);
};

socket.onclose = function() {
    console.log('Disconnected from the server');
};