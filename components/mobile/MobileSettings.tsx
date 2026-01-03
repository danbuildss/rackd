"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
    ArrowLeft,
    User,
    Wallet,
    Bell,
    ArrowRightCircle,
    DollarSign,
    Globe,
    Clock,
    PenTool,
    Key,
    Trophy,
    Flame,
    Megaphone,
    ExternalLink,
    Star,
    Trash2,
    UserMinus,
    Heart,
    Mail,
    Phone,
    MapPin,
    Shield,
    CreditCard,
    Plus,
    Copy,
    Check,
    X,
    HelpCircle,
    FileText,
    Lock,
    MessageCircle,
    ChevronRight
} from "lucide-react";

// Toggle Switch Component
const ToggleSwitch = ({ isOn, onToggle }: { isOn: boolean; onToggle: () => void }) => (
    <button
        onClick={onToggle}
        className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
            isOn ? 'bg-primary' : 'bg-neutral-700'
        }`}
    >
        <span
            className={`pointer-events-none inline-block h-6 w-6 transform rounded-full shadow ring-0 transition duration-200 ease-in-out ${
                isOn ? 'translate-x-5 bg-[#0a0d06]' : 'translate-x-0 bg-white'
            }`}
        />
    </button>
);

// Settings Row Component
const SettingsRow = ({
    icon: Icon,
    label,
    value,
    iconBg = 'bg-primary/20 text-primary',
    showArrow = true,
    onClick
}: {
    icon: React.ElementType;
    label: string;
    value?: string;
    iconBg?: string;
    showArrow?: boolean;
    onClick?: () => void;
}) => (
    <div 
        className="group flex items-center gap-4 p-4 active:bg-white/5 transition-colors cursor-pointer border-b border-white/5 last:border-b-0"
        onClick={onClick}
    >
        <div className={`flex items-center justify-center rounded-full shrink-0 size-10 ${iconBg}`}>
            <Icon className="w-5 h-5" />
        </div>
        <div className="flex flex-1 items-center justify-between">
            <p className="text-base font-medium text-white">{label}</p>
            {value && <span className="text-sm text-white/50 mr-2">{value}</span>}
        </div>
        {showArrow && <ChevronRight className="w-5 h-5 text-white/30" />}
    </div>
);

// Settings Row with Toggle
const SettingsToggleRow = ({
    icon: Icon,
    label,
    isOn,
    onToggle,
    iconBg = 'bg-white/5 text-white'
}: {
    icon: React.ElementType;
    label: string;
    isOn: boolean;
    onToggle: () => void;
    iconBg?: string;
}) => (
    <div className="group flex items-center gap-4 p-4 justify-between border-b border-white/5 last:border-b-0">
        <div className="flex items-center gap-4">
            <div className={`flex items-center justify-center rounded-full shrink-0 size-10 ${iconBg}`}>
                <Icon className="w-5 h-5" />
            </div>
            <p className="text-base font-medium text-white">{label}</p>
        </div>
        <ToggleSwitch isOn={isOn} onToggle={onToggle} />
    </div>
);

// About Row Component
const AboutRow = ({
    label,
    icon: Icon,
    isExternal = false,
    onClick
}: {
    label: string;
    icon?: React.ElementType;
    isExternal?: boolean;
    onClick?: () => void;
}) => (
    <div 
        className="group flex items-center gap-4 p-4 active:bg-white/5 transition-colors cursor-pointer border-b border-white/5 last:border-b-0"
        onClick={onClick}
    >
        <p className="text-base font-medium flex-1 text-white">{label}</p>
        {Icon ? (
            <Icon className="w-5 h-5 text-white/30" />
        ) : isExternal ? (
            <ExternalLink className="w-5 h-5 text-white/30" />
        ) : (
            <ChevronRight className="w-5 h-5 text-white/30" />
        )}
    </div>
);

// Danger Row Component
const DangerRow = ({
    icon: Icon,
    label,
    onClick
}: {
    icon: React.ElementType;
    label: string;
    onClick?: () => void;
}) => (
    <div 
        className="group flex items-center gap-4 p-4 active:bg-red-500/10 transition-colors cursor-pointer border-b border-white/5 last:border-b-0"
        onClick={onClick}
    >
        <div className="flex items-center justify-center rounded-full bg-red-500/10 text-red-500 shrink-0 size-10">
            <Icon className="w-5 h-5" />
        </div>
        <p className="text-base font-medium text-red-500 flex-1">{label}</p>
    </div>
);

// Sub-page header component
const SubPageHeader = ({ title, onBack }: { title: string; onBack: () => void }) => (
    <header className="sticky top-0 z-50 bg-[#0a0d06]/90 backdrop-blur-md border-b border-white/5 pb-2 pt-4 px-4">
        <div className="flex items-center justify-between h-12">
            <button 
                onClick={onBack}
                className="flex items-center justify-center size-10 rounded-full hover:bg-white/5 active:scale-95 transition-all text-primary"
            >
                <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold tracking-tight text-white">{title}</h1>
            <div className="size-10" />
        </div>
    </header>
);

// Profile Details Page
const ProfileDetailsPage = ({ onBack }: { onBack: () => void }) => {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex flex-col min-h-screen bg-[#0a0d06]">
            <SubPageHeader title="Profile Details" onBack={onBack} />
            <div className="flex-1 p-4 space-y-6">
                {/* Profile Picture */}
                <div className="flex flex-col items-center gap-4 py-6">
                    <div className="relative">
                        <div className="size-24 rounded-full bg-gradient-to-br from-primary to-primary/50 p-1">
                            <div className="size-full rounded-full bg-[#1a1f10] flex items-center justify-center">
                                <User className="w-10 h-10 text-primary" />
                            </div>
                        </div>
                        <button className="absolute bottom-0 right-0 size-8 rounded-full bg-primary text-[#0a0d06] flex items-center justify-center">
                            <PenTool className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-white">@you</h2>
                        <p className="text-[#8a9a5c] text-sm">Member since Dec 2025</p>
                    </div>
                </div>

                {/* Details */}
                <div className="bg-[#1a1f10] rounded-2xl overflow-hidden border border-white/5">
                    <div className="p-4 border-b border-white/5">
                        <label className="text-xs text-[#8a9a5c] uppercase tracking-wider">Display Name</label>
                        <input 
                            type="text" 
                            defaultValue="@you" 
                            className="w-full bg-transparent text-white text-lg font-medium mt-1 outline-none"
                        />
                    </div>
                    <div className="p-4 border-b border-white/5">
                        <label className="text-xs text-[#8a9a5c] uppercase tracking-wider">Email</label>
                        <div className="flex items-center gap-2 mt-1">
                            <Mail className="w-4 h-4 text-[#8a9a5c]" />
                            <input 
                                type="email" 
                                defaultValue="user@example.com" 
                                className="flex-1 bg-transparent text-white text-lg font-medium outline-none"
                            />
                        </div>
                    </div>
                    <div className="p-4 border-b border-white/5">
                        <label className="text-xs text-[#8a9a5c] uppercase tracking-wider">Phone</label>
                        <div className="flex items-center gap-2 mt-1">
                            <Phone className="w-4 h-4 text-[#8a9a5c]" />
                            <input 
                                type="tel" 
                                defaultValue="+1 (555) 123-4567" 
                                className="flex-1 bg-transparent text-white text-lg font-medium outline-none"
                            />
                        </div>
                    </div>
                    <div className="p-4">
                        <label className="text-xs text-[#8a9a5c] uppercase tracking-wider">Location</label>
                        <div className="flex items-center gap-2 mt-1">
                            <MapPin className="w-4 h-4 text-[#8a9a5c]" />
                            <input 
                                type="text" 
                                defaultValue="New York, USA" 
                                className="flex-1 bg-transparent text-white text-lg font-medium outline-none"
                            />
                        </div>
                    </div>
                </div>

                <button className="w-full bg-primary text-[#0a0d06] font-bold py-4 rounded-2xl active:scale-[0.98] transition-transform">
                    Save Changes
                </button>
            </div>
        </div>
    );
};

// Wallet Page
const WalletPage = ({ onBack }: { onBack: () => void }) => {
    const [copied, setCopied] = useState(false);
    const walletAddress = "0x3f7a8b2c9d1e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8a2";
    
    const handleCopy = () => {
        navigator.clipboard.writeText(walletAddress);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex flex-col min-h-screen bg-[#0a0d06]">
            <SubPageHeader title="Wallet" onBack={onBack} />
            <div className="flex-1 p-4 space-y-6">
                {/* Connected Wallet */}
                <div className="bg-[#1a1f10] rounded-2xl p-5 border border-primary/30">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="size-12 rounded-full bg-blue-600 flex items-center justify-center">
                            <Shield className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="text-white font-bold">Base Wallet</p>
                            <div className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-green-500" />
                                <span className="text-green-500 text-sm">Connected</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-black/30 rounded-xl p-3 flex items-center justify-between">
                        <code className="text-[#8a9a5c] text-sm font-mono truncate flex-1">
                            {walletAddress.slice(0, 10)}...{walletAddress.slice(-8)}
                        </code>
                        <button 
                            onClick={handleCopy}
                            className="ml-2 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                        >
                            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-white/50" />}
                        </button>
                    </div>
                </div>

                {/* Balance */}
                <div className="bg-[#1a1f10] rounded-2xl p-5 border border-white/5">
                    <p className="text-[#8a9a5c] text-sm mb-2">Available Balance</p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold text-white">$1,420.69</span>
                        <span className="text-[#8a9a5c]">USD</span>
                    </div>
                    <div className="flex gap-3 mt-4">
                        <button className="flex-1 bg-primary text-[#0a0d06] font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                            <Plus className="w-5 h-5" />
                            Deposit
                        </button>
                        <button className="flex-1 bg-white/10 text-white font-bold py-3 rounded-xl">
                            Withdraw
                        </button>
                    </div>
                </div>

                {/* Payment Methods */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">Payment Methods</h3>
                    <div className="bg-[#1a1f10] rounded-2xl overflow-hidden border border-white/5">
                        <div className="flex items-center gap-4 p-4 border-b border-white/5">
                            <div className="size-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                                <CreditCard className="w-5 h-5 text-blue-500" />
                            </div>
                            <div className="flex-1">
                                <p className="text-white font-medium">Visa •••• 4242</p>
                                <p className="text-[#8a9a5c] text-sm">Expires 12/26</p>
                            </div>
                            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">Default</span>
                        </div>
                        <button className="w-full flex items-center justify-center gap-2 p-4 text-primary font-medium">
                            <Plus className="w-5 h-5" />
                            Add Payment Method
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Notification Settings Page
const NotificationSettingsPage = ({ onBack }: { onBack: () => void }) => {
    const [pushEnabled, setPushEnabled] = useState(true);
    const [emailEnabled, setEmailEnabled] = useState(true);
    const [challengeUpdates, setChallengeUpdates] = useState(true);
    const [newBets, setNewBets] = useState(true);
    const [marketing, setMarketing] = useState(false);
    const [winnings, setWinnings] = useState(true);
    const [reminders, setReminders] = useState(true);

    return (
        <div className="flex flex-col min-h-screen bg-[#0a0d06]">
            <SubPageHeader title="Notifications" onBack={onBack} />
            <div className="flex-1 p-4 space-y-6">
                {/* Push Notifications */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">Delivery</h3>
                    <div className="bg-[#1a1f10] rounded-2xl overflow-hidden border border-white/5">
                        <SettingsToggleRow 
                            icon={Bell} 
                            label="Push Notifications" 
                            isOn={pushEnabled} 
                            onToggle={() => setPushEnabled(!pushEnabled)} 
                        />
                        <SettingsToggleRow 
                            icon={Mail} 
                            label="Email Notifications" 
                            isOn={emailEnabled} 
                            onToggle={() => setEmailEnabled(!emailEnabled)} 
                        />
                    </div>
                </div>

                {/* Categories */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">Categories</h3>
                    <div className="bg-[#1a1f10] rounded-2xl overflow-hidden border border-white/5">
                        <SettingsToggleRow 
                            icon={Trophy} 
                            label="Challenge Updates" 
                            isOn={challengeUpdates} 
                            onToggle={() => setChallengeUpdates(!challengeUpdates)} 
                        />
                        <SettingsToggleRow 
                            icon={Flame} 
                            label="New Bets" 
                            isOn={newBets} 
                            onToggle={() => setNewBets(!newBets)} 
                        />
                        <SettingsToggleRow 
                            icon={DollarSign} 
                            label="Winnings & Payouts" 
                            isOn={winnings} 
                            onToggle={() => setWinnings(!winnings)} 
                        />
                        <SettingsToggleRow 
                            icon={Clock} 
                            label="Challenge Reminders" 
                            isOn={reminders} 
                            onToggle={() => setReminders(!reminders)} 
                        />
                        <SettingsToggleRow 
                            icon={Megaphone} 
                            label="Marketing & Promos" 
                            isOn={marketing} 
                            onToggle={() => setMarketing(!marketing)} 
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

// Terms of Service Page
const TermsOfServicePage = ({ onBack }: { onBack: () => void }) => (
    <div className="flex flex-col min-h-screen bg-[#0a0d06]">
        <SubPageHeader title="Terms of Service" onBack={onBack} />
        <div className="flex-1 p-4 pb-24">
            <div className="prose prose-invert max-w-none">
                <p className="text-[#8a9a5c] text-sm mb-6">Last updated: January 1, 2026</p>
                
                <h2 className="text-xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    By accessing and using RACKD ("the Platform"), you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our services. These terms constitute a legally binding agreement between you and RACKD.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">2. Eligibility Requirements</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    You must be at least 18 years of age to use RACKD. By using our Platform, you represent and warrant that you meet this age requirement and have the legal capacity to enter into binding agreements. Users must also comply with all applicable local, state, national, and international laws and regulations regarding online betting and cryptocurrency transactions.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">3. Account Registration</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    To access certain features of the Platform, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete. You are solely responsible for safeguarding your account credentials and for all activities that occur under your account.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">4. Betting and Challenges</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    RACKD facilitates peer-to-peer fitness challenges with monetary stakes. All bets placed through the Platform are final once confirmed. Users acknowledge that challenge outcomes are determined by proof submission and verification processes. RACKD reserves the right to void any bet or challenge that violates our fair play policies or appears to involve fraudulent activity.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">5. Financial Transactions</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    All deposits and withdrawals are processed through secure blockchain transactions on the Base network. RACKD charges a platform fee on winnings as disclosed at the time of challenge creation. Users are responsible for any network fees associated with cryptocurrency transactions. We are not responsible for losses due to user error in wallet addresses or transaction details.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">6. Prohibited Conduct</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    Users are prohibited from: engaging in fraudulent proof submissions, manipulating challenge outcomes, creating multiple accounts to exploit promotions, using automated systems or bots, harassing other users, or any other conduct that disrupts the fair operation of the Platform. Violation of these terms may result in immediate account termination and forfeiture of funds.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">7. Intellectual Property</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    The RACKD name, logo, and all related marks, images, and content are the exclusive property of RACKD. Users may not copy, modify, distribute, or create derivative works from any Platform content without express written permission. User-generated content remains the property of the user, but by posting, users grant RACKD a license to display such content.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">8. Limitation of Liability</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    RACKD provides the Platform "as is" without warranties of any kind. We are not liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Platform. Our total liability shall not exceed the amount of fees paid by you to RACKD in the twelve months preceding the claim.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">9. Modifications to Terms</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    RACKD reserves the right to modify these Terms of Service at any time. We will notify users of material changes through the Platform or via email. Continued use of the Platform after such modifications constitutes acceptance of the updated terms.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">10. Contact Information</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    For questions about these Terms of Service, please contact our legal team at legal@rackd.io or through our in-app support system.
                </p>
            </div>
        </div>
    </div>
);

// Privacy Policy Page
const PrivacyPolicyPage = ({ onBack }: { onBack: () => void }) => (
    <div className="flex flex-col min-h-screen bg-[#0a0d06]">
        <SubPageHeader title="Privacy Policy" onBack={onBack} />
        <div className="flex-1 p-4 pb-24">
            <div className="prose prose-invert max-w-none">
                <p className="text-[#8a9a5c] text-sm mb-6">Last updated: January 1, 2026</p>
                
                <h2 className="text-xl font-bold text-white mb-4">1. Introduction</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    At RACKD, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and services. Please read this policy carefully to understand our practices regarding your personal data.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">2. Information We Collect</h2>
                <p className="text-[#c1ce8d] mb-4 leading-relaxed">
                    We collect information that you provide directly to us, including:
                </p>
                <ul className="text-[#c1ce8d] mb-6 space-y-2 list-disc list-inside">
                    <li>Account registration details (email, username, profile information)</li>
                    <li>Wallet addresses and transaction history</li>
                    <li>Challenge participation data and proof submissions</li>
                    <li>Communications with our support team</li>
                    <li>Device information and usage analytics</li>
                </ul>

                <h2 className="text-xl font-bold text-white mb-4">3. How We Use Your Information</h2>
                <p className="text-[#c1ce8d] mb-4 leading-relaxed">
                    We use the collected information for the following purposes:
                </p>
                <ul className="text-[#c1ce8d] mb-6 space-y-2 list-disc list-inside">
                    <li>To provide, maintain, and improve our services</li>
                    <li>To process transactions and send related notifications</li>
                    <li>To verify user identity and prevent fraud</li>
                    <li>To respond to customer service requests</li>
                    <li>To send promotional communications (with your consent)</li>
                    <li>To comply with legal obligations</li>
                </ul>

                <h2 className="text-xl font-bold text-white mb-4">4. Data Sharing and Disclosure</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    We do not sell your personal information. We may share your information with third parties only in the following circumstances: with service providers who assist in operating our Platform, when required by law or legal process, to protect the rights and safety of RACKD and our users, or in connection with a merger, acquisition, or sale of assets.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">5. Blockchain Data</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    Please note that blockchain transactions are public by nature. While we do not publicly associate your identity with your wallet address, transaction data on the Base network is visible to anyone. We recommend using a dedicated wallet for RACKD activities if privacy is a concern.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">6. Data Security</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    We implement industry-standard security measures to protect your personal information, including encryption, secure servers, and regular security audits. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">7. Your Rights</h2>
                <p className="text-[#c1ce8d] mb-4 leading-relaxed">
                    Depending on your jurisdiction, you may have the following rights:
                </p>
                <ul className="text-[#c1ce8d] mb-6 space-y-2 list-disc list-inside">
                    <li>Access and receive a copy of your personal data</li>
                    <li>Rectify inaccurate personal data</li>
                    <li>Request deletion of your personal data</li>
                    <li>Object to or restrict processing of your data</li>
                    <li>Data portability</li>
                    <li>Withdraw consent at any time</li>
                </ul>

                <h2 className="text-xl font-bold text-white mb-4">8. Data Retention</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    We retain your personal information for as long as your account is active or as needed to provide you services. We may retain certain information for longer periods as required by law or for legitimate business purposes such as fraud prevention and dispute resolution.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">9. Children's Privacy</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    RACKD is not intended for users under 18 years of age. We do not knowingly collect personal information from children. If we become aware that we have collected personal information from a child, we will take steps to delete that information.
                </p>

                <h2 className="text-xl font-bold text-white mb-4">10. Contact Us</h2>
                <p className="text-[#c1ce8d] mb-6 leading-relaxed">
                    If you have any questions about this Privacy Policy or our data practices, please contact our privacy team at privacy@rackd.io or through our in-app support system.
                </p>
            </div>
        </div>
    </div>
);

// Help & Support Page
const HelpSupportPage = ({ onBack }: { onBack: () => void }) => {
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

    const faqs = [
        {
            question: "How do I create a challenge?",
            answer: "To create a challenge, tap the 'Create' button on the home screen. Choose your challenge type, set the stake amount, invite participants, and define your success criteria. Once all participants accept, the challenge begins!"
        },
        {
            question: "How are winnings distributed?",
            answer: "When a challenge ends, winners receive their proportional share of the prize pool minus a small platform fee. Winnings are automatically deposited to your connected wallet within minutes of challenge verification."
        },
        {
            question: "What happens if I can't complete a challenge?",
            answer: "If you fail to complete a challenge or don't submit proof by the deadline, you forfeit your stake. The funds are distributed among the successful participants. We recommend only committing to challenges you're confident you can complete."
        },
        {
            question: "How do I submit proof for a challenge?",
            answer: "Navigate to your active challenge and tap 'Upload Proof'. You can submit photos, videos, or connect fitness tracking apps. Our verification system reviews submissions to ensure fair play."
        },
        {
            question: "How do I withdraw my winnings?",
            answer: "Go to Settings > Wallet > Withdraw. Enter the amount you wish to withdraw and confirm the transaction. Withdrawals are processed on the Base network and typically complete within a few minutes."
        },
        {
            question: "Is my money safe on RACKD?",
            answer: "Yes! All funds are secured through smart contracts on the Base blockchain. We use industry-leading security practices and never have custody of your funds – they're held in secure escrow until challenge completion."
        }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-[#0a0d06]">
            <SubPageHeader title="Help & Support" onBack={onBack} />
            <div className="flex-1 p-4 pb-24 space-y-6">
                {/* Contact Options */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">Get in Touch</h3>
                    <div className="bg-[#1a1f10] rounded-2xl overflow-hidden border border-white/5">
                        <div className="flex items-center gap-4 p-4 border-b border-white/5 cursor-pointer active:bg-white/5">
                            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <MessageCircle className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1">
                                <p className="text-white font-medium">Live Chat</p>
                                <p className="text-[#8a9a5c] text-sm">Usually responds in minutes</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-white/30" />
                        </div>
                        <div className="flex items-center gap-4 p-4 border-b border-white/5 cursor-pointer active:bg-white/5">
                            <div className="size-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                                <Mail className="w-5 h-5 text-blue-500" />
                            </div>
                            <div className="flex-1">
                                <p className="text-white font-medium">Email Support</p>
                                <p className="text-[#8a9a5c] text-sm">support@rackd.io</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-white/30" />
                        </div>
                        <div className="flex items-center gap-4 p-4 cursor-pointer active:bg-white/5">
                            <div className="size-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                                <HelpCircle className="w-5 h-5 text-purple-500" />
                            </div>
                            <div className="flex-1">
                                <p className="text-white font-medium">Knowledge Base</p>
                                <p className="text-[#8a9a5c] text-sm">Browse help articles</p>
                            </div>
                            <ExternalLink className="w-5 h-5 text-white/30" />
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">Frequently Asked Questions</h3>
                    <div className="bg-[#1a1f10] rounded-2xl overflow-hidden border border-white/5">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border-b border-white/5 last:border-b-0">
                                <button 
                                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                                    className="w-full flex items-center justify-between p-4 text-left"
                                >
                                    <span className="text-white font-medium pr-4">{faq.question}</span>
                                    <ChevronRight className={`w-5 h-5 text-white/30 transition-transform ${expandedFaq === index ? 'rotate-90' : ''}`} />
                                </button>
                                {expandedFaq === index && (
                                    <div className="px-4 pb-4">
                                        <p className="text-[#c1ce8d] text-sm leading-relaxed">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Main Settings Component
export const MobileSettings = () => {
    const router = useRouter();
    const [currentPage, setCurrentPage] = useState<string | null>(null);
    const [challengeUpdates, setChallengeUpdates] = useState(true);
    const [newBets, setNewBets] = useState(true);
    const [marketing, setMarketing] = useState(false);
    const [showClearCacheModal, setShowClearCacheModal] = useState(false);
    const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
    const [showCurrencyModal, setShowCurrencyModal] = useState(false);
    const [currency, setCurrency] = useState("USD");

    const handleClearCache = () => {
        localStorage.clear();
        setShowClearCacheModal(false);
        alert("Cache cleared successfully!");
    };

    // Render sub-pages
    if (currentPage === 'profile') {
        return <ProfileDetailsPage onBack={() => setCurrentPage(null)} />;
    }
    if (currentPage === 'wallet') {
        return <WalletPage onBack={() => setCurrentPage(null)} />;
    }
    if (currentPage === 'notifications') {
        return <NotificationSettingsPage onBack={() => setCurrentPage(null)} />;
    }
    if (currentPage === 'terms') {
        return <TermsOfServicePage onBack={() => setCurrentPage(null)} />;
    }
    if (currentPage === 'privacy') {
        return <PrivacyPolicyPage onBack={() => setCurrentPage(null)} />;
    }
    if (currentPage === 'help') {
        return <HelpSupportPage onBack={() => setCurrentPage(null)} />;
    }

    return (
        <div className="relative flex min-h-screen w-full flex-col bg-[#0a0d06] pb-24 overflow-hidden">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-[#0a0d06]/90 backdrop-blur-md border-b border-white/5 pb-2 pt-4 px-4">
                <div className="flex items-center justify-between h-12">
                    <button className="flex items-center justify-center size-10 rounded-full hover:bg-white/5 active:scale-95 transition-all text-primary">
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <h1 className="text-xl font-bold tracking-tight text-white">Settings</h1>
                    <div className="size-10" />
                </div>
            </header>

            <main className="flex-1 flex flex-col gap-6 p-4 pb-12">
                {/* Account Section */}
                <section>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">Account</h3>
                    <div className="flex flex-col bg-[#1a1f10] rounded-[24px] overflow-hidden border border-white/5">
                        <SettingsRow 
                            icon={User} 
                            label="Profile" 
                            value="Manage details" 
                            onClick={() => setCurrentPage('profile')}
                        />
                        <div 
                            className="group flex items-center gap-4 p-4 active:bg-white/5 transition-colors cursor-pointer border-b border-white/5"
                            onClick={() => setCurrentPage('wallet')}
                        >
                            <div className="flex items-center justify-center rounded-full bg-primary/20 text-primary shrink-0 size-10">
                                <Wallet className="w-5 h-5" />
                            </div>
                            <div className="flex flex-1 items-center justify-between mr-2">
                                <p className="text-base font-medium text-white">Wallet</p>
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                                    <p className="text-sm font-mono text-white/60 bg-black/20 px-2 py-1 rounded-lg">0x3f...8a2</p>
                                </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-white/30" />
                        </div>
                        <SettingsRow 
                            icon={Bell} 
                            label="Notification Settings" 
                            onClick={() => setCurrentPage('notifications')}
                        />
                    </div>
                </section>

                {/* Preferences Section */}
                <section>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">Preferences</h3>
                    <div className="flex flex-col bg-[#1a1f10] rounded-[24px] overflow-hidden border border-white/5">
                        <SettingsRow 
                            icon={DollarSign} 
                            label="Currency Display" 
                            value={currency} 
                            iconBg="bg-white/5 text-white" 
                            onClick={() => setShowCurrencyModal(true)}
                        />
                        <SettingsRow icon={Globe} label="Language" value="English" iconBg="bg-white/5 text-white" onClick={() => alert("Language settings coming soon!")} />
                        <SettingsRow icon={Clock} label="Time Zone" value="EST (UTC-5)" iconBg="bg-white/5 text-white" onClick={() => alert("Timezone settings coming soon!")} />
                    </div>
                </section>

                {/* Security Section */}
                <section>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">Security</h3>
                    <div className="flex flex-col bg-[#1a1f10] rounded-[24px] overflow-hidden border border-white/5">
                        <SettingsRow icon={PenTool} label="Transaction Signing" value="Auto" iconBg="bg-white/5 text-white" />
                        <SettingsRow icon={Key} label="Export Recovery Phrase" iconBg="bg-white/5 text-white" />
                    </div>
                </section>

                {/* Notifications Section */}
                <section>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">Notifications</h3>
                    <div className="flex flex-col bg-[#1a1f10] rounded-[24px] overflow-hidden border border-white/5">
                        <SettingsToggleRow 
                            icon={Trophy} 
                            label="Challenge Updates" 
                            isOn={challengeUpdates} 
                            onToggle={() => setChallengeUpdates(!challengeUpdates)} 
                        />
                        <SettingsToggleRow 
                            icon={Flame} 
                            label="New Bets" 
                            isOn={newBets} 
                            onToggle={() => setNewBets(!newBets)} 
                        />
                        <SettingsToggleRow 
                            icon={Megaphone} 
                            label="Marketing" 
                            isOn={marketing} 
                            onToggle={() => setMarketing(!marketing)} 
                        />
                    </div>
                </section>

                {/* About Section */}
                <section>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-3 px-2">About</h3>
                    <div className="flex flex-col bg-[#1a1f10] rounded-[24px] overflow-hidden border border-white/5">
                        <AboutRow label="Terms of Service" onClick={() => setCurrentPage('terms')} />
                        <AboutRow label="Privacy Policy" onClick={() => setCurrentPage('privacy')} />
                        <AboutRow label="Help & Support" onClick={() => setCurrentPage('help')} />
                        <AboutRow label="Rate RACKD" icon={Star} />
                    </div>
                </section>

                {/* Danger Zone */}
                <section>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-red-500 mb-3 px-2">Danger Zone</h3>
                    <div className="flex flex-col bg-[#1a1f10] rounded-[24px] overflow-hidden border border-red-500/20">
                        <DangerRow icon={Trash2} label="Clear Cache" onClick={() => setShowClearCacheModal(true)} />
                        <DangerRow icon={UserMinus} label="Delete Account" onClick={() => setShowDeleteAccountModal(true)} />
                    </div>
                </section>

                {/* Footer */}
                <div className="mt-4 flex flex-col items-center justify-center text-center gap-2 pb-8">
                    <p className="text-xs text-white/30 font-mono">Version 1.0.2 (Build 402)</p>
                    <div className="flex items-center gap-1.5 text-xs text-white/50">
                        <span>Made with</span>
                        <Heart className="w-3.5 h-3.5 text-red-500 animate-pulse" fill="currentColor" />
                        <span>on Base</span>
                        <div className="size-3 rounded-full bg-blue-600 border border-white/20 ml-1" />
                    </div>
                </div>
            </main>

            {/* Clear Cache Modal */}
            {showClearCacheModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowClearCacheModal(false)} />
                    <div className="relative z-10 w-[90%] max-w-sm bg-[#1a1f10] rounded-3xl border border-[#5f6b2e] p-6 shadow-2xl">
                        <h3 className="text-xl font-bold text-white mb-2">Clear Cache?</h3>
                        <p className="text-[#c1ce8d] text-sm mb-6">This will clear all cached data. You may need to log in again.</p>
                        <div className="flex gap-3">
                            <button 
                                onClick={() => setShowClearCacheModal(false)}
                                className="flex-1 bg-white/10 text-white font-bold py-3 rounded-xl active:scale-95 transition-transform"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleClearCache}
                                className="flex-1 bg-red-500 text-white font-bold py-3 rounded-xl active:scale-95 transition-transform"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Account Modal */}
            {showDeleteAccountModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteAccountModal(false)} />
                    <div className="relative z-10 w-[90%] max-w-sm bg-[#1a1f10] rounded-3xl border border-red-500/30 p-6 shadow-2xl">
                        <h3 className="text-xl font-bold text-red-500 mb-2">Delete Account?</h3>
                        <p className="text-[#c1ce8d] text-sm mb-6">This action is permanent and cannot be undone. All your data will be lost.</p>
                        <div className="flex gap-3">
                            <button 
                                onClick={() => setShowDeleteAccountModal(false)}
                                className="flex-1 bg-white/10 text-white font-bold py-3 rounded-xl active:scale-95 transition-transform"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => {
                                    localStorage.clear();
                                    setShowDeleteAccountModal(false);
                                    router.push('/');
                                }}
                                className="flex-1 bg-red-500 text-white font-bold py-3 rounded-xl active:scale-95 transition-transform"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Currency Modal */}
            {showCurrencyModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowCurrencyModal(false)} />
                    <div className="relative z-10 w-[90%] max-w-sm bg-[#1a1f10] rounded-3xl border border-[#5f6b2e] p-6 shadow-2xl">
                        <h3 className="text-xl font-bold text-white mb-4">Currency Display</h3>
                        <div className="flex flex-col gap-2 mb-6">
                            {["USD", "ETH", "USDC"].map((c) => (
                                <button
                                    key={c}
                                    onClick={() => {
                                        setCurrency(c);
                                        setShowCurrencyModal(false);
                                    }}
                                    className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${currency === c ? 'bg-primary text-[#0a0d06]' : 'bg-white/5 text-white hover:bg-white/10'}`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                        <button 
                            onClick={() => setShowCurrencyModal(false)}
                            className="w-full bg-white/10 text-white font-bold py-3 rounded-xl active:scale-95 transition-transform"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
