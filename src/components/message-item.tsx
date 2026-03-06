import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle
} from '@/components/ui/item';
import { ArrayMessages } from '@/lib/types';

export function ItemMessagesContainer({ messages }: { messages: ArrayMessages }) {
  return (
    <div className='flex w-full max-w-md flex-col gap-6'>
      <ItemGroup className='gap-4'>
        {messages.map(messageObject => (
          <Item
            key={messageObject.singleMessage}
            variant='outline'
            asChild
            role='listitem'
          >
            <a href='#'>
              <ItemMedia variant='image'>
                <img
                  src={messageObject.image}
                  alt={messageObject.singleMessage}
                  width={32}
                  height={32}
                  className='object-cover grayscale'
                />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className='line-clamp-1'>
                  {messageObject.singleMessage}
                </ItemTitle>
                <ItemDescription>{messageObject.author}</ItemDescription>
              </ItemContent>
              <ItemContent className='flex-none text-center'>
                <ItemDescription>{messageObject.time}</ItemDescription>
              </ItemContent>
            </a>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
