import express from 'express';
import { UdpListener } from './udpListener';

const app = express();
const PORT = 3000;
const UDP_PORT = 49000;

const udpListener = new UdpListener(UDP_PORT);

app.use(express.static('src/client'));

app.get('/data', (req, res) => {
    res.json(udpListener.getData());
});

udpListener.startListening();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});