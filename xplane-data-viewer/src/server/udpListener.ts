import dgram from 'dgram';
import { parseDataPacket, ParsedDataPacket } from './dataParser';

export class UdpListener {
    private server: dgram.Socket;
    private port: number;
    private latestPacket: Buffer | null = null;
    private latestParsed: ParsedDataPacket | null = null;

    constructor(port: number = 49000) {
        this.port = port;
        this.server = dgram.createSocket('udp4');
    }

    public startListening(): void {
        this.server.on('message', (msg, rinfo) => {
            this.handleIncomingData(msg, rinfo);
        });

        this.server.bind(this.port, '127.0.0.1', () => {
            console.log(`UDP listener started on port ${this.port}`);
        });
    }

    private handleIncomingData(msg: Buffer, rinfo: dgram.RemoteInfo): void {
        console.log(`Received ${msg.length} bytes from ${rinfo.address}:${rinfo.port}`);
        this.latestPacket = msg;

        try {
            this.latestParsed = parseDataPacket(msg);
        } catch (err) {
            console.error('Failed to parse DATA packet:', err);
            this.latestParsed = null;
        }
    }

    public getData(): { raw: Buffer | null; parsed: ParsedDataPacket | null } {
        return { raw: this.latestPacket, parsed: this.latestParsed };
    }
}
