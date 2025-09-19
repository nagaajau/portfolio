const SkillsSection = () => {
  const skillCategories = [

    {
      title: "Programming Languages",
      icon: "</>",
      skills: ["Python", "Java","Javascript","Typescript"]
    },

    {
      title: "Frontend",
      icon: "🎨",
      skills: ["ReactJS", "Tailwind CSS", "GSAP", "HTML5","CSS3","Responsive Design"]
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: ["Node.js", "Flask","Firebase",  "MySQL", "MongoDB", "REST APIs"]
    },
   
     {
      title: "AI",
      icon: "🧠",
      skills: ["LLM Integration","NLP","ML Algorithms","Agents & Automation"]
    },

    
    {
      title: "Tools",
      icon: "🛠️",
      skills: ["Git", "Vercel", "GitHub","Postman","VS Code"]
    }
  ];

  const strategicSkills = [
    { name: "Strategic Thinking", level: 95 },
    { name: "Problem Solving", level: 92 },
   
    { name: "User Experience", level: 90 },
    { name: "Team Collaboration", level: 87 }
  ];

  return (
    <div className="space-y-8">
      {/* Technical Skills */}
      <div>
        <h2 className="text-2xl font-semibold mb-6 text-accent">Technical Arsenal</h2>
        <div className="grid md:grid-cols-1 gap-6">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-secondary/20 rounded-lg p-6 border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/20 hover:bg-primary/20 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strategic Skills */}
      <div>
        <h2 className="text-2xl font-semibold mb-6 text-accent">Strategic Proficiency</h2>
        <div className="bg-secondary/20 rounded-lg p-6 border border-border">
          <div className="space-y-4">
            {strategicSkills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-foreground font-medium">{skill.name}</span>
                  <span className="text-primary font-semibold">{skill.level}%</span>
                </div>
                <div className="w-full bg-muted/30 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;