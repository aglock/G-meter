import express, { Request, Response } from 'express';
import { UdpListener } from './udpListener';

const app = express();
const PORT = 3000;
const UDP_PORT = 49003;

const udpListener = new UdpListener(UDP_PORT);

// Root route: return the 4th value (index 3) from the first dataset, rounded to 1 decimal
app.get('/', (req: Request, res: Response) => {
    const { parsed } = udpListener.getData();
    const value = parsed?.dataSets?.[0]?.values?.[4];

    if (value === undefined || Number.isNaN(value)) {
        res.status(404).send('No data available');
        return;
    }

    res.send(value.toFixed(1));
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
