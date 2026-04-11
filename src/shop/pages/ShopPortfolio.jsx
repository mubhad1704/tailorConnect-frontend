import React, { useState } from 'react';
import { 
  MdGridView, 
  MdOutlinePerson, 
  MdShoppingBasket, 
  MdStraighten, 
  MdGroups, 
  MdPayments, 
  MdCollections, 
  MdDarkMode, 
  MdLightMode, 
  MdLogout, 
  MdAdd, 
  MdEdit, 
  MdVisibility, 
  MdAddAPhoto 
} from 'react-icons/md';
import ThemeToggle from '../../components/ThemeToggle';

const ShopPortfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All Works');
  const categories = ['All Works', 'Suits', 'Dresses', 'Casual'];

  const projects = [
    {
      id: 1,
      title: "Bespoke Navy Collection",
      category: "Suits",
      tags: ["Wedding", "Luxury"],
      description: "Hand-stitched premium Italian wool three-piece suit crafted for an autumn wedding. Features silk lining.",
      date: "Oct 12, 2023",
      views: "1.2k",
      image: "https://images.unsplash.com/photo-1594932224828-b4b059b6f6f9?auto=format&fit=crop&w=800&q=80",
      tagColors: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
    },
    {
      id: 2,
      title: "Emerald Silk Gala Gown",
      category: "Dresses",
      tags: ["Evening", "Silk"],
      description: "A floor-length evening gown featuring a draped neckline and intricate embroidery on the bodice.",
      date: "Sep 28, 2023",
      views: "854",
      image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
      tagColors: "bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400"
    },
    {
      id: 3,
      title: "Modern Safari Jacket",
      category: "Casual",
      tags: ["Casual", "Linen"],
      description: "Lightweight beige linen safari jacket with four pleated pockets and a cinched waist belt.",
      date: "Aug 15, 2023",
      views: "412",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      tagColors: "bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
    }
  ];

  const filteredProjects = activeCategory === 'All Works' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="flex min-h-screen bg-[#f9fafb] dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Shop Portfolio</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Showcase your shop's best designs and work.</p>
          </div>
          <div className='flex space-x-3'>
            <ThemeToggle/>
            <button className="bg-[#10b981] hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all active:scale-95">
            <MdAdd className="text-xl" />
            Add New Project
          </button>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex bg-white dark:bg-slate-800 p-1 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  activeCategory === cat 
                  ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2 text-sm text-slate-500 font-medium">
            <span>Showing {filteredProjects.length} projects</span>
          </div>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {/* Add New Work Empty State */}
          <button className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-12 hover:border-[#10b981] hover:bg-emerald-50/30 dark:hover:bg-emerald-900/10 transition-all group">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#10b981]/20 transition-colors">
              <MdAddAPhoto className="text-3xl text-slate-400 group-hover:text-[#10b981]" />
            </div>
            <span className="text-slate-900 dark:text-white font-bold text-lg">Add New Work</span>
            <span className="text-slate-500 dark:text-slate-400 text-sm mt-1">Upload photos to your portfolio</span>
          </button>
        </div>
      </main>
    </div>
  );
};

// --- Helper Components ---

const SidebarLink = ({ icon, label, active }) => (
  <a 
    href="#" 
    className={`flex items-center gap-3 px-4 py-3 transition-all rounded-lg ${
      active 
      ? 'bg-emerald-500/10 text-[#10b981] border-r-4 border-[#10b981]' 
      : 'text-slate-400 hover:text-white'
    }`}
  >
    <span className={`text-xl ${active ? 'text-[#10b981]' : ''}`}>{icon}</span>
    <span className="font-medium">{label}</span>
  </a>
);

const ProjectCard = ({ project }) => (
  <div className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700">
    <div className="relative h-64 overflow-hidden">
      <img 
        alt={project.title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        src={project.image} 
      />
      <div className="absolute top-4 right-4 flex gap-2">
        <button className="bg-white/90 backdrop-blur dark:bg-slate-900/90 p-2 rounded-full shadow-sm text-slate-600 dark:text-slate-300 hover:text-[#10b981] transition-colors">
          <MdEdit className="text-lg" />
        </button>
      </div>
    </div>
    <div className="p-6">
      <div className="flex gap-2 mb-3">
        {project.tags.map(tag => (
          <span key={tag} className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded ${project.tagColors}`}>
            {tag}
          </span>
        ))}
      </div>
      <h3 className="text-xl font-bold mb-2 group-hover:text-[#10b981] transition-colors">
        {project.title}
      </h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2">
        {project.description}
      </p>
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-700 pt-4">
        <span className="text-xs text-slate-400">Added {project.date}</span>
        <div className="flex items-center gap-1">
          <MdVisibility className="text-slate-300 text-lg" />
          <span className="text-xs font-medium text-slate-500">{project.views}</span>
        </div>
      </div>
    </div>
  </div>
);

export default ShopPortfolio;