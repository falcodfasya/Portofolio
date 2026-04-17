import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Code, ExternalLink, Calendar, Folder } from "lucide-react";
import { notFound } from "next/navigation";

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const project = await prisma.project.findUnique({
    where: { id },
  });

  if (!project) {
    notFound();
  }

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-12">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-gray-400 hover:text-brand transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to Portfolio
      </Link>
      
      <div className="glass-panel p-8 md:p-12 rounded-3xl mb-8">
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 glow-text text-white">{project.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <Folder className="w-4 h-4 text-brand" /> {project.category || 'App'}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-brand" /> {new Date(project.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
          
          <div className="flex gap-4 shrink-0">
            {project.sourceUrl && (
              <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-dark-base border border-dark-border px-4 py-2 rounded-lg hover:border-brand/50 transition-colors">
                <Code className="w-4 h-4" /> Source Code
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-brand text-dark-base px-4 py-2 rounded-lg font-bold hover:bg-brand-hover transition-colors">
                Visit Live <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {project.imageUrl && (
          <div className="w-full aspect-video relative rounded-xl overflow-hidden mb-12 border border-dark-border bg-dark-base">
            <Image 
              src={project.imageUrl} 
              alt={project.title} 
              fill 
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4 text-white">Project Overview</h2>
            <div className="prose prose-invert prose-brand max-w-none text-gray-300">
              {project.description.split('\n').map((paragraph, i) => (
                <p key={i} className="mb-4">{paragraph}</p>
              ))}
            </div>
          </div>
          
          <div>
            <div className="bg-dark-base border border-dark-border rounded-xl p-6">
              <h3 className="text-lg font-bold mb-4 text-white">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.split(',').map((tech, i) => (
                  <span key={i} className="text-sm font-mono px-3 py-1 bg-brand/10 text-brand border border-brand/20 rounded-lg">
                    {tech.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
