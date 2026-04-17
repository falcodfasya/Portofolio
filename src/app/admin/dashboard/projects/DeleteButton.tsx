"use client";

import { deleteProject } from "@/actions/project.actions";
import { Trash2 } from "lucide-react";
import { useState } from "react";

export default function DeleteButton({ projectId }: { projectId: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this project?")) {
      setLoading(true);
      await deleteProject(projectId);
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="p-2 text-gray-400 hover:text-red-500 transition-colors bg-dark-base rounded border border-dark-border"
      title="Delete Project"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
