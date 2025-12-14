export interface XPlaneData {
    altitude: number;
    airspeed: number;
    heading: number;
    pitch: number;
    roll: number;
    latitude: number;
    longitude: number;
    verticalSpeed: number;
}

export interface ParsedData {
    timestamp: number;
    data: XPlaneData;
}