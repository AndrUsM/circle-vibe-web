import type { RealtimeEventType } from "../api/enums/realtime-chat-ws";

export interface RealtimeEvent<T = unknown> {
    type: RealtimeEventType;
    payload: T;
    timestamp: string;
}
