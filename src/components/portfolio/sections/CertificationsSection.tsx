const CertificationsSection = () => {
  const certifications = [
    {
      title: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023",
      status: "Active",
      description: "Advanced cloud architecture and strategic infrastructure design",
      credentialId: "AWS-SAA-2023-001",
      verifyUrl: "#"
    },
    {
      title: "Strategic Thinking Professional",
      issuer: "Strategic Institute",
      date: "2022",
      status: "Active",
      description: "Advanced certification in strategic decision making and systems thinking",
      credentialId: "STP-2022-456",
      verifyUrl: "#"
    },
    {
      title: "Google Cloud Professional Developer",
      issuer: "Google Cloud",
      date: "2022",
      status: "Active",
      description: "Cloud-native application development and deployment strategies",
      credentialId: "GCP-PD-2022-789",
      verifyUrl: "#"
    },
    {
      title: "React Advanced Patterns",
      issuer: "Meta (Facebook)",
      date: "2021",
      status: "Active",
      description: "Advanced React patterns, performance optimization, and architecture",
      credentialId: "META-RAP-2021-123",
      verifyUrl: "#"
    },
    {
      title: "Algorithm Design Specialist",
      issuer: "Computer Science Institute",
      date: "2021",
      status: "Active",
      description: "Advanced algorithms, data structures, and computational thinking",
      credentialId: "CSI-ADS-2021-567",
      verifyUrl: "#"
    },
    {
      title: "Chess Instructor Certification",
      issuer: "Chess Federation",
      date: "2020",
      status: "Active",
      description: "Teaching chess strategy and applying game theory to problem solving",
      credentialId: "CF-CIC-2020-890",
      verifyUrl: "#"
    }
  ];

  const skills = [
    "Cloud Architecture",
    "Strategic Planning",
    "System Design",
    "Performance Optimization",
    "Team Leadership",
    "Algorithm Design",
    "Game Theory",
    "Problem Solving"
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-accent">Professional Certifications</h2>
        <p className="text-muted-foreground text-lg">
          Validated expertise in strategic thinking, technical skills, and continuous learning.
        </p>
      </div>

      {/* Certifications Grid */}
      <div className="space-y-6">
        {certifications.map((cert, index) => (
          <div 
            key={index}
            className="bg-secondary/20 rounded-lg p-6 border border-border hover:border-primary/50 transition-all duration-300 group"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/30">
                    {cert.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-accent font-medium">{cert.issuer}</span>
                  <span className="text-muted-foreground font-mono text-sm">
                    Issued: {cert.date}
                  </span>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {cert.description}
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground">
                    ID: <span className="font-mono text-primary">{cert.credentialId}</span>
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                <a 
                  href={cert.verifyUrl}
                  className="neon-button text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Skills Gained */}
      <div className="bg-secondary/20 rounded-lg p-6 border border-border">
        <h3 className="text-xl font-semibold mb-4 text-primary">Certified Skills</h3>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <span 
              key={index}
              className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm border border-primary/20 hover:bg-primary/20 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Certification Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-secondary/20 rounded-lg p-6 border border-border text-center">
          <div className="text-3xl font-bold text-primary mb-2">6</div>
          <div className="text-muted-foreground">Active Certifications</div>
        </div>
        <div className="bg-secondary/20 rounded-lg p-6 border border-border text-center">
          <div className="text-3xl font-bold text-accent mb-2">4</div>
          <div className="text-muted-foreground">Cloud Platforms</div>
        </div>
        <div className="bg-secondary/20 rounded-lg p-6 border border-border text-center">
          <div className="text-3xl font-bold text-primary mb-2">100%</div>
          <div className="text-muted-foreground">Verification Rate</div>
        </div>
      </div>

      {/* Continuous Learning */}
      <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg p-6 border border-accent/20 text-center">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Continuous Learning</h3>
        <p className="text-muted-foreground mb-4">
          Like mastering chess openings, I continuously update my technical certifications 
          and strategic thinking skills to stay ahead of industry trends.
        </p>
        <button className="neon-button">
          View Learning Path
        </button>
      </div>
    </div>
  );
};

export default CertificationsSection;