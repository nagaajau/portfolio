const ProjectsSection = () => {
  const projects = [
    
    {
      title: "Portfolio Chess Board",
      description: "Interactive portfolio navigation system with chess theme",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      github: "https://github.com/nagaajau/portfolio",
     
      status: "Latest"
    },
    {
      title: "Agent Network",
      description: "A next-generation platform that intelligently connects like-minded innovators ",
      tech: ["Python", "ReactJS", "Firebase","Flask","Gemini API","Tailwind CSS"],
      github: "https://github.com/nagaajau/agent-network",
      status: "Featured"
    },
    {
      title: "Underrated Social ",
      description: "A platform where freshers post project videos like reels, employees watch them, and can refer students they like.",
      tech: ["ReactJS", "Firebase","Tailwind CSS"],
      github: "https://github.com/nagaajau/underrated-a-social-media-for-freshers",
      status: "Featured"
    },

     {
      title: "Speech Translator",
      description: "A real-time speech-to-speech translator that listens to English, translates it into another language and speaks the translation aloud.",
      tech: ["Python", "SpeechRecognition","gTTS","Deep Translator"],
      github: "https://github.com/nagaajau/Speech-translator",
      status: ""
    },
    
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Featured': return 'text-accent';
      case 'Latest': return 'text-primary';
      case 'Production': return 'text-green-400';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6">
        {projects.map((project, index) => (
          <div 
            key={index}
            className="bg-secondary/20 rounded-lg p-6 border border-border hover:border-primary/50 transition-all duration-300 group"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <span className={`text-sm px-2 py-1 rounded-full bg-secondary/50 ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <a 
                  href={project.github}
                  className="neon-button text-sm"
                >
                  GitHub
                </a>
               
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsSection;