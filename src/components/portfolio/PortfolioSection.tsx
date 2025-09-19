import { ReactNode } from 'react';

interface PortfolioSectionProps {
  title: string;
  children: ReactNode;
  isActive: boolean;
  onBack: () => void;
}

const PortfolioSection = ({ title, children, isActive, onBack }: PortfolioSectionProps) => {
  return (
    <div className={`section-content ${isActive ? 'section-content-active' : ''} absolute inset-0 z-20`}>
      <div className="h-full bg-card/95 backdrop-blur-sm rounded-lg border border-border p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            {title}
          </h1>
          <button 
            onClick={onBack}
            className="neon-button"
          >
            ← Back to Board
          </button>
        </div>
        <div className="space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default PortfolioSection;