import { MapPin } from "lucide-react"
import { motion } from "motion/react"

const Experience = () => {

  const experiences = [
    {
      period: "Dec 2026 - Present",
      role: "Frontend Developer Intern",
      company: "QSkill",
      location: "Remote",
      description: "Building a responsive multilingual text translation web application using React.js, Tailwind CSS, and RapidAPI, supporting real-time language selection and clean error/loading states. Improved UI responsiveness and rendering performance across viewports while debugging API edge cases and refining user workflows.",
      technologies: ["HTML", "TailwindCSS", "JavaScript", "React.js"],
      current: true,
    },
  ]

  return (
    <section id="experience" className="py-16 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 " />

      <div className="container mx-auto px-6 relative z-10 ">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 mx-auto text-center">
          <motion.h2
            className='text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground mx-auto items-center'
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: false,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >Experience
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-primary/70 via-primary/30 to-transparent md:translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166, 0.8)]" />

          {/* Experience Items */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: false,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="space-y-12">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >

                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div className={`pl-8 md:pl-0 ${idx % 2 == 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>

                  <div className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}>

                    <span className="text-sm text-primary font-medium ">{exp.period}</span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <div className="flex justify-center items-center gap-1 justify-start md:justify-end">
                      <MapPin className="w-4 h-4 text-primary" />
                      <p className="text-sm text-muted-foreground">{exp.location}</p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">{exp.description}</p>

                    <div className={`flex flex-wrap gap-2 mt-4 ${idx % 2 == 0 ? "md:justify-end" : ""}`}>{exp.technologies.map((tech, techIdx) => (
                      <span key={techIdx} className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground border border-border/50  hover:border-primary/50 hover:text-primary transition-all duration-300">{tech}</span>
                    ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

    </section>
  )
}

export default Experience
