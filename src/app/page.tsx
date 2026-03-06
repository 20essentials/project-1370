import { BroadcastContainer } from '@/components/container-broadcast';

export default function Home() {
  return (
    <>
      <section className='w-full h-screen bg-[url(/assets/bg.svg)] flex flex-wrap place-content-center gap-[2vmax] flex-col'>
        <BroadcastContainer />
      </section>
    </>
  );
}
