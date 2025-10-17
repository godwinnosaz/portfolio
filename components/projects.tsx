"use client"

import Link from "next/link"

export default function Projects() {
  const projects = [
    {
      title: "Full Stack Web Applications",
      description:
        "Built scalable web applications using React, Laravel, and modern web technologies. Focused on performance optimization and user experience.",
      tags: ["React", "Laravel", "PHP", "MySQL"],
      link: "https://github.com/godwinnosaz",
    },
    {
      title: "Mobile Applications",
      description:
        "Developed cross-platform mobile applications for Android and iOS using Ionic and React Native. Implemented complex features and APIs.",
      tags: ["Android", "iOS", "Ionic", "React Native"],
      link: "https://github.com/godwinnosaz",
    },
    {
      title: "API Development & Integration",
      description:
        "Designed and implemented RESTful APIs with complex data models. Integrated third-party services and optimized API performance.",
      tags: ["RESTful APIs", "PHP", "JSON", "Integration"],
      link: "https://github.com/godwinnosaz",
    },
    {
      title: "Desktop Applications",
      description:
        "Created cross-platform desktop applications using Electron. Delivered professional tools with intuitive interfaces.",
      tags: ["Electron", "Desktop", "Cross-platform"],
      link: "https://github.com/godwinnosaz",
    },
    {
      title: "SaaS Solutions",
      description:
        "Built complete SaaS platforms with user authentication, payment integration, and scalable architecture.",
      tags: ["SaaS", "Full Stack", "Scalable"],
      link: "https://github.com/godwinnosaz",
    },
    {
      title: "AI-Powered Tools",
      description:
        "Integrated AI tools and machine learning models into applications. Worked with modern AI frameworks and APIs.",
      tags: ["AI", "Machine Learning", "Python"],
      link: "https://github.com/godwinnosaz",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Link
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-card rounded-lg border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-3 text-accent group-hover:text-accent">{project.title}</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 text-xs font-semibold bg-primary/20 text-accent rounded-full group-hover:bg-primary/30 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 text-accent text-sm font-semibold group-hover:translate-x-1 transition-transform">
                View on GitHub →
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="https://github.com/godwinnosaz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/50"
          >
            View All Projects on GitHub
          </Link>
        </div>
      </div>
    </section>
  )
}
