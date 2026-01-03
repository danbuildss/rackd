'use client';

import { useState } from 'react';
import { 
  ArrowRight, Dumbbell, Bitcoin, Users, 
  Trophy, PiggyBank, Percent, ExternalLink 
} from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
  onSkip?: () => void;
  onConnectWallet?: (wallet: string) => void;
}

export default function Onboarding({ onComplete, onSkip, onConnectWallet }: OnboardingProps) {
  const [currentScreen, setCurrentScreen] = useState(0);

  const goNext = () => {
    if (currentScreen < 3) {
      setCurrentScreen(currentScreen + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    if (onSkip) {
      onSkip();
    } else {
      onComplete();
    }
  };

  const handleWalletConnect = (wallet: string) => {
    if (onConnectWallet) {
      onConnectWallet(wallet);
    }
    onComplete();
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 0:
        return <Screen1Welcome onNext={goNext} />;
      case 1:
        return <Screen2HowItWorks onNext={goNext} onSkip={handleSkip} />;
      case 2:
        return <Screen3EarnRewards onNext={goNext} onSkip={handleSkip} />;
      case 3:
        return <Screen4Connect onConnect={handleWalletConnect} onSkip={handleSkip} />;
      default:
        return <Screen1Welcome onNext={goNext} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1e2210]">
      {renderScreen()}
    </div>
  );
}

// Screen 1: Welcome
function Screen1Welcome({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(196, 242, 13, 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(196, 242, 13, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)',
          }}
        />
        {/* Glow Spots */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#1e2210] via-[#1e2210]/80 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 pb-10">
        <div className="h-8" />

        {/* Logo Section */}
        <div className="flex-1 flex items-center justify-center flex-col gap-8">
          <div className="relative group">
            {/* Outer Glow Ring */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-primary/10 rounded-full blur opacity-75 animate-pulse" />
            
            {/* Logo Container */}
            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-3xl bg-[#2a2f1b] border border-primary/20 flex items-center justify-center shadow-[0_0_30px_-5px_rgba(196,242,13,0.3)] overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop')`,
                }}
              />
              <Dumbbell className="w-16 h-16 md:w-20 md:h-20 text-primary drop-shadow-[0_0_10px_rgba(196,242,13,0.8)]" />
              {/* Glitch effect line */}
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary/50 shadow-[0_0_5px_#c4f20d]" />
            </div>
          </div>
        </div>

        {/* Text & Action Section */}
        <div className="flex flex-col items-center gap-6 w-full max-w-md mx-auto">
          <div className="text-center space-y-3">
            <h1 className="text-white tracking-tight text-4xl md:text-5xl font-extrabold leading-[1.1]">
              Stack Plates. <br />
              <span className="text-primary">Rack Cash.</span>
            </h1>
            <p className="text-gray-400 text-lg font-medium leading-relaxed px-4">
              The first social prediction market for fitness. Bet on gains, not just games.
            </p>
          </div>

          <div className="h-4" />

          <button 
            onClick={onNext}
            className="w-full group relative flex items-center justify-center overflow-hidden rounded-xl h-14 bg-primary text-[#1e2210] text-lg font-bold tracking-wide transition-all hover:shadow-[0_0_20px_rgba(196,242,13,0.4)] active:scale-[0.98]"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10 flex items-center gap-2">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </span>
          </button>

          <p className="text-xs text-gray-600 text-center mt-2">
            By continuing, you agree to our Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

// Screen 2: How It Works
function Screen2HowItWorks({ onNext, onSkip }: { onNext: () => void; onSkip: () => void }) {
  const features = [
    {
      icon: Dumbbell,
      title: 'Create Challenges',
      description: 'Set your own workout targets and push limits.',
    },
    {
      icon: Bitcoin,
      title: 'Stake Crypto',
      description: 'Put skin in the game by locking funds.',
    },
    {
      icon: Users,
      title: 'Community Bets',
      description: 'Let friends wager on your success or failure.',
    },
  ];

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto">
      {/* Header */}
      <div className="flex w-full items-center justify-between px-6 py-6 z-10">
        <div className="w-10" />
        {/* Page Indicators */}
        <div className="flex items-center justify-center gap-3">
          <div className="h-2 w-2 rounded-full bg-[#5d6831]" />
          <div className="h-2 w-8 rounded-full bg-primary transition-all duration-300" />
          <div className="h-2 w-2 rounded-full bg-[#5d6831]" />
        </div>
        <button 
          onClick={onSkip}
          className="w-10 text-sm font-semibold text-white/60 hover:text-white transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Hero Section */}
      <div className="relative w-full px-6 py-4 flex-shrink-0">
        <div className="relative w-full aspect-[4/5] sm:aspect-square rounded-3xl overflow-hidden bg-gradient-to-b from-[#2a301a] to-[#1e2210] border border-white/5">
          <div 
            className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-90 mix-blend-overlay"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDs_nIlTN2PHIKfLhshbdeEo62K76WXVpQt8vxsZbN4kZAL003UKmalSkbM8lnMTlAm3eMveD0lRlFzD1r7SguZ-Zx6EgJKv9vFiEPEco4a6IKtEILLgtiweeQ34d94NEyk8vEAyXODLIpQa47-fghYfumweJNYtXFX1kUEVMoV-zKBcdkmQ-2fq0yxo2ql7IbOSr_3vm3bQc2hNM613xAMq0ZoQeZv-Fys1bOu3lwxM9H50tjT6slkKc60QxgRYXgP0azNNybmIQ')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e2210] via-transparent to-transparent" />

          {/* Floating UI Element 1 */}
          <div className="absolute top-8 right-6 bg-[#1e2210]/80 backdrop-blur-md border border-primary/30 rounded-lg p-3 shadow-lg transform rotate-6 animate-pulse">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Bitcoin className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Total Stake</p>
                <p className="text-sm font-bold text-white leading-none">500 USDC</p>
              </div>
            </div>
          </div>

          {/* Floating UI Element 2 */}
          <div className="absolute bottom-12 left-6 bg-primary/90 backdrop-blur-md rounded-xl p-3 shadow-[0_0_15px_rgba(196,242,13,0.3)] transform -rotate-3">
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <span className="text-[10px] text-[#1f2310] font-bold uppercase">Your Odds</span>
                <span className="text-lg font-black text-[#1f2310] leading-none">+250%</span>
              </div>
              <div className="h-8 w-px bg-[#1f2310]/20" />
              <svg className="w-5 h-5 text-[#1f2310]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1 px-6 pb-6 pt-2">
        <h1 className="text-white tracking-tight text-[32px] font-extrabold leading-tight pb-6 pt-2">
          Bet on Real <span className="text-primary">Workouts</span>
        </h1>

        {/* Feature List */}
        <div className="flex flex-col gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex items-start gap-4 group">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-[#2a301a] group-hover:bg-primary/20 transition-colors border border-[#5d6831]/30">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col gap-1 pt-1">
                  <p className="text-primary text-base font-bold leading-none">{feature.title}</p>
                  <p className="text-gray-400 text-sm font-medium leading-normal">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex-1" />

        {/* Bottom Action */}
        <div className="mt-8 pb-6">
          <button 
            onClick={onNext}
            className="w-full relative overflow-hidden rounded-xl h-14 bg-primary text-[#1f2310] text-lg font-bold tracking-wide shadow-[0_0_20px_rgba(196,242,13,0.2)] hover:shadow-[0_0_30px_rgba(196,242,13,0.4)] transition-all active:scale-[0.98]"
          >
            <span className="relative z-10">NEXT</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Screen 3: Earn Rewards
function Screen3EarnRewards({ onNext, onSkip }: { onNext: () => void; onSkip: () => void }) {
  const features = [
    {
      icon: Dumbbell,
      title: 'Complete challenges',
      description: 'Hit your goals, get paid rewards.',
    },
    {
      icon: PiggyBank,
      title: 'Win the pot',
      description: 'Profit when others miss their targets.',
    },
    {
      icon: Percent,
      title: 'Low 2% platform fee',
      description: 'Keep almost all of your winnings.',
    },
  ];

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-hidden max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-6 pb-2 z-20">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-white/20" />
          <div className="h-2 w-2 rounded-full bg-white/20" />
          <div className="h-2 w-8 rounded-full bg-primary" />
        </div>
        <button 
          onClick={onSkip}
          className="text-sm font-bold text-primary hover:text-primary/80 transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full overflow-y-auto no-scrollbar pb-32">
        {/* Hero Illustration */}
        <div className="relative w-full aspect-[4/3] flex items-center justify-center mt-4 mb-2">
          <div className="absolute w-64 h-64 bg-primary/20 blur-[80px] rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div 
            className="relative w-64 h-64 z-10 bg-center bg-contain bg-no-repeat animate-pulse"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAfIipYzB_SuKUAL1LH88ab05txBZX7YjtTxTqJK6BgTrCNIeMoKCZBR2i-i41YhC9e_ejJIbi-QhPPq32_tRb-_XeiUsy3CZBFpxj38Xrfx4VYeyqHGm49wVbG4Qt7KSAx_L_v6ZefGKpUvv74y0QuYMEFBTVRnPVlDX2OJ6_Q4Y-kntwd4osS8SE-D8g3-BFpSyvDyj30i6McfKcTQd-uI27mLmRpSyq1ccuwvi8PoJrMZ99__raj9g7iYAZrdgtNph1d-5iaMA')`,
              maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
            }}
          />
          {/* Floating Stat Badge */}
          <div className="absolute -bottom-4 z-20 bg-[#2C3218]/90 backdrop-blur-md border border-white/10 py-2.5 px-5 rounded-full shadow-xl flex items-center gap-3 transform hover:scale-105 transition-transform duration-300">
            <div className="bg-primary/20 p-1 rounded-full">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <span className="text-white text-sm font-bold tracking-wide">$142k Total Volume</span>
          </div>
        </div>

        {/* Text Content */}
        <div className="px-6 mt-12 mb-6 text-center">
          <h1 className="text-white text-[32px] font-extrabold leading-tight tracking-tight mb-3">
            Win Real Money
          </h1>
          <p className="text-gray-400 text-base font-medium">
            Turn your sweat into equity with RACKD.
          </p>
        </div>

        {/* Feature List */}
        <div className="px-6 flex flex-col gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group flex items-center gap-4 p-4 rounded-xl bg-[#2C3218]/40 border border-white/5 hover:bg-[#2C3218]/60 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#2C3218] flex items-center justify-center shadow-inner">
                  <Icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-lg leading-tight">{feature.title}</span>
                  <span className="text-gray-400 text-xs leading-tight mt-1">{feature.description}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 inset-x-0 w-full p-6 bg-gradient-to-t from-[#1e2210] via-[#1e2210]/95 to-transparent z-30 max-w-md mx-auto">
        <button 
          onClick={onNext}
          className="w-full bg-primary hover:bg-primary/90 text-[#1e2210] font-extrabold text-lg py-4 rounded-xl shadow-[0_0_20px_rgba(196,242,13,0.3)] hover:shadow-[0_0_30px_rgba(196,242,13,0.5)] transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 group"
        >
          Next
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}

// Screen 4: Connect Wallet
function Screen4Connect({ onConnect, onSkip }: { onConnect: (wallet: string) => void; onSkip: () => void }) {
  const wallets = [
    {
      id: 'metamask',
      name: 'MetaMask',
      subtitle: 'Popular',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWTJFBmvbyRiJdKkYqHPxtqf6jQX9FyIpIIZ6LDCs6mZgAfS8nHey8eFotwpA7tXM7_15rv92fykd2AYUQgS7D7bPRgfy2OUu6tC8YFKSUbQfBldgQGDZkHmu7uiQHAfrGbCcobfAi08ua6ZEY0nI5JbgCg_24twaGitj5lTZCspwd22AlyD9Q48EC7yx6eBrnlKRo-X3eHhurm0SVUpDWt3l5YlRKNXoD-kTi4LuUbB9-uwBgS3plC8tKeWttpbOiLsRIkMXXUA',
      bgColor: 'bg-white/10',
    },
    {
      id: 'coinbase',
      name: 'Coinbase',
      subtitle: 'Connect',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmLe0l9gz8ajZSMsWA_ypXhz9xAD8427tpTPk8wL5bVyytpirhDXd2gy1N4RB9BLzNSuZHQPFKt8GTdVWAgLq1jlpNV3bwO2xl1LXB0RiJQ7WIP3wMUQPN7WLvDzhBhb7EhPDh2JV08oTyzzg3x4tl54d1rCMZWN_z4OIUWNIFn70uQxce_vZx9JRSIJBwYvO2DbJJve00Ve52h-Pd7Chz6JuD2TRA9aX58kXwMNIP5Cmv-Q4P4jA_TWeZbLmRxy7DAy5eGVkOdA',
      bgColor: 'bg-blue-600/20',
    },
    {
      id: 'rainbow',
      name: 'Rainbow',
      subtitle: 'Connect',
      isGradient: true,
    },
    {
      id: 'walletconnect',
      name: 'WalletConnect',
      subtitle: 'Scan QR',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0RdEFIKAuZDZyl1YCEgyyRUFtj9iNcvUGtFf_GLQ39jIVNwaUzcWEtGmnaLpHyETIG0CQiK759hrGD3eLfTVLmfZXLRVujrjKvYuFIdZbUQzNZqLh9yijleWVi8UCSzne2cBne1xCGB8ojR_oWqyYLo0BDsaM7LPb2tLWV10eIkIKkcIwFt_fvPFAhpstcHYF3PyNLC7iCltvQ7NlZCCoYiADAoucMWoURMrSaarDreJPvRlrBmvx_2IbZHHlhlDfFFfU3LI_bQ',
      bgColor: 'bg-blue-400/10',
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Ambient Background Effects */}
      <div className="fixed top-[-20%] right-[-10%] w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-20%] w-[250px] h-[250px] bg-primary/10 rounded-full blur-[80px] pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col flex-grow px-6 py-8 max-w-md mx-auto w-full h-full justify-between">
        {/* Header */}
        <div className="flex flex-col items-center pt-8 mb-8">
          <h1 className="text-white tracking-tight text-[40px] font-extrabold leading-[1.1] text-center mb-4">
            Ready to <span className="text-primary">RACKD</span>?
          </h1>
          <p className="text-white/70 text-base font-medium leading-relaxed text-center max-w-xs">
            Sync your crypto wallet to stake on your workouts. No wallet? No problem, browse first.
          </p>
        </div>

        {/* Wallet Grid */}
        <div className="grid grid-cols-2 gap-4 w-full mb-8">
          {wallets.map((wallet) => (
            <button
              key={wallet.id}
              onClick={() => onConnect(wallet.id)}
              className="group relative flex flex-col items-center justify-center gap-4 p-6 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-full ${wallet.bgColor || 'bg-white/10'} flex items-center justify-center p-2 group-hover:bg-white/20 transition-colors overflow-hidden`}>
                {wallet.isGradient ? (
                  <div 
                    className="w-full h-full rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #FF0000 0%, #FF9A00 10%, #D0DE21 20%, #4FD09E 30%, #309FDC 40%, #0000FF 50%, #8D179A 60%)',
                    }}
                  />
                ) : (
                  <div 
                    className="w-full h-full bg-center bg-contain bg-no-repeat"
                    style={{ backgroundImage: `url("${wallet.logo}")` }}
                  />
                )}
              </div>
              <div className="text-center">
                <p className="text-white text-lg font-bold leading-tight">{wallet.name}</p>
                <p className={`text-xs font-medium mt-1 ${wallet.id === 'metamask' ? 'text-primary/80' : 'text-white/40'}`}>
                  {wallet.subtitle}
                </p>
              </div>
              {wallet.id === 'metamask' && (
                <ExternalLink className="absolute top-4 right-4 w-4 h-4 text-white/20 group-hover:text-primary transition-colors" />
              )}
            </button>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col gap-6 mt-auto">
          <button 
            onClick={onSkip}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl h-14 px-4 bg-transparent border-2 border-white/10 text-white hover:bg-white/5 hover:border-white/30 transition-all duration-200 group"
          >
            <span className="text-base font-bold tracking-wide">Browse as Guest</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-white/40 text-xs font-normal leading-normal text-center">
            By connecting, you agree to our{' '}
            <a href="#" className="text-primary/70 hover:text-primary underline decoration-primary/30 underline-offset-4 transition-colors">
              Terms of Service
            </a>{' '}
            &{' '}
            <a href="#" className="text-primary/70 hover:text-primary underline decoration-primary/30 underline-offset-4 transition-colors">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
