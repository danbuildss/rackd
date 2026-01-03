'use client';

import { useState } from 'react';
import { 
  X, Dumbbell, Timer, Link2, Check, Coins,
  ChevronRight
} from 'lucide-react';
import Image from 'next/image';

interface ShareUser {
  id: string;
  name: string;
  domain: string;
  avatarUrl: string;
}

interface ShareChallengeSheetProps {
  isOpen: boolean;
  onClose: () => void;
  challenge: {
    id: string;
    title: string;
    pool: number;
    timeLeft: string;
    imageUrl?: string;
  };
}

// Mock users with base.eth domains
const SHARE_USERS: ShareUser[] = [
  { id: '1', name: 'CryptoKing', domain: 'cryptoking.base.eth', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCU1k2ns5-5h2bXy3ddtx0DcIvHoMc1bQtMPp9Xocl8O-Sxt3Lt2SM21yjyv3FZcBeh4qmt3RNvCI1Jk09ElI6yVVbNuIimtWg6LIc7WfRphib-P-QLlfAtTOgCFb28AHy_INDVDkKECntFKHgPbFfaDGE0sJKR0OGZIaJy8ET_AgU1JNVc_qAwzVqgaZf-PO-oK-UmVsJOCc88R6PMVkA3CPmBxuB3U0iUW5r30N8lMISC85g96T7iAAgUld7HPxWTPLGIeto44Q' },
  { id: '2', name: 'FitBuilder', domain: 'fitbuilder.base.eth', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOsqs7HwQQGMIcl2KZ7tbmUC2aaZXMufhrvnkmzFCIsgcr5AXMi-llPQdQZZ0iTIWd0-LuJjr9-n5Tp-76_QTx5BJSgP_CqjUc6K1ZuNgb0z2kZCN_tfNQzYAK6ddmh40U6IgQcORPS7YamnZ17OWJwWjqfgP8-SZOtROKmdApQPfCkMd2_t4JGWmle7mvwOhmYkfiuDGTIB1WP8zZleWIizVPC7gjDF2z8-XXyGipQcQhKeOsMhx4pu5lVXy84aEgnmPWbWbtcQ' },
  { id: '3', name: 'GymWhale', domain: 'gymwhale.base.eth', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcsCQ6NrlSxRQTD4Pr5zI8IqO4psRn96K0V5f-D9Us7sue-Q-S7xJ7f0lyBL_4ZUeH4ghdr74WkiCiECDADgoX2HpA45uy41Fwm83pttGucsUwSG1J2kl0PidYicslQpz6DiJ2mc5cto0ex_b-Sa-g7JcgqVZGARKBjTG92n_EcQkSXd0GSzPRrLab1CZPHtb70RIEUeBRcwU4y4fc5fkP97lR-SVwXtcXdOF6AO4fWnoh0UiZ_Is3Y9FOnGIYXrgPa6bPiBqzmg' },
];

export default function ShareChallengeSheet({
  isOpen,
  onClose,
  challenge,
}: ShareChallengeSheetProps) {
  const [copied, setCopied] = useState(false);
  // Format: rackd/[challenge-name]
  const shareUrl = `rackd/${challenge.id}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleUserShare = (userId: string) => {
    // Handle sending challenge to specific user
    console.log('Sharing with user:', userId);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Bottom Sheet Container */}
      <div className="relative z-10 w-full max-w-md bg-[#1e2210] rounded-t-2xl border-t-4 border-[#ccff00] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom duration-300">
        
        {/* Drag Handle */}
        <div className="flex w-full flex-col items-center pt-3 pb-1 bg-[#1e2210] shrink-0">
          <div className="h-1.5 w-12 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#1e2210] shrink-0">
          <h2 className="text-white text-xl font-bold leading-tight tracking-tight">
            Share Challenge
          </h2>
          <button 
            onClick={onClose}
            className="flex items-center justify-center h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar pb-8">
          <div className="flex flex-col gap-6 px-4 pt-2">
            
            {/* Mini Challenge Preview Card */}
            <div className="flex items-center gap-4 bg-[#2a301a] rounded-xl p-3 pr-4 border border-white/5 shadow-sm">
              <div className="relative shrink-0">
                <div 
                  className="bg-center bg-no-repeat bg-cover rounded-xl h-16 w-16 shadow-inner bg-stone-800"
                  style={{ 
                    backgroundImage: challenge.imageUrl 
                      ? `url("${challenge.imageUrl}")` 
                      : 'linear-gradient(135deg, #2a301a 0%, #1e2210 100%)' 
                  }}
                />
                <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full border-2 border-[#2a301a] bg-[#ccff00] flex items-center justify-center">
                  <Dumbbell className="w-3.5 h-3.5 text-black" />
                </div>
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <p className="text-white text-base font-bold leading-tight truncate">
                  {challenge.title}
                </p>
                <p className="text-[#ccff00] text-sm font-semibold mt-1">
                  Pool: {challenge.pool.toLocaleString()} RACKD
                </p>
              </div>
              <div className="shrink-0 flex flex-col items-end">
                <span className="flex items-center gap-1 text-xs font-medium text-white/60 bg-white/5 px-2 py-1 rounded-md">
                  <Timer className="w-3.5 h-3.5" />
                  {challenge.timeLeft}
                </span>
              </div>
            </div>

            {/* Share with Friends Section */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider ml-1">
                  Share with Friends
                </label>
                <button className="text-xs text-[#ccff00] font-bold hover:text-white transition-colors">
                  See All
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {SHARE_USERS.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => handleUserShare(user.id)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#2a301a] hover:bg-[#2f3418] border border-transparent hover:border-white/10 transition-all active:scale-[0.98]"
                  >
                    <div className="relative size-10 rounded-full overflow-hidden">
                      <Image
                        src={user.avatarUrl}
                        alt={user.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col flex-1 min-w-0 text-left">
                      <p className="text-white text-sm font-bold truncate">{user.name}</p>
                      <p className="text-white/50 text-xs truncate">{user.domain}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/30" />
                  </button>
                ))}
              </div>
            </div>

            {/* Referral Bonus Action Panel */}
            <div className="rounded-xl border border-[#ccff00]/30 bg-[#ccff00]/5 p-4 flex flex-row items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <Coins className="w-[18px] h-[18px] text-[#ccff00]" />
                  <p className="text-white text-sm font-bold">Referral Bonus</p>
                </div>
                <p className="text-white/70 text-sm leading-normal pl-[26px]">
                  Earn 5% of trading fees from your referrals.
                </p>
              </div>
              <svg className="w-5 h-5 text-[#ccff00]/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Copy Link Input */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider ml-1">
                Challenge Link
              </label>
              <div className="flex items-center gap-2 rounded-xl bg-[#2a301a] p-1.5 border border-white/10 group focus-within:border-[#ccff00]/50 transition-colors">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-white/5 text-white/60">
                  <Link2 className="w-5 h-5" />
                </div>
                <input 
                  type="text" 
                  readOnly 
                  value={shareUrl}
                  className="bg-transparent border-none text-white text-sm font-medium flex-1 focus:ring-0 px-2 min-w-0 truncate"
                />
                <button 
                  onClick={handleCopy}
                  className="bg-[#ccff00] hover:bg-[#b0d90b] text-[#1e2210] h-10 px-4 rounded-lg text-sm font-bold transition-colors active:scale-95 flex items-center gap-1"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    'Copy'
                  )}
                </button>
              </div>
            </div>

            {/* Extra padding for bottom safe area */}
            <div className="h-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
