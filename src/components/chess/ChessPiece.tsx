

interface ChessPieceProps {
  type: 'queen' | 'pawn' | 'bishop' | 'rook' | 'knight';
  color: 'black' | 'white';
  size?: number;
  className?: string;
  onClick?: () => void;
  isActive?: boolean;
  isHovered?: boolean;
}

const ChessPiece = ({ 
  type, 
  color, 
  size = 40, 
  className = "", 
  onClick, 
  isActive = false,
  isHovered = false 
}: ChessPieceProps) => {

  // Convert type into correct filename (capitalize first letter)
const getImagePath = () => {
  return `/pieces/${type.charAt(0).toUpperCase() + type.slice(1)}.svg`;
  // e.g. /pieces/Queen.svg
};

  return (
    <div 
      className={`chess-piece ${isActive ? 'chess-piece-active' : ''} ${className}`}
      onClick={onClick}
      style={{
        transform: isHovered ? 'scale(1.1)' : 'scale(1)',
        filter: isActive 
          ? 'drop-shadow(0 0 15px hsl(var(--neon-purple)))'
          : isHovered 
            ? 'drop-shadow(0 0 10px hsl(var(--neon-blue)))'
            : 'drop-shadow(0 4px 8px hsl(var(--piece-black) / 0.3))',
      }}
    >
      <img
        src={getImagePath()}
        alt={`${color} ${type}`}
        width={size}
        height={size}
        className={`transition-all duration-300 ${
          color === "black" ? "invert" : ""   // makes black pieces dark if needed
        }`}
      />
    </div>
  );
};

export default ChessPiece;
