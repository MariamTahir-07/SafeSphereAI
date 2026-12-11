'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, X, Pencil, Trash2, CheckCircle2, AlertTriangle, ChevronDown } from 'lucide-react';
import PageHeader from '@/components/page-header';
import { useParentData, type Child } from '@/hooks/use-parent-data';

const safetyTips = [
  {
    title: 'Set Screen Time Limits',
    content: 'Establish daily screen time limits and create tech-free zones (like bedrooms and dinner tables). Consistency is key — set rules and stick to them.',
  },
  {
    title: 'Talk About Online Safety',
    content: 'Have regular, open conversations about what your children see and do online. Ask about their favorite apps and games, and who they interact with.',
  },
  {
    title: 'Enable Parental Controls',
    content: 'Use built-in parental controls on devices and platforms. Set up content filters, app restrictions, and privacy settings appropriate for their age.',
  },
  {
    title: 'Teach Critical Thinking',
    content: 'Help your children question what they see online. Teach them to verify sources, spot scams, and think before sharing personal information.',
  },
  {
    title: 'Create a Safe Space',
    content: 'Let your children know they can come to you if they see something upsetting online. Avoid punishing them for being honest — focus on solutions together.',
  },
  {
    title: 'Lead by Example',
    content: 'Model healthy digital habits yourself. If you want your children to put their phones down, show them you can too.',
  },
];

export default function ParentPage() {
  const { children, loaded, addChild, updateChild, deleteChild } = useParentData();
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAge, setEditAge] = useState('');
  const [openTip, setOpenTip] = useState<number | null>(0);

  const handleAdd = () => {
    if (!newName.trim() || !newAge.trim()) return;
    addChild(newName.trim(), parseInt(newAge) || 10);
    setNewName('');
    setNewAge('');
    setShowAdd(false);
  };

  const handleEdit = (child: Child) => {
    if (editingId === child.id) {
      updateChild(child.id, {
        name: editName.trim() || child.name,
        age: parseInt(editAge) || child.age,
      });
      setEditingId(null);
    } else {
      setEditingId(child.id);
      setEditName(child.name);
      setEditAge(String(child.age));
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this child profile?')) {
      deleteChild(id);
    }
  };

  return (
    <main className="relative min-h-screen w-full px-6 pb-20">
      <PageHeader
        title="PARENT CORNER"
        subtitle="Manage your children's profiles, monitor their progress, and access expert safety tips."
        icon={Users}
      />

      <div className="mx-auto max-w-5xl space-y-12">
        {/* Children section */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl text-white">CHILDREN</h2>
            <button
              onClick={() => setShowAdd(!showAdd)}
              className="inline-flex items-center gap-2 rounded-full bg-[#A8977A] px-5 py-2 text-sm font-semibold text-[#161711] transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <Plus className="h-4 w-4" />
              Add Child
            </button>
          </div>

          {/* Add form */}
          <AnimatePresence>
            {showAdd && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 overflow-hidden"
              >
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                    <div className="flex-1">
                      <label className="mb-2 block text-xs font-medium text-[#A8977A]">
                        Child's Name
                      </label>
                      <input
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Enter name..."
                        className="w-full rounded-xl border border-[#45362C]/50 bg-[#161711]/60 px-4 py-3 text-sm text-white placeholder:text-[#A8977A]/30 focus:border-[#A8977A] focus:outline-none focus:ring-1 focus:ring-[#A8977A] transition-all"
                      />
                    </div>
                    <div className="w-full sm:w-32">
                      <label className="mb-2 block text-xs font-medium text-[#A8977A]">
                        Age
                      </label>
                      <input
                        type="number"
                        value={newAge}
                        onChange={(e) => setNewAge(e.target.value)}
                        placeholder="Age..."
                        className="w-full rounded-xl border border-[#45362C]/50 bg-[#161711]/60 px-4 py-3 text-sm text-white placeholder:text-[#A8977A]/30 focus:border-[#A8977A] focus:outline-none focus:ring-1 focus:ring-[#A8977A] transition-all"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleAdd}
                        className="rounded-xl bg-[#A8977A] px-6 py-3 text-sm font-semibold text-[#161711] transition-all hover:scale-105 active:scale-95"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setShowAdd(false)}
                        className="rounded-xl border border-[#45362C]/50 px-4 py-3 text-sm text-[#A8977A] transition-all hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Children grid */}
          {!loaded ? (
            <div className="glass-card rounded-2xl p-12 text-center text-[#A8977A]/50">
              Loading...
            </div>
          ) : children.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center">
              <p className="text-sm text-[#A8977A]/60">
                No children added yet. Click "Add Child" to get started.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {children.map((child, i) => (
                <motion.div
                  key={child.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className="glass-card group rounded-2xl p-6 transition-all duration-300 hover:border-[#A8977A]/40">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A8977A]/20 bg-[#A8977A]/5">
                          <span className="font-display text-xl text-[#A8977A]">
                            {child.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        {editingId === child.id ? (
                          <div className="space-y-2">
                            <input
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="block w-full rounded-lg border border-[#45362C]/50 bg-[#161711]/60 px-3 py-1.5 text-sm text-white focus:border-[#A8977A] focus:outline-none"
                            />
                            <input
                              type="number"
                              value={editAge}
                              onChange={(e) => setEditAge(e.target.value)}
                              className="block w-20 rounded-lg border border-[#45362C]/50 bg-[#161711]/60 px-3 py-1.5 text-sm text-white focus:border-[#A8977A] focus:outline-none"
                            />
                          </div>
                        ) : (
                          <div>
                            <h3 className="font-display text-lg text-white">
                              {child.name}
                            </h3>
                            <p className="text-xs text-[#A8977A]/60">
                              Age {child.age}
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleEdit(child)}
                          className="rounded-lg p-2 text-[#A8977A]/60 transition-colors hover:bg-[#A8977A]/10 hover:text-[#A8977A]"
                        >
                          {editingId === child.id ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <Pencil className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          onClick={() => handleDelete(child.id)}
                          className="rounded-lg p-2 text-[#A8977A]/60 transition-colors hover:bg-red-400/10 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {[
                        { label: 'Level', value: child.level },
                        { label: 'XP', value: child.xp },
                        { label: 'Missions', value: child.missions },
                        { label: 'Badges', value: child.badges.length },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-xl border border-[#45362C]/30 bg-[#161711]/40 p-3 text-center"
                        >
                          <p className="font-display text-2xl text-white">
                            {stat.value}
                          </p>
                          <p className="text-[10px] font-medium tracking-wider text-[#A8977A] uppercase">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Status */}
                    <div className="mt-4 flex items-center gap-2">
                      {child.status === 'on-track' ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-green-400" />
                          <span className="text-xs font-medium text-green-400">
                            On Track
                          </span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-4 w-4 text-yellow-400" />
                          <span className="text-xs font-medium text-yellow-400">
                            Needs Attention
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Safety Tips Accordion */}
        <div>
          <h2 className="mb-6 font-display text-2xl text-white">SAFETY TIPS</h2>
          <div className="space-y-3">
            {safetyTips.map((tip, i) => (
              <div
                key={i}
                className="glass-card overflow-hidden rounded-2xl"
              >
                <button
                  onClick={() => setOpenTip(openTip === i ? null : i)}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <span className="text-sm font-medium text-white">
                    {tip.title}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#A8977A] transition-transform duration-300 ${
                      openTip === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openTip === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm font-light leading-relaxed text-[#A8977A]/70">
                        {tip.content}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
