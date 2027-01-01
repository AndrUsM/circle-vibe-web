import { type FC } from 'react';
import { If, Then, Else } from 'react-if';
import { Avatar, Icon, Tooltip } from '@mui/material';
import type { Chat } from '@/core/api/models/chat';
import classNames from 'classnames';

interface ChatListItemProps {
  chat: Chat;
}

export const ChatListItem: FC<ChatListItemProps> = ({ chat }) => {
  const fallbackChatName = 'Unknown';
  const { name, description, blockReason, isActive, isRemoved } =
    chat?.chatMeta ?? {};
  const { isGroupChat } = chat?.chatSettings ?? {};
  const isBlocked =
    isActive || isRemoved || Boolean((blockReason ?? '')?.length > 0);

  return (
    <div
      className={classNames('flex flex-row gap-2 items-start', {
        grayscale: isBlocked,
      })}
    >
      <Avatar src={chat?.avatarUrl ?? ''} />

      <div className="flex flex-col">
        {/* CHAT NAME */}
        <div className="flex flex-row gap-2 items-center">
          <span>{name ?? fallbackChatName}</span>

          {/* CHAT TYPE INDICATORS */}
          <If condition={isGroupChat}>
            <Icon fontSize="small" color="primary">
              group
            </Icon>
          </If>

          <If condition={blockReason?.length}>
            <Tooltip title={blockReason} placement="bottom">
              <Icon
                fontSize="small"
                color="primary"
                aria-label="do_not_disturb_on"
              >
                do_not_disturb_on
              </Icon>
            </Tooltip>
          </If>
        </div>

        {/* DESCRIPTION */}
        <If condition={description?.length}>
          <span className="text-sm font-light line-clamp-3">{description}</span>
        </If>
      </div>
    </div>
  );
};
