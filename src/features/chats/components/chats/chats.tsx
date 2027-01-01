import { type FC } from 'react';
import { ChatListItem } from './chat';
import type { ChatDto } from '@/core/api/entities/chat/dto';
import { ChatType } from '@/core/api/enums/chat';
import type { Chat } from '@/core/api/models/chat';
import { ChatSchema } from '@/core/api/models/chat/chat';
import { Input } from '@mui/material';

export const mockChat: ChatDto = {
  id: 1,
  avatarUrl: 'https://i.pravatar.cc/150?img=12',
  updatedAt: '2027-01-01T12:00:00.000Z',

  chatMeta: {
    isActive: true,
    isRemoved: false,
    blockReason: 'Do some obvious things',
    name: 'Test Chat',
    description: 'This is a test chat for development purposes.',
  },

  chatSettings: {
    isGroupChat: true,
    usersLimit: 100,
    chatType: ChatType.PUBLIC,
  },

  chatSecurity: {
    encryptionSecret: 'test-encryption-secret-123',
  },
};

export const Chats: FC = () => {
  const chats: Chat[] = new Array(100)
    .fill(mockChat)
    .map((chat) => ChatSchema.parse(chat));

  return (
    <section className="flex h-full min-h-0 flex-col gap-2 overflow-hidden flex-1">
      <Input size='medium' fullWidth placeholder="Search chats..." />

      <div className="flex flex-col gap-1 overflow-container">
        {chats.map((chat, index) => (
          <ChatListItem chat={chat} key={index}></ChatListItem>
        ))}
      </div>
    </section>
  );
};
