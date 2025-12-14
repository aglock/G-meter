import express, { Request, Response } from 'express';
import { UdpListener } from './udpListener';

const app = express();
const PORT = 3000;
const UDP_PORT = 49003;

const udpListener = new UdpListener(UDP_PORT);

app.use(express.static('src/client'));

app.get('/data', (req: Request, res: Response) => {
    const data = udpListener.getData();
    if (!data) {
        res.json({ message: 'No data received yet' });
        return;
    }

    res.json({ raw: data.toString('utf-8'), bytes: Array.from(data.values()) });
});

udpListener.startListening();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
