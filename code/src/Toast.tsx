import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'info', onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Animate in
    setTimeout(() => setVisible(true), 10);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  const config = {
    success: {
      bg: 'from-emerald-900/90 to-emerald-950/90 border-emerald-700/50',
      icon: CheckCircle,
      iconColor: 'text-emerald-400',
      textColor: 'text-emerald-100',
    },
    error: {
      bg: 'from-red-900/90 to-red-950/90 border-red-700/50',
      icon: XCircle,
      iconColor: 'text-red-400',
      textColor: 'text-red-100',
    },
    info: {
      bg: 'from-indigo-900/90 to-indigo-950/90 border-indigo-700/50',
      icon: Info,
      iconColor: 'text-indigo-400',
      textColor: 'text-indigo-100',
    },
  };

  const { bg, icon: Icon, iconColor, textColor } = config[type];

  return (
    <div
      className={`fixed bottom-24 md:bottom-8 right-4 md:right-6 z-[200] flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border bg-gradient-to-r backdrop-blur-xl max-w-xs md:max-w-sm transition-all duration-300 ${bg} ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <Icon size={18} className={`flex-shrink-0 ${iconColor}`} />
      <span className={`text-sm font-semibold flex-1 leading-snug ${textColor}`}>{message}</span>
      <button
        onClick={() => { setVisible(false); setTimeout(onClose, 300); }}
        className={`flex-shrink-0 ${iconColor} hover:opacity-70 transition p-0.5 rounded-lg`}
      >
        <X size={14} />
      </button>
    </div>
  );
};
