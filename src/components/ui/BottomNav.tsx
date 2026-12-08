import { Heart, Calendar, Image, Gift, MessageCircleHeart, Users } from 'lucide-react';

interface BottomNavProps {
  activeSection?: string;
}

export function BottomNav({ activeSection }: BottomNavProps) {
  const navItems = [
    { id: 'mempelai', label: 'Pasangan', icon: Users },
    { id: 'acara', label: 'Acara', icon: Calendar },
    { id: 'cerita', label: 'Kisah', icon: Heart },
    { id: 'galeri', label: 'Galeri', icon: Image },
    { id: 'hadiah', label: 'Hadiah', icon: Gift },
    { id: 'rsvp', label: 'Ucapan', icon: MessageCircleHeart },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-24px)] px-2 sm:px-3 py-2 rounded-full bg-white/95 border border-[#dfa851]/45 shadow-sm flex items-center gap-1 sm:gap-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            aria-label={item.label}
            className={`flex flex-col items-center justify-center py-1.5 px-2.5 sm:px-3 rounded-full transition-colors text-xs cursor-pointer ${
              isActive
                ? 'text-white bg-[#8e632b]'
                : 'text-[#6b4e3d] hover:text-[#8e632b]'
            }`}
          >
            <Icon className="w-4 h-4 sm:mb-0.5" />
            <span className="text-[11px] hidden sm:inline font-medium">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
