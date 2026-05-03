'use client';

import { useUser } from '@clerk/nextjs';

export default function HomePage() {
  const { isSignedIn, user } = useUser();

  return (
    <main className="flex min-h-screen items-center justify-center text-center p-8">
      {isSignedIn ? (
        <div>
          <h1 className="text-2xl font-semibold mb-2">Welcome back, {user?.firstName || 'User'} 👋</h1>
          <p className="text-gray-600">You're signed in and ready to use DropboxClone.</p>
        </div>
      ) : (
        <div>
          <h1 className="text-2xl font-semibold mb-2">Welcome to DropboxClone 🚀</h1>
          <p className="text-gray-600">Please sign in to access your dashboard.</p>
        </div>
      )}
    </main>
  );
}