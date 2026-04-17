import { prisma } from "@/lib/prisma";
import { Code2 } from "lucide-react";
import { SkillForm, DeleteSkillButton } from "./SkillForm";

export default async function SkillsPage() {
  const skills = await prisma.skill.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Code2 className="text-brand w-8 h-8" />
          Manage Skills
        </h1>
        <SkillForm />
      </div>

      <div className="glass-panel rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-dark-panel border-b border-dark-border text-gray-400 text-sm">
            <tr>
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Proficiency</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-border">
            {skills.map((skill) => (
              <tr key={skill.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-medium text-white">{skill.name}</td>
                <td className="px-6 py-4 text-gray-400">{skill.category || "-"}</td>
                <td className="px-6 py-4">
                  <div className="w-full bg-dark-base rounded-full h-2 border border-dark-border">
                    <div className="bg-brand h-2 rounded-full" style={{ width: `${skill.level || 0}%` }}></div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-3">
                  <SkillForm initialData={skill} />
                  <DeleteSkillButton id={skill.id} />
                </td>
              </tr>
            ))}
            
            {skills.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                  No skills added yet. Click 'Add Skill' to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
