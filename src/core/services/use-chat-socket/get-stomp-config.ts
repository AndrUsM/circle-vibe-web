import { type StompConfig } from '@stomp/stompjs';

export const getStompConfig = (token?: string): StompConfig => {
  const brokerURL = `${import.meta.env.WS_URL}/ws`;
  const connectHeaderWithToken = { Authorization: `Bearer ${token}` };

  return {
    brokerURL,
    connectHeaders: token ? connectHeaderWithToken : {},
    reconnectDelay: 10_000,
    heartbeatIncoming: 10_000,
    heartbeatOutgoing: 10_000,

    onStompError: (frame) => {
      const message = frame.headers?.message ?? 'Unhandled error';
      console.error(`STOMP error: ${message}`);
    },
    onConnect: () => {
      console.log('WebSocket connected');
    },
  };
};
