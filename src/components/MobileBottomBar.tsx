import React, { useState, useEffect } from 'react';
import { BRAND } from '../data/siteContent';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { PlatformChoice } from '../types';

interface MobileBottomBarProps {
  onOpenEnquiry: (platform?: PlatformChoice) => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenEnquiry }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show once scrolled past 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Quick Contact Actions"
      className="md:hidden fixed bottom-3 left-3 right-3 z-40 rounded-full bg-white/85 dark:bg-[#10141C]/85 backdrop-blur-xl border border-black/5 dark:border-white/10 p-1.5 shadow-[0_16px_40px_-16px_rgba(16,24,39,0.5)]"
    >
      <div className="max-w-md mx-auto grid grid-cols-2 gap-1.5">
        <a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs shadow-md active:scale-[0.98] transition-all"
          aria-label="Direct WhatsApp chat"
        >
          <MessageSquare className="w-4 h-4 text-white fill-white/20 shrink-0" aria-hidden="true" />
          <span>WhatsApp Chat</span>
        </a>

        <button
          type="button"
          onClick={() => onOpenEnquiry()}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-xs shadow-md active:scale-[0.98] transition-all"
        >
          <span>Get Free Estimate</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
};
