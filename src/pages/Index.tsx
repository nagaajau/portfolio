import ChessBoard from '@/components/chess/ChessBoard';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
        <div className="relative z-10 container mx-auto px-4 py-5 text-center">
          <h1 className="mb-4 text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Strategic Developer
            </span>
          </h1>
          <p className="text-[15px] md:text-[15px] text-muted-foreground mb-3 max-w-1xl mx-auto">
            Like a piece with endless reach, I move where innovation is needed
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="neon-button cursor-default text-[12px]">
             Click the Queen to reveal navigation ↓
            </div>
          </div>
        </div>
      </div>

      {/* Chess Portfolio Navigation */}
      <ChessBoard />
    </div>
  );
};

export default Index;
