import React from "react";

export function GoogleLoginButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="auth-google cursor-pointer" type="button" onClick={onClick}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#4285f4" d="M43.6 24.5c0-1.4-.1-2.7-.4-4H24v7.6h11c-.5 2.5-1.9 4.5-4 5.9v4.9h6.5c3.8-3.5 6.1-8.5 6.1-14.4Z" />
        <path fill="#34a853" d="M24 44c5.5 0 10.2-1.8 13.5-5l-6.5-5c-1.8 1.2-4.2 2-7 2-5.3 0-9.8-3.6-11.4-8.4H6v5.1A20 20 0 0 0 24 44Z" />
        <path fill="#fbbc05" d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.1H6a20 20 0 0 0 0 17.4l6.6-5.1Z" />
        <path fill="#ea4335" d="M24 12c3 0 5.6 1 7.7 3l5.7-5.6A19 19 0 0 0 24 4 20 20 0 0 0 6 15.3l6.6 5.1C14.2 15.6 18.7 12 24 12Z" />
      </svg>
      Continue with Google
    </button>
  );
}
