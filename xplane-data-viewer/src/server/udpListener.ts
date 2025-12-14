import dgram from 'dgram';

export class UdpListener {
    private server: dgram.Socket;
    private port: number;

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
        // Here you can process the incoming data as needed
    }
}