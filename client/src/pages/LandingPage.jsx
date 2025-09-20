import React from 'react';

export default function LandingPage() {
  return (
    <div
      style={{
        height: 'calc(100vh - 60px)', // minus navbar
        width: '100%',
        overflow: 'hidden',
      }}
    >
      <img
        src="/sweets.jpg"
        alt="Sweet Shop"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </div>
  );
}


