# X-Plane Data Viewer

This project is a web application that listens for X-Plane 12 `DATA` UDP packets, parses the binary payloads, and exposes them over HTTP. The root page shows a live-updating value (the 5th float of dataset index 0) via Server-Sent Events (SSE).

## Project Structure

```
xplane-data-viewer
├─ src
│  ├─ server
│  │  ├─ server.ts         # Express server entry
│  │  ├─ udpListener.ts    # UDP listener for DATA packets
│  │  └─ dataParser.ts     # Binary DATA packet parser (indices + float values)
│  └─ client
│     ├─ live.html         # Live page showing the 5th value of dataset 0
│     ├─ index.html        # Static client (not used by default route)
│     ├─ script.js         # Example client script (fetch/poll)
│     └─ styles.css
├─ package.json
├─ tsconfig.json
└─ README.md
```

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Run the server:
   ```
   npm start
   ```
3. Open the live page:
   ```
   http://localhost:3000/
   ```
   The page connects to `/stream` (SSE) to display the continuously updating value.

## Usage

- UDP listener binds to `127.0.0.1:49003` by default (see `server.ts`).
- Incoming `DATA` packets are parsed into dataset indices and float values.
- HTTP endpoints:
  - `/` serves `live.html` showing the 5th value (index 4) from dataset 0, rounded to one decimal, updated via SSE.
  - `/stream` emits the same value as SSE JSON payloads.
  - `/data` returns the latest parsed datasets plus raw bytes as JSON.

## License

This project is licensed under the MIT License. See the LICENSE file for details.
