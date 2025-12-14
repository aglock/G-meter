import express, { Request, Response } from 'express';
import path from 'path';
import { UdpListener } from './udpListener';

const app = express();
const PORT = 3000;
const UDP_PORT = 49003;

const udpListener = new UdpListener(UDP_PORT);

function getFifthValue(): number | null {
    const { parsed } = udpListener.getData();
    const value = parsed?.dataSets?.[0]?.values?.[4];

    if (value === undefined || Number.isNaN(value)) {
        return null;
    }

    return value;
}

// Serve a simple HTML page that live-updates the 5th value (index 4)
app.get('/', (_req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'live.html'));
});

// SSE endpoint streaming the 5th value (index 4) from the first dataset, rounded to 1 decimal
app.get('/stream', (req: Request, res: Response) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendValue = () => {
        const value = getFifthValue();
        if (value === null) {
            res.write('data: {"value": null}\n\n');
        } else {
            res.write(`data: {"value": ${value.toFixed(1)}}\n\n`);
        }
    };

    // Send immediately, then every second
    sendValue();
    const intervalId = setInterval(sendValue, 1000);

    req.on('close', () => {
        clearInterval(intervalId);
    });
});

app.use(express.static('src/client'));

app.get('/data', (req: Request, res: Response) => {
    const { raw, parsed } = udpListener.getData();
    if (!raw) {
        res.json({ message: 'No data received yet' });
        return;
    }

    res.json({
        header: parsed?.header ?? null,
        dataSets: parsed?.dataSets ?? [],
        rawBytes: Array.from(raw.values())
    });
});

udpListener.startListening();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
