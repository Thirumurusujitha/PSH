import React from "react";

export default function LogoLoader({
  logoSrc = "/photos/logo.jpeg",     // <-- put your path here
  text = "Loading...",
  size = 96,                          // logo box size in px
  ring = true,                        // show spinning ring?
}) {
  const box = `${size}px`;
  const ringSize = Math.round(size * 0.9);

  return (
    <div className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="relative" style={{ width: box, height: box }}>
        {/* Spinning ring */}
        {ring && (
          <div
            className="absolute inset-0 rounded-full animate-spin"
            style={{
              border: `${Math.max(4, Math.floor(size / 24))}px solid rgba(236,72,153,0.25)`, // pink-500 @ 25%
              borderTopColor: "rgba(236,72,153,1)", // pink-500
              width: ringSize,
              height: ringSize,
              top: (size - ringSize) / 2,
              left: (size - ringSize) / 2,
            }}
          />
        )}

        {/* Logo */}
        <img
          src={logoSrc}
          alt="Loading"
          className="rounded-full object-cover shadow-md"
          style={{ width: box, height: box }}
          onError={(e) => {
            // fallback to a subtle dot if image fails
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      {/* Text */}
      {text && (
        <p className="mt-4 text-pink-700 font-semibold text-lg animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
}
