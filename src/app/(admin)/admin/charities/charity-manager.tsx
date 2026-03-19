"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useConfirm } from "@/components/ui/confirm-modal";
import { Plus, Edit3, Trash2, Star, Save, X } from "lucide-react";

interface Charity {
  id: string;
  name: string;
  description: string;
  image_url: string | null;
  website_url: string | null;
  is_featured: boolean;
  charity_events: { id: string; title: string; event_date: string }[];
}

interface CharityManagerProps {
  charities: Charity[];
}

export function CharityManager({ charities }: CharityManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { confirm } = useConfirm();

  const resetForm = () => {
    setName("");
    setDescription("");
    setWebsiteUrl("");
    setIsFeatured(false);
    setEditingId(null);
    setShowForm(false);
  };

  const startEdit = (charity: Charity) => {
    setName(charity.name);
    setDescription(charity.description);
    setWebsiteUrl(charity.website_url || "");
    setIsFeatured(charity.is_featured);
    setEditingId(charity.id);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const supabase = createClient();
    const payload = { name, description, website_url: websiteUrl || null, is_featured: isFeatured };

    if (editingId) {
      await supabase.from("charities").update(payload).eq("id", editingId);
    } else {
      await supabase.from("charities").insert(payload);
    }

    resetForm();
    setLoading(false);
    router.refresh();
  };

  const handleDelete = async (id: string) => {
    const ok = await confirm("Delete this charity?", "Users who selected it will be unlinked.", { confirmLabel: "Delete", variant: "danger" });
    if (!ok) return;
    const supabase = createClient();
    await supabase.from("charities").delete().eq("id", id);
    router.refresh();
  };

  const toggleFeatured = async (id: string, current: boolean) => {
    const supabase = createClient();
    await supabase.from("charities").update({ is_featured: !current }).eq("id", id);
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {/* Add Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-medium px-4 py-2.5 rounded-lg transition-all cursor-pointer"
        >
          <Plus size={16} />
          Add Charity
        </button>
      )}

      {/* Form */}
      {showForm && (
        <form onSubmit={handleSave} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-white">
              {editingId ? "Edit Charity" : "New Charity"}
            </h2>
            <button type="button" onClick={resetForm} className="text-gray-500 hover:text-white cursor-pointer">
              <X size={20} />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={3}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Website URL</label>
            <input
              type="url"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#22c55e]/50 transition-all"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="accent-[#f59e0b]"
            />
            <span className="text-sm text-gray-300">Featured charity</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-medium px-6 py-2.5 rounded-lg transition-all disabled:opacity-50 cursor-pointer"
          >
            <Save size={16} />
            {loading ? "Saving..." : editingId ? "Update" : "Create"}
          </button>
        </form>
      )}

      {/* Charity List */}
      <div className="space-y-3">
        {charities.map((charity) => (
          <div key={charity.id} className="bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-medium">{charity.name}</h3>
                  {charity.is_featured && (
                    <Star size={14} className="text-[#f59e0b] fill-[#f59e0b]" />
                  )}
                </div>
                <p className="text-sm text-gray-400 mt-1 line-clamp-2">{charity.description}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {charity.charity_events?.length || 0} events
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleFeatured(charity.id, charity.is_featured)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    charity.is_featured
                      ? "text-[#f59e0b] bg-[#f59e0b]/10"
                      : "text-gray-500 hover:text-[#f59e0b]"
                  }`}
                  title={charity.is_featured ? "Remove featured" : "Make featured"}
                >
                  <Star size={16} />
                </button>
                <button
                  onClick={() => startEdit(charity)}
                  className="p-1.5 text-gray-500 hover:text-[#3b82f6] transition-colors cursor-pointer"
                >
                  <Edit3 size={16} />
                </button>
                <button
                  onClick={() => handleDelete(charity.id)}
                  className="p-1.5 text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
