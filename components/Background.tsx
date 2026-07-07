"use client";

export default function Background() {
  const hearts = Array.from({ length: 30 });

  return (
    <div className="background">
      {hearts.map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
          }}
        >
          🌷
          
        </span>
      ))}
    </div>
  );
}