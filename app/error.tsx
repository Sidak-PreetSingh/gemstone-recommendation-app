'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ErrorMessage } from '@/components/shared/ErrorMessage';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-4">
      <ErrorMessage
        title="Something went wrong"
        message={error.message || 'An unexpected error occurred. Please try again.'}
        className="max-w-md"
      />
      <Button onClick={reset} className="mt-6 bg-purple-700 hover:bg-purple-600">
        Try again
      </Button>
    </div>
  );
}
