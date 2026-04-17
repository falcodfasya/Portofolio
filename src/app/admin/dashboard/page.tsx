import { prisma } from "@/lib/prisma";
import { FolderKanban, Code2, Briefcase, MessageSquare } from "lucide-react";

export default async function DashboardPage() {
  const [projectCount, skillCount, expCount, messageCount] = await Promise.all([
    prisma.project.count(),
    prisma.skill.count(),
    prisma.experience.count(),
    prisma.message.count({ where: { read: false } }),
  ]);

  const stats = [
    { name: "Total Projects", value: projectCount, icon: FolderKanban, color: "text-blue-400" },
    { name: "Total Skills", value: skillCount, icon: Code2, color: "text-brand" },
    { name: "Experiences", value: expCount, icon: Briefcase, color: "text-purple-400" },
    { name: "Unread Messages", value: messageCount, icon: MessageSquare, color: "text-red-400" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="glass-panel p-6 rounded-xl flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium mb-1">{stat.name}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-dark-base border border-dark-border ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 glass-panel p-6 rounded-xl">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <p className="text-gray-400">Use the sidebar to navigate to specific modules to add, edit, or remove content from your portfolio.</p>
      </div>
    </div>
  );
}
