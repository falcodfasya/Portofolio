import { getProjects } from "@/actions/project.actions";
import ProjectForm from "./ProjectForm";
import Image from "next/image";
import { ExternalLink, Code } from "lucide-react";
import DeleteButton from "./DeleteButton";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Manage Projects</h1>
      
      <ProjectForm />

      <div className="grid grid-cols-1 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="glass-panel p-6 rounded-xl flex flex-col md:flex-row gap-6 items-start">
            {project.imageUrl ? (
              <div className="flex-shrink-0 w-full md:w-64 h-40 relative rounded-lg overflow-hidden bg-dark-base border border-dark-border">
                <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
              </div>
            ) : (
              <div className="flex-shrink-0 w-full md:w-64 h-40 rounded-lg bg-dark-base border border-dark-border flexitems-center justify-center text-gray-500">
                <span className="flex items-center justify-center h-full">No image</span>
              </div>
            )}
            
            <div className="flex-1 w-full flex flex-col">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold glow-text text-white">{project.title}</h3>
                  <div className="flex gap-2 items-center mt-1 text-sm text-brand">
                    <span className="capitalize">{project.status}</span>
                    {project.category && <span className="text-gray-500">• {project.category}</span>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <ProjectForm initialData={project} />
                  <DeleteButton projectId={project.id} />
                </div>
              </div>
              
              <p className="text-gray-400 mt-4 line-clamp-2">{project.description}</p>
              
              <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-sm font-mono text-gray-500 bg-dark-base px-3 py-1 rounded inline-block bg-opacity-50">
                  {project.techStack}
                </div>
                
                <div className="flex gap-3 text-sm">
                  {project.sourceUrl && (
                    <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors">
                      <Code className="w-4 h-4" /> Source
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-brand hover:text-brand-hover transition-colors">
                      <ExternalLink className="w-4 h-4" /> Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {projects.length === 0 && (
          <div className="text-center p-12 glass-panel rounded-xl text-gray-500">
            No projects found. Add your first project above.
          </div>
        )}
      </div>
    </div>
  );
}
