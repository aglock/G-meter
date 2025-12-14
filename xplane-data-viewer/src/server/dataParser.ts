export function parseData(rawData: string): any {
    const dataLines = rawData.split('\n');
    const parsedData: any = {};

    dataLines.forEach(line => {
        const [key, value] = line.split('=');
        if (key && value) {
            parsedData[key.trim()] = value.trim();
        }
    });

    return parsedData;
}