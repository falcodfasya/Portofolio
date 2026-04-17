"use client";

import { useRef, useState, useEffect } from "react";
import { createProject, updateProject } from "@/actions/project.actions";
import { Plus, Edit } from "lucide-react";

export default function ProjectForm({ initialData }: { initialData?: any }) {
  const [isOpen, setIsOpen] = useState(!!initialData);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setLoading(true);
    
    const formData = new FormData(formRef.current);
    const image = formData.get("image") as File;
    if (image && image.size === 0) {
      formData.delete("image");
    }

    if (initialData?.id) {
      await updateProject(initialData.id, formData);
    } else {
      await createProject(formData);
    }
    
    setLoading(false);
    if (!initialData) {
      setIsOpen(false);
      formRef.current.reset();
    } else {
      // For edit, just show success temporarily or close
      alert("Updated successfully");
    }
  };

  if (!isOpen && !initialData) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="mb-8 flex items-center gap-2 bg-brand text-dark-base px-4 py-2 rounded-lg font-bold hover:bg-brand-hover transition-colors"
      >
        <Plus className="w-5 h-5" />
        Add New Project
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
      <h2 className="text-xl font-bold mb-4">{initialData ? "Edit Project" : "Create New Project"}</h2>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Title</label>
            <input name="title" defaultValue={initialData?.title} required className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Category</label>
            <input name="category" defaultValue={initialData?.category} className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
        </div>
        
        <div>
          <label className="block text-sm text-gray-400 mb-1">Description</label>
          <textarea name="description" defaultValue={initialData?.description} required rows={3} className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white"></textarea>
        </div>

        <div>
           <label className="block text-sm text-gray-400 mb-1">Tech Stack (comma separated)</label>
           <input name="techStack" defaultValue={initialData?.techStack} required className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Source URL</label>
            <input name="sourceUrl" defaultValue={initialData?.sourceUrl} type="url" className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Live URL</label>
            <input name="liveUrl" defaultValue={initialData?.liveUrl} type="url" className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Project Image {initialData?.imageUrl && "(Leave empty to keep)"}</label>
            <input name="image" type="file" accept="image/*" className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Status</label>
            <select name="status" defaultValue={initialData?.status} className="w-full bg-dark-base border border-dark-border rounded px-3 py-2 text-white">
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button type="submit" disabled={loading} className="bg-brand text-dark-base px-6 py-2 rounded font-bold hover:bg-brand-hover">
             {loading ? 'Saving...' : (initialData ? 'Update Project' : 'Save Project')}
          </button>
          <button type="button" onClick={() => setIsOpen(initialData ? false : false)} className="text-gray-400 hover:text-white px-4 py-2">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
