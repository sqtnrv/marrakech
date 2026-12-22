import { useState } from "react";

interface FloatingCubeProps {
  onClick?: () => void;
}

export default function FloatingCube({ onClick }: FloatingCubeProps) {
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Default behavior: scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-16 right-4 w-16 h-16 z-50 perspective-cube">
      <button type="button" aria-label="Back to top"
        className={`w-full h-full focus-visible:outline focus-visible:outline-4 focus-visible:outline-white cursor-pointer transition-all duration-300 transform ${
          hovered ? 'scale-110' : 'scale-100'
        } animate-float`}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span aria-hidden="true"
          className="block w-full h-full bg-gradient-to-br from-red-500 to-red-800 rounded-lg shadow-2xl animate-rotate-cube"
          style={{
            transform: 'rotateX(15deg) rotateY(15deg)',
            boxShadow: '0 0 20px rgba(220, 38, 38, 0.5)'
          }}
        />
      </button>
    </div>
  );
}
