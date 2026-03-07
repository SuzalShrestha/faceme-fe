"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { startGoogleOAuth } from "@/lib/api";

interface GoogleOAuthButtonProps {
  disabled?: boolean;
  label?: string;
  onError?: (message: string) => void;
}

function GoogleOAuthButton({
  disabled = false,
  label = "Continue with Google",
  onError,
}: GoogleOAuthButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    if (loading) return;
    setLoading(true);
    try {
      startGoogleOAuth();
    } catch (error) {
      setLoading(false);
      const message = error instanceof Error ? error.message : "Unable to start Google sign-in";
      onError?.(message);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="w-full"
      disabled={disabled || loading}
      onClick={handleClick}
      aria-label={label}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Redirecting
        </>
      ) : (
        <>
          <GoogleGlyph className="h-4 w-4" />
          {label}
        </>
      )}
    </Button>
  );
}

function GoogleGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.5 12.23c0-.82-.07-1.64-.2-2.44H12v4.62h6.46a5.5 5.5 0 0 1-2.38 3.6v2.99h3.85c2.25-2.07 3.57-5.12 3.57-8.77Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.94-2.9l-3.85-2.99c-1.08.73-2.47 1.16-4.09 1.16-3.15 0-5.82-2.12-6.78-4.98H1.24v3.12A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.22 14.29c-.24-.73-.38-1.51-.38-2.29s.14-1.56.38-2.29V6.59H1.24A12 12 0 0 0 0 12c0 1.91.46 3.72 1.24 5.41l3.98-3.12Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.35.61 4.6 1.81l3.45-3.45C17.95 1.21 15.23 0 12 0 7.32 0 3.26 2.69 1.24 6.59l3.98 3.12C6.18 6.87 8.85 4.75 12 4.75Z"
      />
    </svg>
  );
}

export { GoogleOAuthButton };
