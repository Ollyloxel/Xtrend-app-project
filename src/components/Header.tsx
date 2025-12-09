import { User, Mail } from 'lucide-react';

interface HeaderProps {
  onOpenProfile: () => void;
}

export default function Header({ onOpenProfile }: HeaderProps) {
  return (
    <div className="relative">
      <div className="h-6 bg-black" />
      <div className="flex items-center justify-between px-5 py-4 bg-gray-100">
        <button
          onClick={onOpenProfile}
          aria-label="Open profile"
          className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform"
        >
          <User className="w-5 h-5 text-white" />
        </button>
        <div className="flex-1" />
        <button
          aria-label="Open messages"
          className="w-10 h-10 rounded-full bg-white flex items-center justify-center active:scale-95 transition-transform shadow-sm"
        >
          <Mail className="w-5 h-5 text-gray-800" />
        </button>
      </div>
    </div>
  );
}
