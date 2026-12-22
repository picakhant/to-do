
import Link from 'next/link';

export default function Page() {
  return (
    <>
      <div className="text-3xl text-center my-10 py-10">This is landing page</div>
      <div className="flex min-h-screen justify-center items-center">
      <Link
        href="/home"
        className="bg-blue-500 justify-centeritems-center text-white px-4 py-2 rounded inline-block"
      >
        Go to Home 
      </Link></div>
    </>
  );
}
