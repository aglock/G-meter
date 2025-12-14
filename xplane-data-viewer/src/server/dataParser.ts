export interface DataSet {
    index: number;
    values: number[];
}

export interface ParsedDataPacket {
    header: string;
    dataSets: DataSet[];
}

/**
 * Parse an X-Plane DATA packet:
 * - bytes 0-3: ASCII header, typically "DATA"
 * - byte 4: padding/ignored
 * - bytes 5+: repeated blocks of 36 bytes:
 *   - int32 LE index (4 bytes)
 *   - 8 x float32 LE values (32 bytes)
 */
export function parseDataPacket(buffer: Buffer): ParsedDataPacket {
    if (buffer.length < 5) {
        throw new Error('Packet too short to contain DATA header');
    }

    const header = buffer.slice(0, 4).toString('ascii');
    const dataSets: DataSet[] = [];

    // Payload starts at offset 5 (skip header and padding byte)
    for (let offset = 5; offset + 4 <= buffer.length; offset += 36) {
        if (offset + 36 > buffer.length) {
            // Incomplete dataset at tail; stop parsing
            break;
        }

        const index = buffer.readInt32LE(offset);
        const values: number[] = [];

        for (let i = 0; i < 8; i++) {
            const valueOffset = offset + 4 + i * 4;
            values.push(buffer.readFloatLE(valueOffset));
        }

        dataSets.push({ index, values });
    }

    return { header, dataSets };
}
