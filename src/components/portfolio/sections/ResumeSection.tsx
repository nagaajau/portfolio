const ResumeSection = () => {
  const experience = [
    {
      title: "MERN Stack Developer",
      company: "Vishnuspire LLP",
      period: "2025 (Jan – Jun)",
      achievements: [
        "Designed and developed responsive front-end interfaces using React.js",
        "Built and integrated RESTful APIs with Express.js and Node.js",
        "Managed and optimized data handling with MongoDB for better performance",
      ],
      certificate: "/intern_certificate.pdf", // added certificate path
    },
  ];

  const education = [
    {
      degree: "Bachelor of Computer Science",
      school: "Lakireddy Bali Reddy College of Engineering",
      period: "2021 - 25",
      focus: "Information Technology",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-accent mb-2">Professional Resume</h2>
          <p className="text-muted-foreground">Strategic developer with a passion for elegant solutions</p>
        </div>
        <button className="neon-button">
          <a
            href="/resume.pdf"
            download="Ajay_Polisetty_Resume.pdf"
            className="block w-full h-full"
          >
            📄 Download Resume
          </a>
        </button>
      </div>

      {/* Experience */}
      <div>
        <h3 className="text-xl font-semibold mb-6 text-primary">Experience</h3>
        <div className="space-y-6">
          {experience.map((job, index) => (
            <div
              key={index}
              className="bg-secondary/20 rounded-lg p-6 border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-foreground">{job.title}</h4>
                  <p className="text-accent font-medium">{job.company}</p>
                </div>
                <span className="text-muted-foreground font-mono text-sm bg-muted/20 px-3 py-1 rounded-full">
                  {job.period}
                </span>
              </div>

              <ul className="space-y-2 mb-4">
                {job.achievements.map((achievement, achIndex) => (
                  <li key={achIndex} className="text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>

              {/* Intern Certificate Button */}
              {job.certificate && (
                <div>
                  <button className="neon-button">
                    <a
                      href={job.certificate}
                      download="Intern_Certificate.pdf"
                      className="block w-full h-full"
                    >
                      🎓 Download Certificate
                    </a>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <h3 className="text-xl font-semibold mb-6 text-primary">Education</h3>
        <div className="space-y-4">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-secondary/20 rounded-lg p-6 border border-border"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div>
                  <h4 className="text-lg font-semibold text-foreground">{edu.degree}</h4>
                  <p className="text-accent font-medium">{edu.school}</p>
                  <p className="text-muted-foreground text-sm">{edu.focus}</p>
                </div>
                <span className="text-muted-foreground font-mono text-sm bg-muted/20 px-3 py-1 rounded-full">
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResumeSection;
