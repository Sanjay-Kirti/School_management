import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    
    router.push('/showSchools');
  }, [router]);

  return (
    <>
      <Head>
        <title>School Management System</title>
        <meta name="description" content="Complete school management system with MySQL database" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading School Management System...</p>
        </div>
      </div>
    </>
  );
}
