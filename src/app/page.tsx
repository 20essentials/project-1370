import { InputGroupCustom } from '@/components/input-group-custom';
import { ItemMessagesContainer } from '@/components/message-item';

export default function Home() {
  return (
    <>
      <section className='w-full h-screen bg-[url(/assets/bg.svg)] flex flex-wrap place-content-center gap-[2vmax] flex-col'>
        <InputGroupCustom />
        <ItemMessagesContainer />
      </section>
    </>
  );
}
