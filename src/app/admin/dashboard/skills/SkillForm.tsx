"use client";

import { useRef, useState } from "react";
import { createSkill, deleteSkill, updateSkill } from "@/actions/skill.actions";
import { Plus, Trash2, Edit } from "lucide-react";

export function SkillForm({ initialData }: { initialData?: any }) {
  const [isOpen, setIsOpen] = useState(!!initialData);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setLoading(true);
    
    const formData = new FormData(formRef.current);
    if (initialData?.id) {
      await updateSkill(initialData.id, formData);
    } else {
      await createSkill(formData);
    }
    
    setLoading(false);
    if (!initialData) {
      setIsOpen(false);
      formRef.current.reset();
    } else {
      alert("Skill updated successfully");
    }
  };

  if (!isOpen && !initialData) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-brand text-dark-base px-4 py-2 rounded-lg font-bold hover:bg-brand-hover transition-colors"
      >
        <Plus className="w-5 h-5" />
        Add Skill
      </button>
    );
  }

  if (!isOpen && initialData) {
    return (
      <button onClick={() => setIsOpen(true)} className="text-brand hover:text-brand-hover p-2">
         <Edit className="w-4 h-4" />
      </button>
    );
  }

  return (
    <div className="mb-8 glass-panel p-6 rounded-xl border border-brand/20">
      <h2 className="text-xl font-bold mb-4">{initialData ? "Edit Skill" : "Add New Skill"}</h2>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Name</label>
            <input name="name" defaultValue={initialData?.name} required className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Category</label>
            <input name="category" defaultValue={initialData?.category} placeholder="e.g. Frontend, Backend, Tools" className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
        </div>
        
        <div>
          <label className="block text-sm text-gray-400 mb-1">Proficiency Level (0-100)</label>
          <input name="level" defaultValue={initialData?.level} type="number" min="0" max="100" className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
        </div>

        <div className="flex gap-4 pt-4">
          <button type="submit" disabled={loading} className="bg-brand text-dark-base px-6 py-2 rounded font-bold hover:bg-brand-hover">
             {loading ? 'Saving...' : (initialData ? 'Update Skill' : 'Save Skill')}
          </button>
          <button type="button" onClick={() => setIsOpen(initialData ? false : false)} className="text-gray-400 hover:text-white px-4 py-2">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export function DeleteSkillButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this skill?")) {
      setLoading(true);
      await deleteSkill(id);
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-red-500 hover:text-red-400 p-2"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
