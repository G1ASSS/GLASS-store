"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Folder, Plus, Edit2, Trash2, Check, X } from "lucide-react";

interface WishlistFolder {
  id: string;
  name: string;
  itemCount: number;
  color: string;
}

export function WishlistFolders() {
  const [folders, setFolders] = useState<WishlistFolder[]>([
    { id: "1", name: "Gift Ideas", itemCount: 5, color: "from-pink-500 to-rose-500" },
    { id: "2", name: "Tech Wishlist", itemCount: 8, color: "from-blue-500 to-cyan-500" },
    { id: "3", name: "Fashion", itemCount: 12, color: "from-purple-500 to-pink-500" },
  ]);
  const [isCreating, setIsCreating] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const colors = [
    "from-red-500 to-orange-500",
    "from-green-500 to-emerald-500",
    "from-blue-500 to-indigo-500",
    "from-purple-500 to-pink-500",
    "from-yellow-500 to-orange-500",
  ];

  const handleCreate = () => {
    if (!newFolderName.trim()) return;
    
    const newFolder: WishlistFolder = {
      id: Date.now().toString(),
      name: newFolderName,
      itemCount: 0,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
    
    setFolders([...folders, newFolder]);
    setNewFolderName("");
    setIsCreating(false);
  };

  const handleEdit = (id: string) => {
    if (!editName.trim()) return;
    
    setFolders(folders.map(f => 
      f.id === id ? { ...f, name: editName } : f
    ));
    setEditingId(null);
    setEditName("");
  };

  const handleDelete = (id: string) => {
    setFolders(folders.filter(f => f.id !== id));
  };

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--g1-text)]">
          Wishlist Collections
        </h3>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2 text-sm font-medium text-[var(--g1-text)] transition-all hover:bg-[var(--g1-badge-bg)]"
        >
          <Plus size={16} />
          New Folder
        </button>
      </div>

      <div className="space-y-3">
        {/* Create New Folder */}
        <AnimatePresence>
          {isCreating && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex gap-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-3">
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleCreate()}
                  placeholder="Folder name..."
                  autoFocus
                  className="flex-1 bg-transparent text-sm text-[var(--g1-text)] outline-none"
                />
                <button
                  onClick={handleCreate}
                  className="rounded-lg bg-[#c8a97e] p-2 text-white transition-colors hover:bg-[#b8997e]"
                >
                  <Check size={16} />
                </button>
                <button
                  onClick={() => {
                    setIsCreating(false);
                    setNewFolderName("");
                  }}
                  className="rounded-lg p-2 text-[var(--g1-text-subtle)] transition-colors hover:bg-[var(--g1-badge-bg)]"
                >
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Folder List */}
        {folders.map((folder, index) => (
          <motion.div
            key={folder.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4 transition-all hover:bg-[var(--g1-badge-bg)]"
          >
            {editingId === folder.id ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleEdit(folder.id)}
                  className="flex-1 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-3 py-2 text-sm text-[var(--g1-text)] outline-none"
                  autoFocus
                />
                <button
                  onClick={() => handleEdit(folder.id)}
                  className="rounded-lg bg-[#c8a97e] p-2 text-white"
                >
                  <Check size={16} />
                </button>
                <button
                  onClick={() => {
                    setEditingId(null);
                    setEditName("");
                  }}
                  className="rounded-lg p-2 text-[var(--g1-text-subtle)]"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${folder.color}`}>
                  <Folder size={20} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-[var(--g1-text)]">
                    {folder.name}
                  </h4>
                  <p className="text-xs text-[var(--g1-text-subtle)]">
                    {folder.itemCount} {folder.itemCount === 1 ? "item" : "items"}
                  </p>
                </div>
                <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    onClick={() => {
                      setEditingId(folder.id);
                      setEditName(folder.name);
                    }}
                    className="rounded-lg p-2 text-[var(--g1-text-subtle)] transition-colors hover:bg-[var(--g1-card-bg)]"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(folder.id)}
                    className="rounded-lg p-2 text-red-400 transition-colors hover:bg-red-500/10"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
