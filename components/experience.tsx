export default function Experience() {
  const experiences = [
    {
      title: "API Developer",
      company: "Velux Pay",
      period: "June 2023 – Present",
      achievements: [
        "Designed and implemented data models and descriptive metadata schemas, enhancing data scalability and accessibility by 35%",
        "Developed and integrated PHP tools for the company's electronic library",
        "Increased software performance by 90% through efficient debugging and optimization",
      ],
    },
    {
      title: "API Developer",
      company: "Vplaza.com.ng",
      period: "April 2024 – Present",
      achievements: [
        "Designed and implemented data models and descriptive metadata schemas, enhancing data scalability and accessibility by 65%",
        "Developed and integrated PHP tools for the company's electronic library",
        "Increased software performance by 90% through efficient debugging and optimization",
      ],
      link: "https://www.vplaza.com.ng/",
    },
    {
      title: "API Developer",
      company: "Payking",
      period: "September 2024 – Present",
      achievements: [
        "Designed and implemented data models and descriptive metadata schemas, enhancing data scalability and accessibility by 65%",
        "Developed and integrated PHP tools for the company's electronic library",
        "Increased software performance by 90% through efficient debugging and optimization",
      ],
      link: "https://www.paykingweb.com/",
    },
    {
      title: "Web Developer",
      company: "G-Heli Technology Solutions",
      period: "June 2021 – December 2022",
      achievements: [
        "Created comprehensive data models and metadata schemas for patient information databases",
        "Enhanced metadata management, improving data findability by 35%",
        "Developed PHP and React-based tools to support the digital repository framework",
        "Improved software performance and responsiveness by 20% through bottleneck and bug identification",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-8 bg-background rounded-lg border border-border hover:border-accent transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-accent">{exp.title}</h3>
                  <p className="text-lg text-muted-foreground">{exp.company}</p>
                </div>
                <span className="text-sm text-muted-foreground bg-card px-3 py-1 rounded-full">{exp.period}</span>
              </div>

              <ul className="space-y-3">
                {exp.achievements.map((achievement, achIndex) => (
                  <li key={achIndex} className="flex gap-3 text-muted-foreground">
                    <span className="text-accent mt-1">▸</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>

              {exp.link && (
                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-accent hover:text-accent/80 transition-colors text-sm font-semibold"
                >
                  Visit Website →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
