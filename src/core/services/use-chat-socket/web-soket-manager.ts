import type { IMessage, StompSubscription } from '@stomp/stompjs';
import { Client } from '@stomp/stompjs';

import { getStompConfig } from './get-stomp-config';

export class WebSocketManager {
  private client: Client | null = null;

  connect(token?: string) {
    if (!this.client?.active) {
      return;
    }

    const config = getStompConfig(token);

    this.client = new Client(config);
    this.client.activate();
  }

  subscribe(
    destination: string,
    callback: (message: IMessage) => void,
  ): StompSubscription | null {
    return this.client?.connected
      ? this.client.subscribe(destination, callback)
      : null;
  }

  publish(destination: string, body: unknown): void {
    if (this.client?.connected) {
      this.client.publish({
        destination,
        body: JSON.stringify(body),
      });
    }
  }

  disconnect(): void {
    if (this.client?.connected) {
      this.client.deactivate();
    }

    this.client = null;
  }

  isConnected(): boolean {
    return this.client?.connected ?? false;
  }

  onConnect(callback: VoidFunction): void {
    if (this.client?.connected) {
      this.client.onConnect = callback;
    }
  }

  onDisconnect(callback: VoidFunction): void {
    if (this.client?.connected) {
      this.client.onDisconnect = callback;
    }
  }
}
