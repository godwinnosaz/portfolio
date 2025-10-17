export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I’m a passionate Full Stack Developer dedicated to building clean, scalable, and user-focused digital experiences. My expertise spans Web, Android, iOS, Desktop, and SaaS platforms, with strong skills in AI tools, debugging, cybersecurity, and algorithms.

            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I enjoy transforming complex problems into elegant solutions through innovative design and efficient code. Whether collaborating in a team or working independently, I prioritize performance, security, and user satisfaction.

            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">

             Always eager to learn, build, and grow — one project at a time.
              
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-6 bg-background rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="text-xl font-semibold mb-2 text-accent">Education</h3>
              <p className="text-muted-foreground">BEng Mechatronics Engineering (Ongoing)</p>
              <p className="text-sm text-muted-foreground">University of Benin</p>
            </div>

            <div className="p-6 bg-background rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="text-xl font-semibold mb-2 text-accent">Experience</h3>
              <p className="text-muted-foreground">3+ Years in Full Stack Development</p>
              <p className="text-sm text-muted-foreground">Web, Mobile & Desktop Applications</p>
            </div>

            <div className="p-6 bg-background rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="text-xl font-semibold mb-2 text-accent">Focus</h3>
              <p className="text-muted-foreground">Performance & User Experience</p>
              <p className="text-sm text-muted-foreground">Scalable & Maintainable Code</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
