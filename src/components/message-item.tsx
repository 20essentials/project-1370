import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle
} from '@/components/ui/item';

const messages = [
  {
    message: 'Midnight City Lights',
    author: 'Neon Dreams',
    time: '3:45'
  },
  {
    message: 'Coffee Shop Conversations',
    author: 'The Morning Brew',
    time: '4:05'
  },
  {
    message: 'Digital Rain',
    author: 'Cyber Symphony',
    time: '3:30'
  }
];

export function ItemMessagesContainer() {
  return (
    <div className='flex w-full max-w-md flex-col gap-6'>
      <ItemGroup className='gap-4'>
        {messages.map(messageObject => (
          <Item
            key={messageObject.message}
            variant='outline'
            asChild
            role='listitem'
          >
            <a href='#'>
              <ItemMedia variant='image'>
                <img
                  src={`https://avatar.vercel.sh/${messageObject.message}`}
                  alt={messageObject.message}
                  width={32}
                  height={32}
                  className='object-cover grayscale'
                />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className='line-clamp-1'>
                  {messageObject.message}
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
