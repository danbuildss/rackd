'use client';

import { useState, useRef } from 'react';
import { 
  X, Video, Camera, Link2, Dumbbell, CloudUpload, Clock, 
  Accessibility, VideoOff, ShieldCheck, Timer, Loader2 
} from 'lucide-react';

type UploadType = 'video' | 'photo' | 'link' | 'app';

interface UploadProofModalProps {
  isOpen: boolean;
  onClose: () => void;
  challengeId: string;
  challengeTitle: string;
  onSubmit: (file: File) => Promise<void>;
}

export default function UploadProofModal({
  isOpen,
  onClose,
  challengeTitle,
  onSubmit,
}: UploadProofModalProps) {
  const [selectedType, setSelectedType] = useState<UploadType>('video');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadTypes = [
    { id: 'video' as UploadType, icon: Video, label: 'Video' },
    { id: 'photo' as UploadType, icon: Camera, label: 'Photo' },
    { id: 'link' as UploadType, icon: Link2, label: 'Link' },
    { id: 'app' as UploadType, icon: Dumbbell, label: 'App' },
  ];

  const requirements = [
    {
      icon: Clock,
      title: 'Clock must be visible',
      description: 'Start timer before first rep',
    },
    {
      icon: Accessibility,
      title: 'Full range of motion',
      description: 'Chest to floor for pushups',
    },
    {
      icon: VideoOff,
      title: 'No cuts or edits',
      description: 'Must be one continuous take',
    },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      // Simulate upload progress
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile) return;
    setIsUploading(true);
    try {
      await onSubmit(selectedFile);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDropzoneClick = () => {
    fileInputRef.current?.click();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Modal Container */}
      <div className="relative flex flex-col w-full h-[100dvh] sm:h-auto sm:max-h-[850px] sm:max-w-[440px] bg-[#1e2210] sm:rounded-[2.5rem] overflow-hidden shadow-2xl ring-1 ring-white/10">
        
        {/* Header Section */}
        <div className="flex flex-col shrink-0 bg-[#1e2210] z-20">
          {/* Top Bar */}
          <div className="flex items-center justify-between p-5 pb-2">
            <button 
              onClick={onClose}
              className="flex items-center justify-center size-10 rounded-full hover:bg-white/10 transition-colors group"
            >
              <X className="w-6 h-6 text-white group-hover:text-[#ccff00] transition-colors" />
            </button>
            <h2 className="text-white text-xl font-extrabold leading-tight tracking-tight">
              Submit Proof
            </h2>
            <div className="size-10" /> {/* Spacer for visual balance */}
          </div>

          {/* Meta Info */}
          <div className="px-5 pb-5">
            <p className="text-[#bfcb90] text-sm font-semibold text-center tracking-wide uppercase text-opacity-80">
              Challenge: {challengeTitle}
            </p>
          </div>

          {/* Type Selector (Chips) */}
          <div className="flex gap-3 px-5 pb-2 overflow-x-auto no-scrollbar">
            {uploadTypes.map((type) => {
              const Icon = type.icon;
              const isActive = selectedType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 transition-all ${
                    isActive
                      ? 'bg-[#ccff00] shadow-[0_0_15px_rgba(204,255,0,0.3)]'
                      : 'bg-[#2a301a] border border-white/5 hover:border-[#ccff00]/50 hover:bg-white/10'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#1e2210]' : 'text-white opacity-70'}`} />
                  <span className={`text-sm font-bold ${isActive ? 'text-[#1e2210]' : 'text-white'}`}>
                    {type.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Main Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col px-5 pb-32 pt-2">
          
          {/* Upload Dropzone */}
          <div className="flex flex-col mt-4">
            <div 
              onClick={handleDropzoneClick}
              className="group relative flex flex-col items-center justify-center gap-5 rounded-[2rem] border-2 border-dashed border-[#5d6831] hover:border-[#ccff00] bg-gradient-to-b from-white/5 to-transparent px-6 py-10 transition-all cursor-pointer"
            >
              {/* Icon Container with Glow */}
              <div className="relative">
                <div className="absolute inset-0 bg-[#ccff00]/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
                <div className="relative size-16 rounded-full bg-[#2a301a] border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-[#ccff00]/50 transition-all duration-300">
                  <CloudUpload className="w-8 h-8 text-[#ccff00] group-hover:animate-bounce" />
                </div>
              </div>

              <div className="flex flex-col items-center gap-1.5 z-10">
                {selectedFile ? (
                  <>
                    <p className="text-white text-lg font-bold text-center leading-tight">
                      {selectedFile.name}
                    </p>
                    <p className="text-[#bfcb90] text-xs font-medium text-center tracking-wide">
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                    {uploadProgress < 100 && (
                      <div className="w-full mt-2 bg-[#2a301a] rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-[#ccff00] h-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <p className="text-white text-lg font-bold text-center leading-tight">
                      Tap to record or<br/>upload video
                    </p>
                    <p className="text-[#bfcb90] text-xs font-medium text-center tracking-wide">
                      MP4, MOV UP TO 60s
                    </p>
                  </>
                )}
              </div>

              <button className="mt-2 h-10 px-6 rounded-full bg-[#ccff00] text-[#1e2210] text-sm font-bold tracking-wide hover:brightness-110 hover:shadow-[0_0_15px_rgba(204,255,0,0.4)] transition-all transform active:scale-95">
                {selectedFile ? 'Change File' : 'Select File'}
              </button>

              {/* Hidden Input */}
              <input 
                ref={fileInputRef}
                type="file" 
                accept={selectedType === 'video' ? 'video/*' : selectedType === 'photo' ? 'image/*' : '*'}
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Guidelines Section */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4 px-1">
              <h3 className="text-white font-bold text-base tracking-tight">Proof Requirements</h3>
              <div className="bg-[#2a301a] px-2 py-1 rounded-md border border-white/5">
                <span className="text-[#bfcb90] text-[10px] font-bold uppercase tracking-wider">Checklist</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {requirements.map((req, index) => {
                const Icon = req.icon;
                return (
                  <div 
                    key={index}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#2a301a] border border-white/5"
                  >
                    <div className="mt-0.5 p-1 bg-[#1e2210] rounded-full">
                      <Icon className="w-[18px] h-[18px] text-[#ccff00]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white text-sm font-bold">{req.title}</span>
                      <span className="text-white/50 text-xs font-medium mt-0.5">{req.description}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trust / Verification Badge */}
          <div className="mt-8 flex justify-center w-full">
            <div className="group flex flex-col items-center gap-2 cursor-help">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#2a301a] to-[#1e2210] border border-white/10 shadow-lg">
                <ShieldCheck className="w-[18px] h-[18px] text-[#ccff00]" />
                <p className="bg-clip-text text-transparent bg-gradient-to-r from-white to-[#bfcb90] text-xs font-bold uppercase tracking-wider">
                  Verified by AI + Community
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer Action */}
        <div className="absolute bottom-0 left-0 w-full z-30">
          {/* Gradient Fade for smooth content clipping */}
          <div className="absolute bottom-full left-0 w-full h-12 bg-gradient-to-t from-[#1e2210] to-transparent pointer-events-none" />
          
          <div className="bg-[#1e2210] p-5 pt-2 pb-8 sm:pb-5">
            {/* Info Text */}
            <div className="flex justify-center mb-4">
              <p className="text-white/40 text-xs font-medium flex items-center gap-1">
                <Timer className="w-3.5 h-3.5" />
                Estimated review time: ~5 mins
              </p>
            </div>

            {/* Main Button */}
            <button 
              onClick={handleSubmit}
              disabled={!selectedFile || isUploading}
              className={`w-full h-14 relative overflow-hidden rounded-full group transition-all duration-300 ${
                selectedFile 
                  ? 'bg-[#ccff00] hover:brightness-110 shadow-[0_0_20px_rgba(204,255,0,0.3)]' 
                  : 'bg-[#2a301a]'
              }`}
            >
              <div className="absolute inset-0 flex items-center justify-center gap-2">
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 text-[#1e2210] animate-spin" />
                    <span className="text-[#1e2210] font-bold text-lg">Submitting...</span>
                  </>
                ) : (
                  <span className={`font-bold text-lg transition-colors ${
                    selectedFile ? 'text-[#1e2210]' : 'text-[#bfcb90] group-hover:text-white'
                  }`}>
                    Submit Proof
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
