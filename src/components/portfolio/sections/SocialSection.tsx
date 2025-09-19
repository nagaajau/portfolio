const SocialSection = () => {
  const socialLinks = [
    {
      platform: "GitHub",
      username: "@nagaajau",
      url: "https://github.com/nagaajau",
      description: "Open source projects and contributions",
      icon: "🐙",
      
    },
    {
      platform: "LinkedIn",
      username: "Polisetty Naga Ajay",
      url: "https://www.linkedin.com/in/polisettynagaajay/",
      description: "Professional network and career updates",
      icon: "💼",
      
    },
   
    {
      platform: "Chess.com",
      username: "StrategicDev",
      url: "https://www.chess.com/member/polisetty_ajay",
      description: "Chess games and strategic thinking",
      icon: "♛",
      stats: "1000+ rating"
    },
  
    {
      platform: "PYPI",
      username: "polisetty_ajay_5103",
      url: "https://pypi.org/project/directoryFinder-mac/",
      description: "Published Python Package",
      icon: "✍️",
     
    },
    {
      platform: "Youtube",
      username: "Creative Projects",
      url: "https://www.youtube.com/@dukeellis4742",
      description: "Posted My Project Videos",
      icon: "▶️",
     
    }

    
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-accent">Connect & Follow</h2>
        <p className="text-muted-foreground text-lg">
          Join me across platforms where I share insights, code, and strategic thinking.
        </p>
      </div>

      <div className="grid md:grid-cols-1 gap-6">
        {socialLinks.map((social, index) => (
          <a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-secondary/20 rounded-lg p-6 border border-border hover:border-primary/50 transition-all duration-300 block"
          >
            <div className="flex items-start gap-4">
              <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                {social.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {social.platform}
                  </h3>
                  <span className="text-accent text-sm font-mono">
                    {social.stats}
                  </span>
                </div>
                <p className="text-accent font-medium mb-2">{social.username}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {social.description}
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>

      
      {/* <div className="bg-secondary/20 rounded-lg p-6 border border-border">
        <h3 className="text-xl font-semibold mb-4 text-primary">Social Impact</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">5</div>
            <div className="text-sm text-muted-foreground">Repositories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">1.5K+</div>
            <div className="text-sm text-muted-foreground">Total Followers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">5K+</div>
            <div className="text-sm text-muted-foreground">SO Reputation</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">2000+</div>
            <div className="text-sm text-muted-foreground">Chess Rating</div>
          </div>
        </div>
      </div> */}

      {/* Call to Action */}

      {/* <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 border border-primary/20 text-center">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Let's Connect!</h3>
        <p className="text-muted-foreground mb-4">
          Follow my journey in development, chess strategy, and tech insights.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button className="neon-button">Follow on GitHub</button>
          <button className="neon-button">Connect on LinkedIn</button>
        </div>
      </div> */}


    </div>
  );
};

export default SocialSection;