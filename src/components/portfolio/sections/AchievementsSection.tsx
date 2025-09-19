const AchievementsSection = () => {
  const achievements = [
    {
      year: "2023",
      title: "Chess Engine Recognition",
      description: "Developed advanced chess engine that achieved 2000+ ELO rating",
      category: "Technical",
      impact: "Featured in AI Chess Community"
    },
    {
      year: "2023",
      title: "Performance Optimization Award",
      description: "Led optimization project resulting in 40% performance improvement",
      category: "Leadership",
      impact: "Company-wide implementation"
    },
    {
      year: "2022",
      title: "Open Source Contributor",
      description: "Contributed to major chess libraries and algorithm repositories",
      category: "Community",
      impact: "1000+ GitHub stars"
    },
    {
      year: "2022",
      title: "Strategic Thinking Certification",
      description: "Completed advanced certification in strategic decision making",
      category: "Professional",
      impact: "Applied to software architecture"
    },
    {
      year: "2021",
      title: "Innovation Challenge Winner",
      description: "Won company-wide innovation challenge with game theory application",
      category: "Innovation",
      impact: "$50K implementation budget"
    },
    {
      year: "2021",
      title: "Mentorship Excellence",
      description: "Successfully mentored 5 junior developers to senior positions",
      category: "Leadership",
      impact: "100% promotion rate"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Technical': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Leadership': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Community': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Professional': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Innovation': return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-accent">Key Achievements</h2>
        <p className="text-muted-foreground text-lg">
          Strategic milestones and recognition throughout my development journey.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary"></div>
        
        <div className="space-y-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="relative flex items-start gap-6">
              {/* Timeline dot */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-8 h-8 bg-primary rounded-full border-4 border-background flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>
              </div>
              
              {/* Achievement card */}
              <div className="flex-1 bg-secondary/20 rounded-lg p-6 border border-border hover:border-primary/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-accent font-mono text-sm bg-accent/10 px-2 py-1 rounded">
                        {achievement.year}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full border ${getCategoryColor(achievement.category)}`}>
                        {achievement.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      {achievement.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium text-sm">Impact:</span>
                      <span className="text-foreground text-sm">{achievement.impact}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="bg-secondary/20 rounded-lg p-6 border border-border text-center">
          <div className="text-3xl font-bold text-primary mb-2">6+</div>
          <div className="text-muted-foreground">Major Achievements</div>
        </div>
        <div className="bg-secondary/20 rounded-lg p-6 border border-border text-center">
          <div className="text-3xl font-bold text-accent mb-2">2000+</div>
          <div className="text-muted-foreground">Chess Engine ELO</div>
        </div>
        <div className="bg-secondary/20 rounded-lg p-6 border border-border text-center">
          <div className="text-3xl font-bold text-primary mb-2">40%</div>
          <div className="text-muted-foreground">Performance Improvement</div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsSection;