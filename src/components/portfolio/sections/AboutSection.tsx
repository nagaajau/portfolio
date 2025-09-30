const AboutSection = () => {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="bg-secondary/20 rounded-lg p-6 border border-border">
        <h2 className="text-2xl font-bold mb-4 text-accent">About Me</h2>
        <div className="space-y-3 text-muted-foreground text-justify">
          <p className="text-base leading-relaxed">
            Hi, I’m <span className="font-semibold text-primary">Ajay Polisetty</span> — 
            an <span className="font-medium">AI-driven Full-Stack Developer</span> with a 
            strong foundation in both software engineering and creative problem-solving.I’m currently pursuing my degree at <span className="font-semibold">LBRCE</span>, 
            where I’ve maintained a <span className="font-semibold">CGPA of 8.21</span>.
          </p>
          <br></br>
          <p className="text-base leading-relaxed">
            I love what I do — building software isn’t just work for me, it’s something I genuinely enjoy. 
            Every project is a chance to learn, experiment, and turn ideas into reality. 
            Curiosity and creativity drive my process, and I treat every challenge as an opportunity to grow.
          </p>
          <br></br>
          <p className="text-base leading-relaxed">
            Creativity isn’t limited to my code — it’s part of who I am. Whether I’m working on AI, 
            designing user experiences, or enjoying hobbies like chess, music production, and storytelling, 
            I thrive on creating meaningful things that blend logic with imagination.
          </p>
        </div>
      </div>

      {/* Extra Sections */}

    </div>
  );
};

export default AboutSection;
