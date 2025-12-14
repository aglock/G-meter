import express, { Request, Response } from 'express';
import { UdpListener } from './udpListener';

const app = express();
const PORT = 3000;
const UDP_PORT = 49003;

const udpListener = new UdpListener(UDP_PORT);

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
