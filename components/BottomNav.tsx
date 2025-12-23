"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function BottomNav() {
  const pathname = usePathname();
  const [showNav, setShowNav] = useState(true);

  // Hide nav on homepage during welcome flow
  useEffect(() => {
    if (pathname === "/") {
      const checkWelcomeComplete = () => {
        const welcomeComplete = sessionStorage.getItem("welcomeComplete");
        setShowNav(welcomeComplete === "true");
      };
      
      // Check immediately
      checkWelcomeComplete();
      
      // Listen for custom event when welcome flow completes
      const handleWelcomeComplete = () => {
        setShowNav(true);
      };
      
      window.addEventListener("welcomeComplete", handleWelcomeComplete);
      
      // Also poll as fallback (less frequently)
      const interval = setInterval(checkWelcomeComplete, 500);
      
      return () => {
        window.removeEventListener("welcomeComplete", handleWelcomeComplete);
        clearInterval(interval);
      };
    } else {
      setShowNav(true);
    }
  }, [pathname]);

  const isActive = (path: string) => pathname === path;

  if (!showNav && pathname === "/") {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-md bg-black/80 border-t border-white/10">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-around h-16 px-4">
          {/* Home Tab */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center flex-1 gap-1 transition-colors ${
              isActive("/") ? "text-primary" : "text-gray-400"
            }`}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span className="text-xs font-medium">Home</span>
          </Link>

          {/* Create Button (Big +) */}
          <Link
            href="/create"
            className={`flex items-center justify-center w-14 h-14 rounded-full transition-all ${
              isActive("/create")
                ? "bg-primary text-black scale-110"
                : "bg-primary/80 text-black hover:bg-primary"
            }`}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </Link>

          {/* Profile Tab */}
          <Link
            href="/profile"
            className={`flex flex-col items-center justify-center flex-1 gap-1 transition-colors ${
              isActive("/profile") ? "text-primary" : "text-gray-400"
            }`}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span className="text-xs font-medium">Profile</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

