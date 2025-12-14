import dgram from 'dgram';

export class UdpListener {
    private server: dgram.Socket;
    private port: number;
    private latestData: Buffer | null = null;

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
        // Store latest payload; parsing can be added later
        this.latestData = msg;
    }

    public getData(): Buffer | null {
        return this.latestData;
    }
}
