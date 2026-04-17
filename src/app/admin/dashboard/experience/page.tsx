import { prisma } from "@/lib/prisma";
import { Briefcase } from "lucide-react";
import { ExperienceForm, DeleteExperienceButton } from "./ExperienceForm";

export default async function ExperiencePage() {
  const experiences = await prisma.experience.findMany({
    orderBy: { startDate: "desc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Briefcase className="text-brand w-8 h-8" />
          Manage Experience
        </h1>
        <ExperienceForm />
      </div>

      <div className="grid grid-cols-1 gap-6">
        {experiences.map((exp) => (
          <div key={exp.id} className="glass-panel p-6 rounded-xl border border-dark-border hover:border-brand/30 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                <p className="text-brand font-medium">{exp.company}</p>
              </div>
              <span className="text-xs font-mono uppercase bg-dark-base px-2 py-1 rounded text-gray-400 border border-dark-border">
                {exp.type}
              </span>
            </div>
            
            <p className="text-sm text-gray-400 mb-4 block">
              {new Date(exp.startDate).toLocaleDateString()} — {exp.isCurrent ? "Present" : exp.endDate ? new Date(exp.endDate).toLocaleDateString() : ""}
              {exp.location && ` • ${exp.location}`}
            </p>
            
            <p className="text-gray-300">{exp.description}</p>
            
            <div className="mt-4 flex gap-4 pt-4 border-t border-dark-border">
              <ExperienceForm initialData={exp} />
              <DeleteExperienceButton id={exp.id} />
            </div>
          </div>
        ))}
        
        {experiences.length === 0 && (
          <div className="text-center p-12 glass-panel rounded-xl text-gray-500">
            No experiences added yet.
          </div>
        )}
      </div>
    </div>
  );
}
