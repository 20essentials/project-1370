'use client';
import { InputGroupCustom } from '@/components/input-group-custom';
import { ItemMessagesContainer } from '@/components/message-item';
import { useRandomUserImage } from '@/hooks/get-image';
import { PERSON_2 } from '@/lib/const';
import { ArrayMessages, Message } from '@/lib/types';
import { useEffect, useMemo, useState } from 'react';

export function BroadcastContainer() {
  const [messages, setMessages] = useState<ArrayMessages>([]);
  const userProfile = useRandomUserImage();
  const broadcastChannel = useMemo(
    () => new BroadcastChannel('am-broadcast-papi'),
    []
  );

  function addMessage(message: Message) {
    setMessages(prev => [...prev, { ...message }]);
    broadcastChannel.postMessage(message);
  }

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      console.log({ event})
      console.log({ message: event.data });
      const message = event.data;
      setMessages(prev => [...prev, { ...message, ...PERSON_2 }]);
    };

    broadcastChannel.addEventListener('message', handleMessage);

    return () => {
      broadcastChannel.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <>
      <InputGroupCustom addMessage={addMessage} />
      <ItemMessagesContainer messages={messages} />
    </>
  );
}
