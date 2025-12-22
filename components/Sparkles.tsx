import React from 'react';

const Sparkles: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className={`absolute text-meow-accent/40 animate-float`}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 2 + 1}rem`,
            animationDelay: `${Math.random() * 5}s`,
            opacity: 0.6
          }}
        >
          {['✦', '★', '✿', '☁'][i % 4]}
        </div>
      ))}
    </div>
  );
};

export default Sparkles;