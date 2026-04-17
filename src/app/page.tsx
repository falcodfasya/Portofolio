import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { Code, ExternalLink, ArrowRight, Code2, Briefcase, Mail } from "lucide-react";
import { AnimateIn, StaggerContainer, StaggerItem } from "@/components/AnimateIn";
import ContactForm from "@/components/ContactForm";

export default async function Home() {
  const projects = await prisma.project.findMany({
    where: { status: "published" },
    orderBy: { createdAt: "desc" },
  });

  const skills = await prisma.skill.findMany({
    orderBy: { level: "desc" },
  });

  const experiences = await prisma.experience.findMany({
    orderBy: { startDate: "desc" },
  });

  return (
    <main className="flex-1 w-full flex flex-col">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center justify-center relative overflow-hidden px-4 md:px-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand/10 via-dark-base to-dark-base pointer-events-none"></div>
        
        <AnimateIn delay={0.1} className="max-w-5xl w-full mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand/30 bg-brand/5 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
            <span className="text-sm font-medium text-brand">Available for new opportunities</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Engineering <span className="glow-text text-brand block sm:inline">Scalable</span> <br className="hidden sm:block"/>
            Backend Systems
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            I'm a Fullstack Developer specializing in robust backend architectures, 
            seamless API integration, and creating polished, high-performance user interfaces.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="#projects" className="bg-brand text-dark-base px-8 py-3 rounded-lg font-bold hover:bg-brand-hover transition-all glow-border flex items-center justify-center gap-2">
              View Work <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#contact" className="bg-dark-panel border border-dark-border text-white px-8 py-3 rounded-lg font-medium hover:bg-white/5 transition-all text-center">
              Contact Me
            </Link>
          </div>
        </AnimateIn>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 md:px-8 bg-dark-base/50 w-full">
        <div className="max-w-7xl mx-auto">
          <AnimateIn delay={0.1} className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Code2 className="text-brand w-8 h-8" />
              Featured Projects
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              A selection of my recent work focusing on fullstack development, database architecture, and cohesive design systems.
            </p>
          </AnimateIn>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <StaggerItem key={project.id} className="glass-panel group rounded-2xl overflow-hidden hover:border-brand/30 transition-all duration-300 flex flex-col">
                <Link href={`/project/${project.id}`} className="block h-48 w-full bg-dark-panel relative border-b border-dark-border overflow-hidden">
                  {project.imageUrl ? (
                    <Image src={project.imageUrl} alt={project.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600 font-mono text-sm">No Image Provided</div>
                  )}
                  <div className="absolute inset-0 bg-brand/0 group-hover:bg-brand/10 transition-colors duration-300"></div>
                </Link>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="text-xs font-mono text-brand mb-3 uppercase tracking-wider">{project.category || 'App'}</div>
                  <Link href={`/project/${project.id}`}>
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-brand transition-colors">{project.title}</h3>
                  </Link>
                  <p className="text-gray-400 text-sm mb-6 line-clamp-3">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                    {project.techStack.split(',').slice(0, 3).map((tech, i) => (
                      <span key={i} className="text-xs font-mono px-2 py-1 bg-dark-base rounded border border-dark-border text-gray-300">
                        {tech.trim()}
                      </span>
                    ))}
                    {project.techStack.split(',').length > 3 && (
                      <span className="text-xs font-mono px-2 py-1 text-gray-500">+{project.techStack.split(',').length - 3}</span>
                    )}
                  </div>
                  
                  <div className="flex gap-4 pt-4 border-t border-dark-border">
                    {project.sourceUrl && (
                      <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white flex items-center gap-2 text-sm transition-colors">
                        <Code className="w-4 h-4" /> Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-brand hover:text-brand-hover flex items-center gap-2 text-sm transition-colors ml-auto">
                        Live Preview <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}

            {projects.length === 0 && (
              <div className="col-span-3 text-center py-20 text-gray-500 border border-dashed border-dark-border rounded-2xl">
                No published projects yet. Check back soon.
              </div>
            )}
          </StaggerContainer>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 md:px-8 w-full max-w-7xl mx-auto">
        <AnimateIn className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Code className="text-brand w-8 h-8" />
            Technical Expertise
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Tools, languages, and frameworks I use to bring digital products to life.
          </p>
        </AnimateIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <StaggerItem key={skill.id} className="glass-panel p-6 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand/5 rounded-bl-full -mr-12 -mt-12 transition-transform group-hover:scale-150 duration-500"></div>
              <h3 className="text-xl font-bold text-white mb-2">{skill.name}</h3>
              <p className="text-brand font-mono text-xs mb-4 uppercase tracking-wider">{skill.category}</p>
              <div className="w-full bg-dark-base rounded-full h-2 border border-dark-border overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-brand to-[#00cc80] h-full rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </StaggerItem>
          ))}
          {skills.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500">
              Skills data is currently empty.
            </div>
          )}
        </StaggerContainer>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-4 md:px-8 bg-dark-base/50 w-full">
        <div className="max-w-4xl mx-auto">
          <AnimateIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Briefcase className="text-brand w-8 h-8" />
              Experience & Education
            </h2>
          </AnimateIn>

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <AnimateIn key={exp.id} delay={i * 0.1} className="relative pl-8 md:pl-0">
                <div className="md:flex md:gap-8 items-start relative">
                  {/* Timeline Node */}
                  <div className="hidden md:flex flex-col items-center w-32 shrink-0 pt-1">
                    <span className="text-sm font-mono text-gray-400">
                      {new Date(exp.startDate).getFullYear()} — {exp.isCurrent ? 'Present' : exp.endDate ? new Date(exp.endDate).getFullYear() : ''}
                    </span>
                  </div>
                  
                  {/* Timeline Content */}
                  <div className="glass-panel p-8 rounded-2xl flex-1 relative border border-dark-border hover:border-brand/30 transition-colors">
                    {/* Mobile Date */}
                    <span className="md:hidden text-brand font-mono text-xs mb-4 inline-block bg-brand/10 px-3 py-1 rounded-full">
                      {new Date(exp.startDate).getFullYear()} — {exp.isCurrent ? 'Present' : exp.endDate ? new Date(exp.endDate).getFullYear() : ''}
                    </span>
                    
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                      <span className="hidden sm:inline-block text-xs font-mono uppercase bg-dark-base px-2 py-1 rounded text-gray-500 border border-dark-border">
                        {exp.type}
                      </span>
                    </div>
                    
                    <div className="text-brand font-medium mb-4">{exp.company} {exp.location && <span className="text-gray-500 font-normal"> • {exp.location}</span>}</div>
                    
                    <p className="text-gray-400 leading-relaxed font-light">{exp.description}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
            
            {experiences.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                Experience data is currently empty.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 md:px-8 w-full max-w-7xl mx-auto">
        <AnimateIn className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Mail className="text-brand w-8 h-8" />
            Let's Collaborate
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Currently available for freelance assignments and full-time roles. 
            Have a project in mind? Drop me a message!
          </p>
        </AnimateIn>
        
        <ContactForm />
      </section>
    </main>
  );
}
