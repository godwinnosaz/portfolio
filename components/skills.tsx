export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["PHP", "JavaScript", "Python", "TypeScript"],
    },
    {
      title: "Frontend",
      skills: ["React", "HTML/CSS", "Bootstrap", "Tailwind CSS"],
    },
    {
      title: "Backend",
      skills: ["Laravel", "Node.js", "RESTful APIs", "PHP MVC"],
    },
    {
      title: "Mobile",
      skills: ["Android Studio", "Ionic", "React Native", "iOS"],
    },
    {
      title: "Desktop",
      skills: ["Electron", "Cross-platform", "Desktop Apps"],
    },
    {
      title: "Databases",
      skills: ["MySQL", "MariaDB", "JSON", "Complex Systems"],
    },
    {
      title: "Tools & Platforms",
      skills: ["VS Code", "Git", "Docker", "Linux"],
    },
    {
      title: "Specializations",
      skills: ["AI Tools", "Debugging", "Cybersecurity", "Algorithms"],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Skills & Expertise</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-lg border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 group"
            >
              <h3 className="text-lg font-semibold mb-4 text-accent group-hover:text-accent">{category.title}</h3>
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
