'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { X, Check, AlertTriangle, Info, AlertCircle, Loader2, ExternalLink } from 'lucide-react';

// Toast types
export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading' | 'transaction';

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  txHash?: string;
  progress?: number;
  duration?: number;
}

interface ToastContextType {
  toasts: Toast[];
  toast: {
    success: (title: string, options?: Partial<Toast>) => string;
    error: (title: string, options?: Partial<Toast>) => string;
    warning: (title: string, options?: Partial<Toast>) => string;
    info: (title: string, options?: Partial<Toast>) => string;
    loading: (title: string, options?: Partial<Toast>) => string;
    transaction: (title: string, options?: Partial<Toast>) => string;
  };
  dismiss: (id: string) => void;
  update: (id: string, updates: Partial<Toast>) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

// Individual Toast Component
function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: string) => void }) {
  const getToastStyles = () => {
    switch (toast.type) {
      case 'success':
        return {
          container: 'bg-primary/10 border-primary/20',
          icon: <Check className="w-5 h-5" />,
          iconBg: 'bg-primary/20 text-primary',
        };
      case 'error':
        return {
          container: 'bg-red-500/10 border-red-500/20',
          icon: <AlertCircle className="w-5 h-5" />,
          iconBg: 'bg-red-500/20 text-red-400',
        };
      case 'warning':
        return {
          container: 'bg-yellow-500/10 border-yellow-500/20',
          icon: <AlertTriangle className="w-5 h-5" />,
          iconBg: 'bg-yellow-500/20 text-yellow-400',
        };
      case 'info':
        return {
          container: 'bg-blue-500/10 border-blue-500/20',
          icon: <Info className="w-5 h-5" />,
          iconBg: 'bg-blue-500/20 text-blue-400',
        };
      case 'loading':
        return {
          container: 'bg-[#2a301a] border-white/10',
          icon: <Loader2 className="w-5 h-5 animate-spin" />,
          iconBg: 'text-primary',
        };
      case 'transaction':
        return {
          container: 'bg-[#0f110a]/95 border-white/10',
          icon: null,
          iconBg: '',
        };
      default:
        return {
          container: 'bg-[#2a301a] border-white/5',
          icon: <Info className="w-5 h-5" />,
          iconBg: 'text-white',
        };
    }
  };

  const styles = getToastStyles();

  // Transaction toast has special layout
  if (toast.type === 'transaction') {
    return (
      <div className="pointer-events-auto relative w-full transform transition-all duration-300 ease-out animate-slideUp">
        <div className={`relative overflow-hidden rounded-lg ${styles.container} border p-4 shadow-xl shadow-black/60 backdrop-blur-xl`}>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                </span>
                <span className="text-xs font-bold text-primary uppercase tracking-wider">
                  {toast.progress === 100 ? 'Confirmed' : 'Confirming'}
                </span>
              </div>
              {toast.txHash && (
                <a 
                  href={`https://basescan.org/tx/${toast.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[10px] font-bold text-gray-400 hover:text-primary transition-colors"
                >
                  <span>{toast.txHash.slice(0, 6)}...{toast.txHash.slice(-4)}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-white">{toast.title}</p>
              <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-primary h-full rounded-full relative overflow-hidden transition-all duration-300"
                  style={{ width: `${toast.progress || 0}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-auto relative w-full transform transition-all duration-300 ease-out animate-slideUp">
      <div className={`relative overflow-hidden rounded-lg ${styles.container} border p-4 shadow-lg shadow-black/50 backdrop-blur-xl`}>
        {/* Progress Bar for auto-dismiss */}
        {toast.type === 'success' && (
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-primary/10">
            <div className="h-full bg-primary animate-progressBar" />
          </div>
        )}
        
        <div className="flex items-start gap-3">
          <div className={`flex-shrink-0 mt-0.5 ${styles.iconBg} rounded-full p-1`}>
            {styles.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white leading-tight mb-0.5">{toast.title}</p>
            {toast.description && (
              <p className="text-xs text-gray-300 font-medium">{toast.description}</p>
            )}
          </div>
          {toast.action && (
            <button
              onClick={toast.action.onClick}
              className={`flex-shrink-0 text-xs font-bold px-3 py-1.5 rounded transition-colors ${
                toast.type === 'error'
                  ? 'text-red-400 bg-red-500/10 hover:bg-red-500/20'
                  : 'text-primary bg-primary/10 hover:bg-primary/20'
              }`}
            >
              {toast.action.label}
            </button>
          )}
          <button 
            onClick={() => onDismiss(toast.id)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Toast Provider Component
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const addToast = useCallback((type: ToastType, title: string, options?: Partial<Toast>) => {
    const id = options?.id || generateId();
    const duration = options?.duration ?? (type === 'loading' || type === 'transaction' ? 0 : type === 'error' ? 8000 : 5000);

    const newToast: Toast = {
      id,
      type,
      title,
      ...options,
    };

    setToasts((prev) => [...prev, newToast]);

    // Auto dismiss
    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }

    return id;
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const update = useCallback((id: string, updates: Partial<Toast>) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  const toast = {
    success: (title: string, options?: Partial<Toast>) => addToast('success', title, options),
    error: (title: string, options?: Partial<Toast>) => addToast('error', title, options),
    warning: (title: string, options?: Partial<Toast>) => addToast('warning', title, options),
    info: (title: string, options?: Partial<Toast>) => addToast('info', title, options),
    loading: (title: string, options?: Partial<Toast>) => addToast('loading', title, options),
    transaction: (title: string, options?: Partial<Toast>) => addToast('transaction', title, options),
  };

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss, update }}>
      {children}
      
      {/* Toast Container */}
      <div className="fixed bottom-24 left-0 w-full px-4 z-50 flex flex-col gap-3 pointer-events-none sm:bottom-6 sm:left-auto sm:right-4 sm:w-96">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
        ))}
      </div>

      {/* Animations */}
      <style jsx global>{`
        @keyframes slideUp {
          from { 
            opacity: 0; 
            transform: translateY(20px) scale(0.95); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes progressBar {
          from { width: 100%; }
          to { width: 0%; }
        }
        
        .animate-slideUp {
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .animate-shimmer {
          animation: shimmer 1s infinite;
        }
        
        .animate-progressBar {
          animation: progressBar 5s linear forwards;
        }
      `}</style>
    </ToastContext.Provider>
  );
}

// Demo component to test toasts
export function ToastDemo() {
  const { toast, dismiss, update } = useToast();

  const showSuccessToast = () => {
    toast.success('Bet Placed Successfully!', {
      description: '+500 RACKD potential win',
    });
  };

  const showErrorToast = () => {
    toast.error('Transaction Failed', {
      description: 'Insufficient gas fees to complete this prediction.',
      action: {
        label: 'Retry',
        onClick: () => console.log('Retry clicked'),
      },
    });
  };

  const showWarningToast = () => {
    toast.warning('Low Balance', {
      description: 'You need at least 50 RACKD to join this pool.',
    });
  };

  const showInfoToast = () => {
    toast.info('New Feature', {
      description: 'Multi-bets are now live! Swipe left to try.',
    });
  };

  const showLoadingToast = () => {
    const id = toast.loading('Syncing Fitness Data...');
    
    // Simulate completion
    setTimeout(() => {
      dismiss(id);
      toast.success('Sync Complete!');
    }, 3000);
  };

  const showTransactionToast = () => {
    const id = toast.transaction('Minting Prediction NFT', {
      txHash: '0x3d8f21...',
      progress: 0,
    });

    // Simulate progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 33;
      if (progress >= 100) {
        update(id, { progress: 100 });
        clearInterval(interval);
        setTimeout(() => dismiss(id), 2000);
      } else {
        update(id, { progress });
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col gap-2 p-4">
      <button onClick={showSuccessToast} className="bg-primary text-black px-4 py-2 rounded-lg font-bold">
        Success Toast
      </button>
      <button onClick={showErrorToast} className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold">
        Error Toast
      </button>
      <button onClick={showWarningToast} className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold">
        Warning Toast
      </button>
      <button onClick={showInfoToast} className="bg-blue-500 text-white px-4 py-2 rounded-lg font-bold">
        Info Toast
      </button>
      <button onClick={showLoadingToast} className="bg-gray-500 text-white px-4 py-2 rounded-lg font-bold">
        Loading Toast
      </button>
      <button onClick={showTransactionToast} className="bg-purple-500 text-white px-4 py-2 rounded-lg font-bold">
        Transaction Toast
      </button>
    </div>
  );
}
