'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Timer, Wallet, ArrowUp, ArrowDown } from 'lucide-react';

interface QuickBetSheetProps {
  isOpen: boolean;
  onClose: () => void;
  challenge: {
    id: string;
    title: string;
    creator: {
      name: string;
      avatar: string;
      isPro?: boolean;
    };
    yesPercentage: number;
    noPercentage: number;
    timeLeft: string;
    totalVolume: string;
    totalBets: number;
  };
  onPlaceBet: (type: 'yes' | 'no', amount: number) => Promise<void>;
  userBalance: number;
}

const presetAmounts = [5, 10, 25, 50, 100];

export default function QuickBetSheet({
  isOpen,
  onClose,
  challenge,
  onPlaceBet,
  userBalance,
}: QuickBetSheetProps) {
  const [amount, setAmount] = useState(50);
  const [selectedPreset, setSelectedPreset] = useState(50);

  // Calculate potential returns based on odds
  const yesOdds = 100 / challenge.yesPercentage;
  const noOdds = 100 / challenge.noPercentage;
  const estimatedReturn = (amount * yesOdds).toFixed(2);

  const handlePresetClick = (preset: number) => {
    setAmount(preset);
    setSelectedPreset(preset);
  };

  const handleMaxClick = () => {
    setAmount(userBalance);
    setSelectedPreset(0);
  };

  const handleBet = async (type: 'yes' | 'no') => {
    await onPlaceBet(type, amount);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div className="absolute bottom-0 left-0 w-full z-50 flex flex-col items-center justify-end">
        <div className="w-full bg-[#1e2210] border-t border-white/10 rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.6)] pb-8 max-h-[90vh] flex flex-col relative overflow-hidden">
          
          {/* Handle */}
          <div className="w-full flex items-center justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing">
            <div className="h-1.5 w-12 rounded-full bg-white/20" />
          </div>

          {/* Content */}
          <div className="px-6 pb-6 pt-2 flex flex-col gap-6 overflow-y-auto no-scrollbar">
            
            {/* Header Section */}
            <div className="flex flex-col gap-4">
              {/* Title */}
              <h2 className="text-white tracking-tight text-2xl font-bold leading-tight pr-4">
                {challenge.title}
              </h2>

              {/* Creator & Timer Row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Image
                      src={challenge.creator.avatar}
                      alt={challenge.creator.name}
                      width={40}
                      height={40}
                      className="rounded-full border-2 border-primary object-cover"
                    />
                    {challenge.creator.isPro && (
                      <div className="absolute -bottom-1 -right-1 bg-primary text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-[#1e2210]">
                        PRO
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-semibold text-sm">{challenge.creator.name}</span>
                    <span className="text-white/40 text-xs font-medium">Challenge Creator</span>
                  </div>
                </div>

                {/* Time Badge */}
                <div className="flex items-center gap-1.5 bg-[#2a3016] px-3 py-1.5 rounded-full border border-white/5">
                  <Timer className="w-3.5 h-3.5 text-primary" />
                  <span className="text-primary font-mono font-bold text-sm tracking-wide">
                    {challenge.timeLeft}
                  </span>
                </div>
              </div>
            </div>

            {/* Odds Visualization */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-end mb-1">
                <span className="text-primary font-bold text-sm">{challenge.yesPercentage}% YES</span>
                <span className="text-red-400 font-bold text-sm">{challenge.noPercentage}% NO</span>
              </div>
              <div className="h-3 w-full rounded-full bg-[#2a3016] flex overflow-hidden relative">
                {/* Yes Bar */}
                <div 
                  className="h-full bg-primary relative"
                  style={{ width: `${challenge.yesPercentage}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
                </div>
                {/* No Bar */}
                <div className="h-full bg-red-500 flex-1 relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent" />
                </div>
                {/* Separator line */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-[#1e2210] -ml-0.5 z-10 transform -skew-x-12"
                  style={{ left: `${challenge.yesPercentage}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-white/40 font-medium uppercase tracking-wider">
                <span>Current Volume: {challenge.totalVolume}</span>
                <span>Total Bets: {challenge.totalBets}</span>
              </div>
            </div>

            {/* Betting Interface */}
            <div className="flex flex-col gap-4 mt-2">
              {/* Input Area */}
              <div className="bg-[#2a3016] rounded-2xl p-4 border border-white/5 focus-within:border-primary/50 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-medium text-white/60 uppercase tracking-wide">
                    Wager Amount
                  </label>
                  <span className="text-xs font-medium text-primary">
                    Est. Return: <span className="text-white font-bold ml-1">${estimatedReturn}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl text-white/40 font-light">$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => {
                      setAmount(Number(e.target.value));
                      setSelectedPreset(0);
                    }}
                    className="bg-transparent text-4xl font-bold text-white w-full outline-none placeholder-white/20 p-0 font-display border-none focus:ring-0"
                    placeholder="0"
                  />
                  <button 
                    onClick={handleMaxClick}
                    className="bg-white/10 hover:bg-white/20 active:scale-95 transition-all text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider"
                  >
                    Max
                  </button>
                </div>
              </div>

              {/* Preset Chips */}
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {presetAmounts.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => handlePresetClick(preset)}
                    className={`flex-shrink-0 h-9 min-w-[60px] flex items-center justify-center rounded-xl text-sm font-medium transition-all active:scale-95 ${
                      selectedPreset === preset
                        ? 'bg-primary text-[#1e2210] font-bold shadow-[0_0_15px_rgba(196,242,13,0.3)]'
                        : 'bg-[#2a3016] border border-white/10 hover:border-primary text-white'
                    }`}
                  >
                    ${preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4 mt-2">
              {/* YES Button */}
              <button
                onClick={() => handleBet('yes')}
                className="group relative flex flex-col items-center justify-center gap-1 bg-primary hover:bg-[#d4ff2e] active:scale-[0.98] transition-all rounded-2xl h-16 shadow-[0_4px_20px_rgba(196,242,13,0.2)]"
              >
                <span className="text-[#1e2210] text-lg font-black tracking-wide flex items-center gap-1">
                  BET YES
                  <ArrowUp className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-bold text-[#1e2210]/70 uppercase tracking-widest bg-black/5 px-2 py-0.5 rounded">
                  {yesOdds.toFixed(1)}x Payout
                </span>
              </button>

              {/* NO Button */}
              <button
                onClick={() => handleBet('no')}
                className="group relative flex flex-col items-center justify-center gap-1 bg-transparent border-2 border-red-500/50 hover:border-red-500 hover:bg-red-500/10 active:scale-[0.98] transition-all rounded-2xl h-16"
              >
                <span className="text-red-400 text-lg font-black tracking-wide flex items-center gap-1">
                  BET NO
                  <ArrowDown className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-bold text-red-400/70 uppercase tracking-widest bg-red-500/10 px-2 py-0.5 rounded">
                  {noOdds.toFixed(1)}x Payout
                </span>
              </button>
            </div>

            {/* Footer / Balance */}
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-white/40" />
                <p className="text-white/60 text-xs font-medium">
                  Balance: <span className="text-white font-bold font-mono">${userBalance.toFixed(2)} USDC</span>
                </p>
              </div>
              {amount > userBalance && (
                <div className="flex items-center gap-1 text-red-400">
                  <span className="text-[10px] font-bold uppercase">Low Balance</span>
                </div>
              )}
              <a href="#" className="text-primary text-xs font-bold hover:underline">
                Top Up
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
