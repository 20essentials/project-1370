'use client';
import { InputGroupCustom } from '@/components/input-group-custom';
import { ItemMessagesContainer } from '@/components/message-item';
import { ArrayMessages, Message } from '@/lib/types';
import { useState } from 'react';

export function BroadcastContainer() {
  const [messages, setMessages] = useState<ArrayMessages>([]);

  function addMessage({ message }: { message: Message }) {
    setMessages(prev => [...prev, { ...message }]);
  }

  return (
    <>
      <InputGroupCustom addMessage={addMessage} />
      <ItemMessagesContainer messages={messages} />
    </>
  );
}
