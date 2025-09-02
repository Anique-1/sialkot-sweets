import { useEffect, useState } from 'react';

interface FloatingBalloon {
  id: number;
  x: number;
  delay: number;
  size: number;
}

const FloatingElements = () => {
  const [balloons, setBalloons] = useState<FloatingBalloon[]>([]);

  useEffect(() => {
    const newBalloons = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      size: 20 + Math.random() * 20,
    }));
    setBalloons(newBalloons);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {/* Floating Golden Balloons */}
      {balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="absolute animate-float opacity-20"
          style={{
            left: `${balloon.x}%`,
            bottom: '-50px',
            animationDelay: `${balloon.delay}s`,
            animationDuration: '8s',
          }}
        >
          <div
            className="rounded-full bg-gradient-to-br from-primary to-accent shadow-glow"
            style={{
              width: `${balloon.size}px`,
              height: `${balloon.size}px`,
            }}
          />
        </div>
      ))}

      {/* Floating Particles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1)_0%,transparent_50%)] animate-pulse" />
      
      {/* Minaret Silhouettes */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black/20 to-transparent">
        <div className="absolute bottom-0 left-10 w-4 h-32 bg-gradient-to-t from-primary/30 to-transparent opacity-30 animate-float" 
             style={{ animationDelay: '1s', animationDuration: '6s' }} />
        <div className="absolute bottom-0 right-20 w-3 h-28 bg-gradient-to-t from-primary/30 to-transparent opacity-30 animate-float" 
             style={{ animationDelay: '3s', animationDuration: '7s' }} />
      </div>

      {/* Wheat Stalks Animation */}
      <div className="absolute top-1/4 right-10 opacity-20">
        <div className="w-1 h-16 bg-gradient-to-t from-primary to-accent animate-float"
             style={{ animationDelay: '2s' }} />
      </div>
      <div className="absolute top-1/3 left-20 opacity-20">
        <div className="w-1 h-12 bg-gradient-to-t from-primary to-accent animate-float"
             style={{ animationDelay: '4s' }} />
      </div>
    </div>
  );
};

export default FloatingElements;