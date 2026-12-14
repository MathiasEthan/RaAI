'use client';

import { useEffect, useState } from 'react';
import { IconAlertTriangle, IconRefresh } from '@tabler/icons-react';
import { apiClient } from '@/lib/api';

export default function ConnectionStatus() {
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    checkBackend();
    const interval = setInterval(checkBackend, 15000); // Check every 15 seconds
    return () => clearInterval(interval);
  }, []);

  const checkBackend = async () => {
    try {
      const health = await apiClient.health();
      setBackendStatus(health.status === 'offline' ? 'offline' : 'online');
    } catch {
      setBackendStatus('offline');
    }
  };

  if (backendStatus === 'online') return null; // Only show when there's an issue

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-warning border border-warning-border text-warning-foreground px-3 py-2 rounded-lg text-sm"
    >
      {backendStatus === 'checking' ? (
        <>
          <IconRefresh aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none" />
          <span>Checking connection…</span>
        </>
      ) : (
        <>
          <IconAlertTriangle aria-hidden="true" className="h-4 w-4" />
          <span>Offline mode: data saved locally</span>
        </>
      )}
    </div>
  );
}
