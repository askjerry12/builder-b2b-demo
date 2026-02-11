'use client';
import { useState } from 'react';

interface AnnouncementBarProps {
  message: string;
  linkText: string;
  linkUrl: string;
  backgroundColor: string;
  dismissible: boolean;
}

export default function AnnouncementBar({
  message = '🚀 FlowStack 3.0 is here — now with AI-powered workflows.',
  linkText = 'Learn more →',
  linkUrl = '#',
  backgroundColor = '#4f46e5',
  dismissible = true,
}: AnnouncementBarProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div style={{ backgroundColor }} className="py-3 px-4 text-center text-sm text-white relative">
      <span>{message}</span>
      {linkText && (
        <a href={linkUrl} className="ml-2 font-semibold underline underline-offset-2 hover:no-underline">{linkText}</a>
      )}
      {dismissible && (
        <button onClick={() => setVisible(false)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
          ✕
        </button>
      )}
    </div>
  );
}
