import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Database, Plus, LogOut, Clock, Trash2, Edit2, Loader2 } from 'lucide-react';
import { projects as projectsApi } from '../utils/api';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchProjects = async () => {
    try {
      const { data } = await projectsApi.list();
      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreateProject = async () => {
    const name = prompt('Enter project name:', 'New ERD Project');
    if (!name) return;

    try {
      const { data } = await projectsApi.create(name, { nodes: [], edges: [] });
      navigate(`/editor/${data.id}`);
    } catch (err) {
      alert('Failed to create project');
    }
  };

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('Delete this project?')) return;
    
    try {
      await projectsApi.delete(id);
      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      alert('Failed to delete');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="p-4 border-b bg-white flex justify-between items-center px-8 shadow-sm">
        <div className="flex items-center gap-2">
          <Database className="text-blue-600" />
          <span className="font-bold text-xl text-slate-800 tracking-tight">ERD Cloud MVP</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs uppercase">
              {user.email?.charAt(0)}
            </div>
            <span className="text-sm font-medium text-slate-600">{user.email}</span>
          </div>
          <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition-colors" title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="flex-1 p-8 max-w-6xl mx-auto w-full">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900">My Projects</h2>
            <p className="text-slate-500 text-sm mt-1 italic">Manage and design your database schemas.</p>
          </div>
          <button 
            onClick={handleCreateProject}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-all shadow-lg active:scale-95"
          >
            <Plus size={20} />
            NEW PROJECT
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-blue-600" size={40} />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Database size={24} className="text-slate-400" />
            </div>
            <h3 className="text-slate-700 font-bold text-lg">No projects yet</h3>
            <p className="text-slate-400 text-sm mb-6 italic">Start by creating your first ERD diagram.</p>
            <button onClick={handleCreateProject} className="text-blue-600 font-bold hover:underline">Create Project</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link 
                key={project.id} 
                to={`/editor/${project.id}`}
                className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex flex-col relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => handleDelete(e, project.id)}
                    className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <h3 className="font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors truncate pr-6">{project.name}</h3>
                
                <div className="mt-auto space-y-2">
                  <div className="flex items-center gap-2 text-slate-400 text-[10px]">
                    <Clock size={12} />
                    <span>Last updated: {new Date(project.updatedAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-[10px]">
                    <Database size={12} />
                    <span>Table Count: {JSON.parse(project.diagram?.data || '{"nodes":[]}').nodes.length}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
