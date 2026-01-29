'use client';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw } from 'lucide-react';

const Error = ({ error, reset }: { error: Error; reset: () => void }) => {
  return (
    <div className='min-h-[70vh] flex items-center justify-center px-4'>
      <div className='text-center max-w-md'>
        <div className='inline-flex items-center justify-center h-16 w-16 rounded-full bg-destructive/10 text-destructive mb-6'>
          <AlertTriangle className='h-8 w-8' />
        </div>
        <h2 className='text-2xl font-bold mb-4'>Something went wrong!</h2>
        <p className='text-muted-foreground mb-8'>
          {error.message ? error.message : 'An unexpected error occurred. Please try again.'}
        </p>
        <Button onClick={reset}>
          <RefreshCw className='h-4 w-4 mr-2' />
          Try Again
        </Button>
      </div>
    </div>
  );
};

export default Error;
