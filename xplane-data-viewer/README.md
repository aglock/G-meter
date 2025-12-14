# X-Plane Data Viewer

This project is a web application that streams data from X-Plane 12 via UDP packets. It listens for data on the local machine and displays the relevant information in a user-friendly web interface.

## Project Structure

```
xplane-data-viewer
├── src
│   ├── server
│   │   ├── server.ts         # Main entry point for the server
│   │   ├── udpListener.ts    # UDP listener for receiving data
│   │   └── dataParser.ts     # Data parser for processing incoming data
│   ├── client
│   │   ├── index.html        # Main HTML file for the client-side application
│   │   ├── styles.css        # Styles for the client-side application
│   │   └── script.js         # Client-side JavaScript code
│   └── types
│       └── index.ts          # TypeScript interfaces for data structure
├── package.json               # npm configuration file
├── tsconfig.json              # TypeScript configuration file
└── README.md                  # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd xplane-data-viewer
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the server:**
   ```
   npm start
   ```

4. **Open the client:**
   Navigate to `http://localhost:3000` in your web browser to view the application.

## Usage

Once the server is running, it will start listening for UDP packets on `127.0.0.1:49000`. The application will parse the incoming data and display it in real-time on the web interface.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.