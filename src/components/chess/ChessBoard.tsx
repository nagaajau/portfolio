import { useState } from 'react';
import ChessPiece from './ChessPiece';
import PortfolioSection from '../portfolio/PortfolioSection';
import AboutSection from '../portfolio/sections/AboutSection';
import ProjectsSection from '../portfolio/sections/ProjectsSection';
import SkillsSection from '../portfolio/sections/SkillsSection';
import ResumeSection from '../portfolio/sections/ResumeSection';
import AchievementsSection from '../portfolio/sections/AchievementsSection';
import SocialSection from '../portfolio/sections/SocialSection';
import CertificationsSection from '../portfolio/sections/CertificationsSection';
import ContactSection from '../portfolio/sections/ContactSection';

type Position = {
  row: number;
  col: number;
};

type PortfolioSection = {
  id: string;
  title: string;
  piece: 'pawn' | 'bishop' | 'rook' | 'knight';
  position: Position;
  direction: string;
};

const portfolioSections: PortfolioSection[] = [
  // { id: 'achievements', title: 'Achievements', piece: 'pawn', position: { row: 0, col: 3 }, direction: 'top' },
  // { id: 'certifications', title: 'Certifications', piece: 'pawn', position: { row: 7, col: 3 }, direction: 'bottom' },
  { id: 'about', title: 'About Me', piece: 'bishop', position: { row: 3, col: 0 }, direction: 'left' },
  { id: 'projects', title: 'Projects', piece: 'bishop', position: { row: 3, col: 7 }, direction: 'right' },
  { id: 'skills', title: 'Skills', piece: 'rook', position: { row: 0, col: 0 }, direction: 'top-left' },
  { id: 'resume', title: 'Resume', piece: 'rook', position: { row: 0, col: 7 }, direction: 'top-right' },
  { id: 'social', title: 'Social', piece: 'knight', position: { row: 7, col: 0 }, direction: 'bottom-left' },
  { id: 'contact', title: 'Contact', piece: 'knight', position: { row: 7, col: 7 }, direction: 'bottom-right' },
];

const ChessBoard = () => {
  const [queenPosition, setQueenPosition] = useState<Position>({ row: 3, col: 3 });
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleQueenClick = () => {
    if (activeSection) return;
    setShowGuidelines(!showGuidelines);
  };

  const handlePieceClick = async (section: PortfolioSection) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setShowGuidelines(false);
    
    // Animate queen to piece position
    setQueenPosition(section.position);
    
    // Wait for animation to complete, then show section
    setTimeout(() => {
      setActiveSection(section.id);
      setIsAnimating(false);
    }, 800);
  };

  const handleBackToBoard = () => {
    setActiveSection(null);
    setQueenPosition({ row: 3, col: 3 });
    setShowGuidelines(false);
  };

  const renderSquare = (row: number, col: number) => {
    const isDark = (row + col) % 2 === 1;
    const isQueenPosition = queenPosition.row === row && queenPosition.col === col;
    
    return (
      <div
        key={`${row}-${col}`}
        className={`board-square relative w-17 h-17 md:w-20 md:h-20 lg:w-25 lg:h-25 ${
          isDark ? 'board-square-dark' : 'board-square-light'
        }`}
      >
        {isQueenPosition && (
          <div 
            className="absolute inset-0 flex items-center justify-center cursor-pointer z-20"
            onClick={handleQueenClick}
            style={{
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <ChessPiece 
              type="queen" 
              color="white" 
              size={45}
              isActive={showGuidelines}
              className="hover:scale-110"
            />
          </div>
        )}
      </div>
    );
  };

  const renderPiece = (section: PortfolioSection) => {
    const { row, col } = section.position;
    const isQueenHere = queenPosition.row === row && queenPosition.col === col;
    
    if (isQueenHere) return null;
    
    return (
      <div
        key={section.id}
        className="absolute flex items-center justify-center z-10"
        style={{
          left: `${col * 12.5}%`,
          top: `${row * 12.5}%`,
          width: '12.5%',
          height: '12.5%',
        }}
      >
        <div 
          className="relative group cursor-pointer"
          onClick={() => handlePieceClick(section)}
        >
          <ChessPiece 
            type={section.piece} 
            color="white" 
            size={43}
            className={`transition-all duration-300 ${showGuidelines ? 'chess-piece-active' : ''}`}
          />
          {showGuidelines && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-card/90 backdrop-blur-sm px-2 py-1 rounded text-[9px] font-medium text-foreground border border-border whitespace-nowrap">
              {section.title}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderGuidelines = () => {
    if (!showGuidelines) return null;
    
    const queenCenter = {
      x: (queenPosition.col + 0.5) * 12.5,
      y: (queenPosition.row + 0.5) * 12.5,
    };
    
    return (
      <div className="absolute inset-0 pointer-events-none z-5">
        {portfolioSections.map((section) => {
          const targetCenter = {
            x: (section.position.col + 0.5) * 12.5,
            y: (section.position.row + 0.5) * 12.5,
          };
          
          const length = Math.sqrt(
            Math.pow(targetCenter.x - queenCenter.x, 2) + 
            Math.pow(targetCenter.y - queenCenter.y, 2)
          );
          
          const angle = Math.atan2(
            targetCenter.y - queenCenter.y,
            targetCenter.x - queenCenter.x
          ) * (180 / Math.PI);
          
          return (
            <div
              key={`guideline-${section.id}`}
              className="guideline guideline-active absolute"
              style={{
                left: `${queenCenter.x}%`,
                top: `${queenCenter.y}%`,
                width: `${length}%`,
                height: '2px',
                transformOrigin: '0 50%',
                transform: `rotate(${angle}deg)`,
              }}
            />
          );
        })}
      </div>
    );
  };

  const renderSection = () => {
    if (!activeSection) return null;
    
    const sectionComponents = {
      about: <AboutSection />,
      projects: <ProjectsSection />,
      skills: <SkillsSection />,
      resume: <ResumeSection />,
      achievements: <AchievementsSection />,
      social: <SocialSection />,
      certifications: <CertificationsSection />,
      contact: <ContactSection />,
    };
    
    const sectionTitles = {
      about: 'About Me',
      projects: 'Projects',
      skills: 'Skills',
      resume: 'Resume',
      achievements: 'Achievements',
      social: 'Social Media',
      certifications: 'Certifications',
      contact: 'Contact',
    };
    
    return (
      <PortfolioSection
        title={sectionTitles[activeSection as keyof typeof sectionTitles]}
        isActive={!!activeSection}
        onBack={handleBackToBoard}
      >
        {sectionComponents[activeSection as keyof typeof sectionComponents]}
      </PortfolioSection>
    );
  };

  return (
    <div className="max-h-screen flex items-center justify-center p-4">
      <div className="relative">
        <div className="relative w-[385px] h-[405px] md:w-[620px] md:h-[580px] lg:w-[628px] lg:h-[598px] rounded-lg overflow-hidden border-2 border-primary/30 shadow-2xl">
          {/* Chess board grid */}
          <div className="grid grid-cols-8 grid-rows-8 w-full h-full">
            {Array.from({ length: 8 }, (_, row) =>
              Array.from({ length: 8 }, (_, col) => renderSquare(row, col))
            )}
          </div>
          
          {/* Chess pieces */}
          {portfolioSections.map(renderPiece)}
          
          {/* Guidelines */}
          {renderGuidelines()}
          
          {/* Section content */}
          {renderSection()}
        </div>
        
        {/* Instructions */}
        {!activeSection && (
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center">
            <p className="text-muted-foreground text-sm">
              {showGuidelines 
                ? "Click a white piece to explore that section" 
                : "Click the Queen to reveal navigation options"
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChessBoard;