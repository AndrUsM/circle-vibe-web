import type { RealtimeEventType } from '@/core/api/enums/realtime-chat-ws';
import { useChatWebSocket } from './chat-ws';
import { useEffect, useRef } from 'react';
import type { RealtimeEvent } from '@/core/types/realtime-event.type';

interface RealtimePayload<T> {
  eventType: RealtimeEventType;
  callback: (payload: T) => void;
}

/**
 * Subscribes to real-time message events.
 *
 * Handles message creation, updates, and deletion.
 *
 * @param handlers - Callbacks invoked when corresponding message events are received.
 * @param handlers.onCreated - Called when a new message is created.
 * @param handlers.onUpdated - Called when an existing message is updated.
 * @param handlers.onDeleted - Called when a message is deleted.
 *
 * @example
 * useMessageEvents({
 *     onCreated: (message) => {
 *         console.log("Message created:", message);
 *     },
 *     onUpdated: (message) => {
 *         console.log("Message updated:", message);
 *     },
 *     onDeleted: (message) => {
 *         console.log("Message deleted:", message);
 *     },
 * });
 */
export const useRealtimeEvent = <T = unknown>({
  eventType,
  callback,
}: RealtimePayload<T>): void => {
  const { manager, connected } = useChatWebSocket();
  const callbackRef = useRef(callback);
  const destination = '/user/queue/events';

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!connected) {
      return;
    }

    const subscribtion = manager.subscribe(destination, (message) => {
      try {
        const event: RealtimeEvent<T> = JSON.parse(message?.body ?? '');

        if (event.type === eventType) {
          callbackRef.current(event.payload);
        }
      } catch (error) {
        console.error('Invalid realtime event:', error);
      }
    });

    return () => {
      if (subscribtion) {
        subscribtion?.unsubscribe();
      }
    };
  }, [manager, connected, eventType]);
};
