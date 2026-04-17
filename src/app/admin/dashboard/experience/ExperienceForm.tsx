"use client";

import { useRef, useState } from "react";
import { createExperience, deleteExperience, updateExperience } from "@/actions/experience.actions";
import { Plus, Trash2, Edit } from "lucide-react";

export function ExperienceForm({ initialData }: { initialData?: any }) {
  const [isOpen, setIsOpen] = useState(!!initialData);
  const [loading, setLoading] = useState(false);
  const [isCurrent, setIsCurrent] = useState(initialData?.isCurrent || false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setLoading(true);
    
    const formData = new FormData(formRef.current);
    formData.append("isCurrent", isCurrent ? "true" : "false");
    
    if (initialData?.id) {
      await updateExperience(initialData.id, formData);
    } else {
      await createExperience(formData);
    }
    
    setLoading(false);
    if (!initialData) {
      setIsOpen(false);
      setIsCurrent(false);
      formRef.current.reset();
    } else {
      alert("Experience updated successfully");
    }
  };

  if (!isOpen && !initialData) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-brand text-dark-base px-4 py-2 rounded-lg font-bold hover:bg-brand-hover transition-colors"
      >
        <Plus className="w-5 h-5" />
        Add Experience
      </button>
    );
  }

  if (!isOpen && initialData) {
    return (
      <button onClick={() => setIsOpen(true)} className="text-brand hover:underline p-2">
         <Edit className="w-4 h-4" />
      </button>
    );
  }

  return (
    <div className="mb-8 glass-panel p-6 rounded-xl border border-brand/20">
      <h2 className="text-xl font-bold mb-4">{initialData ? "Edit Experience" : "Add New Experience"}</h2>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Title / Role</label>
            <input name="title" defaultValue={initialData?.title} required className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Company / Institution</label>
            <input name="company" defaultValue={initialData?.company} required className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Type</label>
            <select name="type" defaultValue={initialData?.type} className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white">
              <option value="work">Work</option>
              <option value="education">Education</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Location</label>
            <input name="location" defaultValue={initialData?.location} className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Start Date</label>
            <input name="startDate" defaultValue={initialData?.startDate ? new Date(initialData.startDate).toISOString().slice(0, 10) : ''} type="date" required className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">End Date</label>
            <input 
              name="endDate" 
              defaultValue={initialData?.endDate ? new Date(initialData.endDate).toISOString().slice(0, 10) : ''}
              type="date" 
              disabled={isCurrent} 
              className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white disabled:opacity-50" 
            />
            <div className="mt-2 flex items-center">
              <input 
                type="checkbox" 
                id="isCurrent"
                checked={isCurrent}
                onChange={(e) => setIsCurrent(e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="isCurrent" className="text-sm text-gray-400">Current position</label>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Description</label>
          <textarea name="description" defaultValue={initialData?.description} rows={3} className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white"></textarea>
        </div>

        <div className="flex gap-4 pt-4">
          <button type="submit" disabled={loading} className="bg-brand text-dark-base px-6 py-2 rounded font-bold hover:bg-brand-hover">
             {loading ? 'Saving...' : (initialData ? 'Update Experience' : 'Save Experience')}
          </button>
          <button type="button" onClick={() => setIsOpen(initialData ? false : false)} className="text-gray-400 hover:text-white px-4 py-2">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export function DeleteExperienceButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this specific experience record?")) {
      setLoading(true);
      await deleteExperience(id);
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-red-500 hover:underline text-sm font-medium disabled:opacity-50"
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
}
