import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { WebSocketManager } from '@/core/services/use-chat-socket/web-soket-manager';

// TYPES
interface WebSocketContextType {
  manager: WebSocketManager;
  connected: boolean;
}

interface WebSocketProviderInput {
  token?: string;
  children: ReactNode;
}

// CONTEXT
const ChatWebSocketContext = createContext<WebSocketContextType | null>(null);

// PROVIDER
export const ChatWebSocketProvider = ({
  token,
  children,
}: WebSocketProviderInput) => {
  const [manager] = useState(() => new WebSocketManager());
  const [connected, setConnected] = useState<boolean>(manager.isConnected());

  useEffect(() => {
    if (!token) {
      manager.disconnect();
      setConnected(false);

      return;
    }

    manager.onConnect(() => setConnected(true));
    manager.onDisconnect(() => setConnected(false));
    manager.connect(token);

    return () => {
      manager.disconnect();
    };
  }, [manager, token]);

  return (
    <ChatWebSocketContext.Provider value={{ manager, connected }}>
      {children}
    </ChatWebSocketContext.Provider>
  );
};

// HOOKS
export const useChatWebSocket = () => {
  const context = useContext(ChatWebSocketContext);

  if (!context) {
    throw new Error('useWebSocket must be used within WebSocketProvider');
  }

  return context;
};
