'use client';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton
} from '@/components/ui/input-group';
import { getCurrentTime, PERSON_1 } from '@/lib/const';
import { Message } from '@/lib/types';
import { useState } from 'react';
import TextareaAutosize from 'react-textarea-autosize';

export function InputGroupCustom({
  addMessage
}: {
  addMessage: (message: Message) => void;
}) {
  const [text, setText] = useState('');

  const sendMessage = () => {
    if (!text.trim()) return;

    addMessage({
      author: PERSON_1.author,
      image: PERSON_1.image,
      singleMessage: text,
      time: getCurrentTime(),
      id: crypto.randomUUID()
    });

    setText('');
  };

  return (
    <div className='grid w-full max-w-sm gap-6 mx-auto'>
      <InputGroup>
        <TextareaAutosize
          data-slot='input-group-control'
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          className='flex field-sizing-content min-h-16 w-full resize-none rounded-md bg-transparent px-3 py-2.5 text-base transition-[color,box-shadow] outline-none md:text-sm'
          placeholder='Write your message...'
        />

        <InputGroupAddon align='block-end'>
          <InputGroupButton
            className='ml-auto'
            size='sm'
            variant='default'
            onClick={sendMessage}
          >
            Send
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
