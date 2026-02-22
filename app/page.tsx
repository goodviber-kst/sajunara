import dynamic from 'next/dynamic';

const SajuForm = dynamic(() => import('@/components/SajuForm'), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

export default function Home() {
  return (
    <main>
      <SajuForm />
    </main>
  );
}
