'use client';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const NotFound = () => {
  const navigate = useRouter();

  return (
    <div className='min-h-[70vh] flex items-center justify-center px-4'>
      <div className='text-center max-w-md'>
        <h1 className='text-9xl font-bold text-primary/20'>404</h1>
        <h2 className='text-2xl font-bold mb-4'>Page Not Found</h2>
        <p className='text-muted-foreground mb-8'>
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
          <Link href='/'>
            <Button>
              <Home className='h-4 w-4 mr-2' />
              Go Home
            </Button>
          </Link>
          <Button variant='outline' onClick={() => navigate.back()}>
            <ArrowLeft className='h-4 w-4 mr-2' />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
