import React, { useState } from "react";
import {
  Layers,
  Search,
  ExternalLink,
  Github,
  Sparkles,
  Plus,
  ArrowUpRight,
  Code,
  CheckCircle2,
  Sliders,
  Trash2,
} from "lucide-react";
import { Project, Language } from "../types";
import { ProjectDetailModal } from "./ProjectDetailModal";

interface ProjectsSectionProps {
  projects: Project[];
  lang: Language;
  onAddProject: (newProj: Project) => void;
  onUpdateProject?: (updatedProj: Project) => void;
  onDeleteProject?: (projId: string) => void;
  isAdminUnlocked?: boolean;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  lang,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  isAdminUnlocked = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // Form state for editing existing project
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSubtitle, setEditSubtitle] = useState("");
  const [editCategory, setEditCategory] = useState<Project["category"]>("Full-Stack");
  const [editDesc, setEditDesc] = useState("");
  const [editLongDesc, setEditLongDesc] = useState("");
  const [editTags, setEditTags] = useState("");
  const [editImage, setEditImage] = useState("");
  const [editDemoUrl, setEditDemoUrl] = useState("");
  const [editGithubUrl, setEditGithubUrl] = useState("");

  // Form state for adding project
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newCategory, setNewCategory] = useState<Project["category"]>("Full-Stack");
  const [newDesc, setNewDesc] = useState("");
  const [newTags, setNewTags] = useState("React, TypeScript, Tailwind CSS");
  const [newImage, setNewImage] = useState("");

  const categories = [
    "Semua",
    "Web & Education App",
    "Financial & Data Analytics",
    "Data Science & Machine Learning",
    "Web Application",
  ];

  const filteredProjects = projects.filter((proj) => {
    const matchesCategory =
      selectedCategory === "Semua" || proj.category === selectedCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleCreateProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    const created: Project = {
      id: `proj-${Date.now()}`,
      title: newTitle,
      subtitle: newSubtitle || "Solusi Perangkat Lunak Modern",
      category: newCategory,
      description: newDesc,
      longDescription: newDesc,
      image:
        newImage ||
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      tags: newTags.split(",").map((t) => t.trim()),
      metrics: "Baru Ditambahkan",
      featured: true,
      highlights: ["Dibuat secara kustom melalui editor interaktif portofolio."],
    };

    onAddProject(created);
    setShowAddModal(false);
    setNewTitle("");
    setNewSubtitle("");
    setNewDesc("");
    setNewTags("React, TypeScript, Tailwind CSS");
    setNewImage("");
  };

  const handleOpenEditModal = (proj: Project, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingProject(proj);
    setEditTitle(proj.title);
    setEditSubtitle(proj.subtitle);
    setEditCategory(proj.category);
    setEditDesc(proj.description);
    setEditLongDesc(proj.longDescription || proj.description);
    setEditTags(proj.tags.join(", "));
    setEditImage(proj.image);
    setEditDemoUrl(proj.demoUrl || "");
    setEditGithubUrl(proj.githubUrl || "");
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !onUpdateProject) return;
    const updated: Project = {
      ...editingProject,
      title: editTitle,
      subtitle: editSubtitle,
      category: editCategory,
      description: editDesc,
      longDescription: editLongDesc || editDesc,
      tags: editTags.split(",").map((t) => t.trim()).filter(Boolean),
      image: editImage || editingProject.image,
      demoUrl: editDemoUrl || undefined,
      githubUrl: editGithubUrl || undefined,
    };
    onUpdateProject(updated);
    setEditingProject(null);
  };

  const handleDeleteSubmit = () => {
    if (!editingProject || !onDeleteProject) return;
    if (window.confirm(`Yakin ingin menghapus proyek "${editingProject.title}"?`)) {
      onDeleteProject(editingProject.id);
      setEditingProject(null);
    }
  };

  return (
    <section id="proyek" className="py-20 relative bg-slate-950/60 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>{lang === "id" ? "Portofolio Karya" : "Selected Works"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {lang === "id" ? "Proyek Unggulan & Eksperimen" : "Featured Projects & Labs"}
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              {lang === "id"
                ? "Koleksi aplikasi web full-stack, analisis data, machine learning, dan produk digital berstandar industri."
                : "A showcase of full-stack web applications, data analytics, machine learning, and scalable digital products."}
            </p>
          </div>

          {isAdminUnlocked && (
            <button
              onClick={() => setShowAddModal(true)}
              className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 hover:text-white text-xs font-semibold flex items-center gap-2 transition-all hover:scale-105 animate-fadeIn"
            >
              <Plus className="w-4 h-4 text-cyan-400" />
              <span>{lang === "id" ? "Tambah Proyek Kustom" : "Add Custom Project"}</span>
            </button>
          )}
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 bg-slate-900/60 p-2.5 rounded-2xl border border-slate-800">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-md shadow-blue-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar Input */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "id" ? "Cari proyek atau teknologi..." : "Search projects..."}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveModalProject(project)}
              className="group relative bg-slate-900/90 border border-slate-800/90 hover:border-cyan-500/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Card Image Banner */}
              <div className="relative aspect-video overflow-hidden bg-slate-800">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-sm border border-slate-700 text-cyan-400 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg z-10">
                  {project.category}
                </div>

                {/* Metric Badge */}
                {project.metrics && (
                  <div className="absolute bottom-3 right-3 bg-slate-950/90 backdrop-blur-md border border-slate-700 text-slate-300 text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 z-10">
                    <Layers className="w-3 h-3 text-blue-400" />
                    <span>{project.metrics}</span>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tags & Action Badge Footer */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5 overflow-hidden">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-slate-800 text-[10px] font-medium text-slate-300 border border-slate-700/60"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded-md bg-slate-800 text-[10px] text-slate-400">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="shrink-0 flex items-center gap-1.5">
                    {isAdminUnlocked && (
                      <button
                        onClick={(e) => handleOpenEditModal(project, e)}
                        className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold border border-blue-500 shadow-sm flex items-center gap-1 transition-colors z-20"
                        title="Edit Data Proyek Ini"
                      >
                        <Sliders className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                    )}
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-sm">
                      <ExternalLink className="w-3 h-3" />
                      <span>{project.demoUrl?.includes("netlify.app") ? "Netlify Live" : project.demoUrl?.includes("vercel.app") ? "Vercel Live" : "Lihat Demo"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800">
            <p className="text-slate-400 text-sm font-medium">
              {lang === "id"
                ? "Tidak ada proyek yang sesuai dengan kriteria pencarian."
                : "No projects match your search criteria."}
            </p>
            <button
              onClick={() => {
                setSelectedCategory("Semua");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-slate-800 text-cyan-400 text-xs font-semibold hover:bg-slate-700"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Project Detail & Simulator Modal */}
        <ProjectDetailModal
          project={activeModalProject}
          lang={lang}
          onClose={() => setActiveModalProject(null)}
        />

        {/* Add Custom Project Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-lg font-bold text-white">Tambah Proyek Baru</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-white text-xs font-bold"
                >
                  Tutup
                </button>
              </div>

              <form onSubmit={handleCreateProjectSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Judul Proyek *</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="misal: Smart HR Portal"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Sub-Judul / Tagline</label>
                  <input
                    type="text"
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                    placeholder="misal: Portal SDM berbasis AI"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Kategori</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Full-Stack">Full-Stack</option>
                    <option value="Web App">Web App</option>
                    <option value="AI & ML">AI & ML</option>
                    <option value="Mobile">Mobile</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Deskripsi Singkat *</label>
                  <textarea
                    required
                    rows={3}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Jelaskan fitur utama dan nilai tambah proyek..."
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Tags (pisahkan koma)</label>
                  <input
                    type="text"
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">URL Gambar Sampul (Opsional)</label>
                  <input
                    type="url"
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="pt-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold"
                  >
                    Simpan Proyek
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Custom/Existing Project Modal */}
        {editingProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
            <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-lg font-bold text-white">Edit Proyek: {editingProject.title}</h3>
                </div>
                <button
                  onClick={() => setEditingProject(null)}
                  className="text-slate-400 hover:text-white text-xs font-bold"
                >
                  Tutup
                </button>
              </div>

              <form onSubmit={handleUpdateSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Judul Proyek *</label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Sub-Judul / Tagline</label>
                  <input
                    type="text"
                    value={editSubtitle}
                    onChange={(e) => setEditSubtitle(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Kategori</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Full-Stack">Full-Stack</option>
                    <option value="Web App">Web App</option>
                    <option value="AI & ML">AI & ML</option>
                    <option value="Mobile">Mobile</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Deskripsi Singkat *</label>
                  <textarea
                    required
                    rows={2}
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Deskripsi Lengkap (Di Modal Detail)</label>
                  <textarea
                    rows={3}
                    value={editLongDesc}
                    onChange={(e) => setEditLongDesc(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Tags (pisahkan koma)</label>
                  <input
                    type="text"
                    value={editTags}
                    onChange={(e) => setEditTags(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">URL Gambar Sampul</label>
                  <input
                    type="url"
                    value={editImage}
                    onChange={(e) => setEditImage(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium">URL Demo Web (Opsional)</label>
                    <input
                      type="text"
                      value={editDemoUrl}
                      onChange={(e) => setEditDemoUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1 font-medium">URL GitHub (Opsional)</label>
                    <input
                      type="text"
                      value={editGithubUrl}
                      onChange={(e) => setEditGithubUrl(e.target.value)}
                      placeholder="https://github.com/..."
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-800 mt-4">
                  <button
                    type="button"
                    onClick={handleDeleteSubmit}
                    className="px-3.5 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus Proyek</span>
                  </button>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-500/20"
                    >
                      Simpan Perubahan
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
