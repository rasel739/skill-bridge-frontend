import { Skeleton } from '@/components/ui/skeleton';

const Loading = () => {
  return (
    <div className='container mx-auto px-4 py-8'>
      <Skeleton className='h-10 w-64 mb-8' />
      <div className='grid md:grid-cols-3 gap-6 mb-8'>
        <Skeleton className='h-32' />
        <Skeleton className='h-32' />
        <Skeleton className='h-32' />
      </div>
      <Skeleton className='h-64' />
    </div>
  );
};

export default Loading;
