'use client';

import { InputGroupCustom } from '@/components/input-group-custom';
import { ItemMessagesContainer } from '@/components/message-item';
import { useRandomUserImage } from '@/hooks/get-image';
import { ArrayMessages, Message } from '@/lib/types';
import { useEffect, useMemo, useState } from 'react';

export function BroadcastContainer() {
  const [messages, setMessages] = useState<ArrayMessages>([]);
  const userProfileImage = useRandomUserImage();

  const broadcastChannel = useMemo(
    () => new BroadcastChannel('am-broadcast-papi'),
    []
  );

  function addMessage(message: Message) {
    const messageWithId = { 
      ...message, 
      id: crypto.randomUUID(), 
      image: userProfileImage 
    };

    setMessages(prev => [...prev, messageWithId]);
    broadcastChannel.postMessage(messageWithId);
  }

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const message = event.data;

      setMessages(prev => {
        if (prev.find(m => m.id === message.id)) return prev;
        return [...prev, { ...message, author: 'Person 2' }];
      });
    };

    broadcastChannel.addEventListener('message', handleMessage);

    return () => {
      broadcastChannel.removeEventListener('message', handleMessage);
    };
  }, [broadcastChannel]);

  return (
    <>
      <InputGroupCustom addMessage={addMessage} />
      <ItemMessagesContainer messages={messages} />
    </>
  );
}