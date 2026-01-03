'use client';

import { useState } from 'react';
import { X, CheckCircle, TrendingUp, Wallet, ArrowRight, Loader2 } from 'lucide-react';

interface BetConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  challengeTitle: string;
  betType: 'yes' | 'no';
  amount: number;
  potentialPayout: number;
  odds: number;
  walletBalance: number;
}

export default function BetConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  challengeTitle,
  betType,
  amount,
  potentialPayout,
  odds,
  walletBalance,
}: BetConfirmationModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  
  const platformFee = amount * 0.02;
  const networkFee = 0.01;
  const totalRequired = amount + platformFee + networkFee;
  const isSufficientBalance = walletBalance >= totalRequired;

  const handleConfirm = async () => {
    setIsProcessing(true);
    try {
      await onConfirm();
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop Overlay */}
      <div 
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-end justify-center sm:items-center p-0 sm:p-4"
        onClick={onClose}
      >
        {/* Modal Container */}
        <div 
          className="relative w-full max-w-md bg-[#0F1115] rounded-t-[32px] sm:rounded-[32px] border border-[#ccff00]/20 shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-in slide-in-from-bottom duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Decorative Gradient Glow at Bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#ccff00]/5 to-transparent pointer-events-none z-0" />

          {/* Drag Handle Area */}
          <div className="flex-shrink-0 w-full flex justify-center pt-4 pb-2 bg-[#0F1115] z-10">
            <div className="h-1.5 w-12 rounded-full bg-gray-700/50" />
          </div>

          {/* Modal Header */}
          <div className="flex-shrink-0 px-6 py-2 flex items-center justify-between z-10">
            <h4 className="text-white text-lg font-bold leading-normal tracking-tight">
              Confirm Prediction
            </h4>
            <button 
              onClick={onClose}
              className="flex items-center justify-center h-8 w-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-6 pt-2 z-10 flex flex-col gap-6">
            {/* Challenge Context & Bet Type Badge */}
            <div className="flex flex-col items-center text-center space-y-4 pt-2">
              {/* Bet Type Indicator - Glowing Effect */}
              <div className="relative group">
                <div className={`absolute -inset-1 rounded-full blur opacity-25 ${
                  betType === 'yes' ? 'bg-[#ccff00]' : 'bg-red-500'
                }`} />
                <div className={`relative flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full pl-4 pr-6 ${
                  betType === 'yes' 
                    ? 'bg-[#ccff00] shadow-[0_0_15px_rgba(204,255,0,0.4)]' 
                    : 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                }`}>
                  <CheckCircle className={`w-5 h-5 ${betType === 'yes' ? 'text-[#1e2210]' : 'text-white'}`} />
                  <p className={`text-base font-extrabold leading-normal tracking-wide ${
                    betType === 'yes' ? 'text-[#1e2210]' : 'text-white'
                  }`}>
                    {betType.toUpperCase()}
                  </p>
                </div>
              </div>
              <h2 className="text-white tracking-tight text-2xl sm:text-[28px] font-bold leading-tight px-2">
                {challengeTitle}
              </h2>
            </div>

            {/* Hero Stats Display */}
            <div className="grid grid-cols-2 gap-3">
              {/* Wager Card */}
              <div className="flex flex-col gap-1 rounded-2xl bg-[#16181D] border border-white/5 p-4 items-center text-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-full -mr-8 -mt-8 blur-2xl" />
                <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Wager</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <p className="text-white text-2xl font-bold leading-tight">{amount.toFixed(2)}</p>
                  <span className="text-xs text-gray-500 font-medium">USDC</span>
                </div>
              </div>

              {/* Potential Win Card (Highlighted) */}
              <div className={`flex flex-col gap-1 rounded-2xl p-4 items-center text-center relative overflow-hidden ${
                betType === 'yes' 
                  ? 'bg-[#ccff00]/5 border border-[#ccff00]/40' 
                  : 'bg-red-500/5 border border-red-500/40'
              }`}>
                <div className={`absolute inset-0 bg-gradient-to-b to-transparent opacity-50 ${
                  betType === 'yes' ? 'from-[#ccff00]/10' : 'from-red-500/10'
                }`} />
                <span className={`text-xs font-semibold uppercase tracking-wider relative z-10 ${
                  betType === 'yes' ? 'text-[#ccff00]/80' : 'text-red-400/80'
                }`}>
                  Potential Payout
                </span>
                <div className="flex items-baseline gap-1 mt-1 relative z-10">
                  <p className={`text-2xl font-bold leading-tight ${
                    betType === 'yes' ? 'text-[#ccff00]' : 'text-red-400'
                  }`}>
                    +{potentialPayout.toFixed(2)}
                  </p>
                  <span className={`text-xs font-medium ${
                    betType === 'yes' ? 'text-[#ccff00]/60' : 'text-red-400/60'
                  }`}>
                    USDC
                  </span>
                </div>
              </div>
            </div>

            {/* Odds Row */}
            <div className="flex items-center justify-between bg-[#16181D] rounded-xl px-4 py-3 border border-white/5">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-gray-500" />
                <span className="text-gray-400 text-sm font-medium">Current Odds</span>
              </div>
              <span className="text-white font-bold font-mono tracking-tight">{odds.toFixed(2)}x</span>
            </div>

            {/* Transaction Breakdown Table */}
            <div className="bg-[#16181D] rounded-2xl border border-white/5 overflow-hidden">
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Bet Amount</span>
                  <span className="text-white font-medium font-mono">{amount.toFixed(2)} USDC</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Platform Fee (2%)</span>
                  <span className="text-white font-medium font-mono">{platformFee.toFixed(2)} USDC</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Network Fee</span>
                  <span className="text-white font-medium font-mono">&lt; {networkFee.toFixed(2)} USDC</span>
                </div>
              </div>
              {/* Total Divider */}
              <div className="h-px w-full bg-white/10" />
              <div className="p-4 bg-white/[0.02] flex justify-between items-center">
                <span className="text-gray-200 font-bold text-sm">Total Required</span>
                <span className="text-[#ccff00] font-extrabold text-lg font-mono">
                  {totalRequired.toFixed(2)} USDC
                </span>
              </div>
            </div>

            {/* Wallet Health Check */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#16181D] border border-white/5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#2A2E35] flex items-center justify-center text-gray-400">
                  <Wallet className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-gray-500 uppercase font-bold tracking-wide">
                    Wallet Balance
                  </span>
                  <span className="text-sm text-white font-bold">{walletBalance.toFixed(2)} USDC</span>
                </div>
              </div>
              {/* Status Badge */}
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${
                isSufficientBalance 
                  ? 'bg-[#ccff00]/10 border border-[#ccff00]/20' 
                  : 'bg-red-500/10 border border-red-500/20'
              }`}>
                <span className={`block w-2 h-2 rounded-full animate-pulse ${
                  isSufficientBalance ? 'bg-[#ccff00]' : 'bg-red-500'
                }`} />
                <span className={`text-[11px] font-bold uppercase tracking-wide ${
                  isSufficientBalance ? 'text-[#ccff00]' : 'text-red-400'
                }`}>
                  {isSufficientBalance ? 'Sufficient' : 'Insufficient'}
                </span>
              </div>
            </div>
          </div>

          {/* Sticky Action Footer */}
          <div className="flex-shrink-0 p-6 pt-2 z-20 bg-[#0F1115]/95 backdrop-blur-xl border-t border-white/5">
            <div className="flex flex-col gap-3">
              <button 
                onClick={handleConfirm}
                disabled={isProcessing || !isSufficientBalance}
                className="group relative w-full flex items-center justify-center gap-2 bg-[#ccff00] hover:bg-[#b0d90b] active:scale-[0.98] transition-all duration-200 h-14 rounded-full shadow-[0_0_20px_rgba(204,255,0,0.2)] hover:shadow-[0_0_30px_rgba(204,255,0,0.4)] overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {/* Button Shine Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 text-[#1e2210] animate-spin" />
                    <span className="relative z-10 text-[#1e2210] text-base font-extrabold tracking-wide uppercase">
                      Processing...
                    </span>
                  </>
                ) : (
                  <>
                    <span className="relative z-10 text-[#1e2210] text-base font-extrabold tracking-wide uppercase">
                      Confirm Bet
                    </span>
                    <ArrowRight className="relative z-10 w-5 h-5 text-[#1e2210]" />
                  </>
                )}
              </button>
              <button 
                onClick={onClose}
                className="w-full h-12 flex items-center justify-center text-gray-500 hover:text-white font-semibold text-sm transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Shimmer animation keyframes */}
      <style jsx>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </>
  );
}
