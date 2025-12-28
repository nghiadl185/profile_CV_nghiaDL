
import React, { useState, useRef } from 'react';
import { CVData, AdminTab, Experience, Education, Skill, Project, Certificate } from '../types';
import { storage } from '../services/storage';

interface AdminDashboardProps {
  data: CVData;
  onUpdate: (data: CVData) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ data, onUpdate, onLogout }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [localData, setLocalData] = useState<CVData>(data);
  const [showToast, setShowToast] = useState(false);
  const logs = storage.getVisitLogs();

  const handleSave = () => {
    onUpdate(localData);
    setShowToast(true);
    // Automatically hide the notification after 2 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  };

  const updateProfile = (field: string, value: any) => {
    setLocalData({
      ...localData,
      profile: { ...localData.profile, [field]: value }
    });
  };

  const addArrayItem = (key: keyof CVData, defaultItem: any) => {
    const newList = [...(localData[key] as any[]), { ...defaultItem, id: Date.now().toString() }];
    setLocalData({ ...localData, [key]: newList });
  };

  const updateArrayItem = (key: keyof CVData, id: string, field: string, value: any) => {
    const newList = (localData[key] as any[]).map(item => 
      item.id === id ? { ...item, [field]: value } : item
    );
    setLocalData({ ...localData, [key]: newList });
  };

  const deleteArrayItem = (key: keyof CVData, id: string) => {
    const newList = (localData[key] as any[]).filter(item => item.id !== id);
    setLocalData({ ...localData, [key]: newList });
  };

  // Helper to handle image upload and convert to base64
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit check for localStorage safety
        alert("Image is too large. Please select an image under 1MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const tabs: { id: AdminTab; label: string; icon: string }[] = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'certificates', label: 'Certificates', icon: '📜' },
    { id: 'analytics', label: 'Analytics', icon: '📊' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] flex">
      {/* Toast Notification */}
      <div className={`fixed top-8 left-1/2 -translate-x-1/2 z-[200] transition-all duration-500 transform ${showToast ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-8 opacity-0 scale-95 pointer-events-none'}`}>
        <div className="bg-emerald-500/10 border border-emerald-500/50 backdrop-blur-xl px-6 py-4 rounded-2xl flex items-center gap-4 shadow-2xl shadow-emerald-500/20">
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
          </div>
          <div className="flex flex-col">
            <p className="text-white font-bold text-sm">Update Successful</p>
            <p className="text-emerald-400/80 text-xs">All changes have been saved to local storage.</p>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-950/50 flex flex-col fixed inset-y-0">
        <div className="p-8">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-sky-500">ADMIN</span> SUITE
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-sky-600 text-white shadow-lg shadow-sky-900/20' 
                  : 'text-slate-500 hover:bg-slate-900 hover:text-slate-300'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-900">
          <button 
            onClick={onLogout}
            className="w-full py-3 rounded-xl border border-red-500/20 text-red-500 hover:bg-red-500/5 font-bold text-xs transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-12">
        <header className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold text-white capitalize">{activeTab} Management</h2>
          {activeTab !== 'analytics' && (
            <button 
              onClick={handleSave}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-emerald-900/20 transition-all flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>
              Save Changes
            </button>
          )}
        </header>

        <div className="max-w-4xl space-y-12 pb-20">
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="glass-card p-10 rounded-[2.5rem] space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                  <input 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 outline-none focus:border-sky-500"
                    value={localData.profile.name}
                    onChange={(e) => updateProfile('name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Title</label>
                  <input 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 outline-none focus:border-sky-500"
                    value={localData.profile.title}
                    onChange={(e) => updateProfile('title', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email</label>
                  <input 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 outline-none focus:border-sky-500"
                    value={localData.profile.email}
                    onChange={(e) => updateProfile('email', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Phone</label>
                  <input 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 outline-none focus:border-sky-500"
                    value={localData.profile.phone}
                    onChange={(e) => updateProfile('phone', e.target.value)}
                  />
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex justify-between items-center">
                    Avatar Image
                    <span className="text-[10px] lowercase font-normal opacity-50">URL or Upload</span>
                  </label>
                  <div className="flex gap-4">
                    <input 
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 outline-none focus:border-sky-500"
                      value={localData.profile.avatarUrl}
                      onChange={(e) => updateProfile('avatarUrl', e.target.value)}
                      placeholder="Image URL"
                    />
                    <label className="shrink-0 cursor-pointer bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-xl text-white text-sm font-bold flex items-center gap-2 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                      Upload
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, (base64) => updateProfile('avatarUrl', base64))} 
                      />
                    </label>
                  </div>
                  {localData.profile.avatarUrl && (
                    <div className="mt-4 flex justify-center">
                      <img src={localData.profile.avatarUrl} className="w-20 h-20 rounded-full object-cover border-2 border-slate-800" alt="Avatar preview" />
                    </div>
                  )}
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Summary / Objective</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 outline-none focus:border-sky-500 resize-none"
                    value={localData.profile.summary}
                    onChange={(e) => updateProfile('summary', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* EXPERIENCE TAB */}
          {activeTab === 'experience' && (
            <div className="space-y-6">
              {localData.experience.map((exp) => (
                <div key={exp.id} className="glass-card p-8 rounded-3xl relative group">
                  <button 
                    onClick={() => deleteArrayItem('experience', exp.id)}
                    className="absolute top-6 right-6 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Delete
                  </button>
                  <div className="grid grid-cols-2 gap-6">
                    <input 
                      placeholder="Company"
                      className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white font-bold"
                      value={exp.company}
                      onChange={(e) => updateArrayItem('experience', exp.id, 'company', e.target.value)}
                    />
                    <input 
                      placeholder="Position"
                      className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sky-400"
                      value={exp.position}
                      onChange={(e) => updateArrayItem('experience', exp.id, 'position', e.target.value)}
                    />
                    <input 
                      placeholder="Period"
                      className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-slate-400 text-sm"
                      value={exp.period}
                      onChange={(e) => updateArrayItem('experience', exp.id, 'period', e.target.value)}
                    />
                    <textarea 
                      placeholder="Description"
                      className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-slate-400 text-sm col-span-2 h-32"
                      value={exp.description}
                      onChange={(e) => updateArrayItem('experience', exp.id, 'description', e.target.value)}
                    />
                  </div>
                </div>
              ))}
              <button 
                onClick={() => addArrayItem('experience', { company: '', position: '', period: '', description: '', order: 0 })}
                className="w-full py-6 border-2 border-dashed border-slate-800 rounded-3xl text-slate-500 hover:border-sky-500/50 hover:text-sky-500 transition-all font-bold"
              >
                + Add New Experience
              </button>
            </div>
          )}

          {/* EDUCATION TAB */}
          {activeTab === 'education' && (
            <div className="space-y-6">
              {localData.education.map((edu) => (
                <div key={edu.id} className="glass-card p-8 rounded-3xl relative group">
                  <button 
                    onClick={() => deleteArrayItem('education', edu.id)}
                    className="absolute top-6 right-6 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Delete
                  </button>
                  <div className="grid grid-cols-2 gap-6">
                    <input 
                      placeholder="School"
                      className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white font-bold"
                      value={edu.school}
                      onChange={(e) => updateArrayItem('education', edu.id, 'school', e.target.value)}
                    />
                    <input 
                      placeholder="Degree"
                      className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sky-400"
                      value={edu.degree}
                      onChange={(e) => updateArrayItem('education', edu.id, 'degree', e.target.value)}
                    />
                    <input 
                      placeholder="Period"
                      className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-slate-400 text-sm"
                      value={edu.period}
                      onChange={(e) => updateArrayItem('education', edu.id, 'period', e.target.value)}
                    />
                    <textarea 
                      placeholder="Description"
                      className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-slate-400 text-sm col-span-2 h-24"
                      value={edu.description}
                      onChange={(e) => updateArrayItem('education', edu.id, 'description', e.target.value)}
                    />
                  </div>
                </div>
              ))}
              <button 
                onClick={() => addArrayItem('education', { school: '', degree: '', period: '', description: '', order: 0 })}
                className="w-full py-6 border-2 border-dashed border-slate-800 rounded-3xl text-slate-500 hover:border-sky-500/50 hover:text-sky-500 transition-all font-bold"
              >
                + Add New Education
              </button>
            </div>
          )}

          {/* SKILLS TAB */}
          {activeTab === 'skills' && (
            <div className="space-y-12">
              {['Technical', 'Soft', 'Tools'].map(cat => (
                <div key={cat} className="space-y-4">
                  <h3 className="text-xl font-bold text-white">{cat} Skills</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {localData.skills.filter(s => s.category === cat).map(skill => (
                      <div key={skill.id} className="glass-card p-4 rounded-2xl flex items-center gap-4">
                        <input 
                          className="bg-transparent border-none text-slate-200 font-bold focus:ring-0 w-full"
                          value={skill.name}
                          onChange={(e) => updateArrayItem('skills', skill.id, 'name', e.target.value)}
                        />
                        <select 
                          className="bg-slate-950 border border-slate-800 rounded-lg text-xs p-1 text-sky-500"
                          value={skill.level}
                          onChange={(e) => updateArrayItem('skills', skill.id, 'level', parseInt(e.target.value))}
                        >
                          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}/5</option>)}
                        </select>
                        <button onClick={() => deleteArrayItem('skills', skill.id)} className="text-red-500 text-xs">×</button>
                      </div>
                    ))}
                    <button 
                      onClick={() => addArrayItem('skills', { name: 'New Skill', category: cat, level: 3 })}
                      className="p-4 border-2 border-dashed border-slate-800 rounded-2xl text-slate-600 hover:text-sky-500 text-sm font-bold"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
             <div className="space-y-6">
             {localData.projects.map((proj) => (
               <div key={proj.id} className="glass-card p-8 rounded-3xl relative group space-y-4">
                 <button onClick={() => deleteArrayItem('projects', proj.id)} className="absolute top-6 right-6 text-red-500">Delete</button>
                 <div className="grid grid-cols-2 gap-4">
                   <div className="col-span-1 space-y-2">
                     <label className="text-[10px] font-bold text-slate-500 uppercase">Title</label>
                     <input className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white font-bold" value={proj.title} onChange={(e) => updateArrayItem('projects', proj.id, 'title', e.target.value)} placeholder="Title" />
                   </div>
                   <div className="col-span-1 space-y-2">
                     <label className="text-[10px] font-bold text-slate-500 uppercase">Link</label>
                     <input className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-slate-400 text-sm" value={proj.link} onChange={(e) => updateArrayItem('projects', proj.id, 'link', e.target.value)} placeholder="Link" />
                   </div>
                   <div className="col-span-2 space-y-2">
                     <label className="text-[10px] font-bold text-slate-500 uppercase flex justify-between">
                       Project Image URL / Upload
                     </label>
                     <div className="flex gap-4">
                       <input 
                         className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-slate-400 text-sm" 
                         value={proj.imageUrl} 
                         onChange={(e) => updateArrayItem('projects', proj.id, 'imageUrl', e.target.value)} 
                         placeholder="Image URL" 
                       />
                       <label className="shrink-0 cursor-pointer bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-2 transition-colors">
                         <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                         Upload
                         <input 
                          type="file" 
                          className="hidden" 
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, (base64) => updateArrayItem('projects', proj.id, 'imageUrl', base64))} 
                        />
                       </label>
                     </div>
                   </div>
                   {proj.imageUrl && (
                      <div className="col-span-2 flex justify-center">
                        <img src={proj.imageUrl} className="w-40 h-24 object-cover rounded-xl border border-slate-800" alt="Project preview" />
                      </div>
                   )}
                   <div className="col-span-2 space-y-2">
                     <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
                     <textarea className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-slate-300 text-sm h-32" value={proj.description} onChange={(e) => updateArrayItem('projects', proj.id, 'description', e.target.value)} placeholder="Description" />
                   </div>
                 </div>
               </div>
             ))}
             <button onClick={() => addArrayItem('projects', { title: '', description: '', imageUrl: '', link: '', tags: [] })} className="w-full py-6 border-2 border-dashed border-slate-800 rounded-3xl text-slate-500 font-bold">+ Add Project</button>
           </div>
          )}

          {/* CERTIFICATES TAB */}
          {activeTab === 'certificates' && (
             <div className="space-y-6">
             {localData.certificates.map((cert) => (
               <div key={cert.id} className="glass-card p-8 rounded-3xl relative group space-y-4">
                 <button onClick={() => deleteArrayItem('certificates', cert.id)} className="absolute top-6 right-6 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">Delete</button>
                 <div className="grid grid-cols-2 gap-4">
                   <input className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white font-bold" value={cert.title} onChange={(e) => updateArrayItem('certificates', cert.id, 'title', e.target.value)} placeholder="Certificate Title" />
                   <input className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-amber-500 font-bold" value={cert.issuer} onChange={(e) => updateArrayItem('certificates', cert.id, 'issuer', e.target.value)} placeholder="Issuer" />
                   <input className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-slate-400 text-sm" value={cert.date} onChange={(e) => updateArrayItem('certificates', cert.id, 'date', e.target.value)} placeholder="Date" />
                   <input className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-slate-400 text-sm" value={cert.link} onChange={(e) => updateArrayItem('certificates', cert.id, 'link', e.target.value)} placeholder="Link" />
                 </div>
               </div>
             ))}
             <button onClick={() => addArrayItem('certificates', { title: '', issuer: '', date: '', link: '' })} className="w-full py-6 border-2 border-dashed border-slate-800 rounded-3xl text-slate-500 font-bold">+ Add Certificate</button>
           </div>
          )}

          {/* ANALYTICS TAB */}
          {activeTab === 'analytics' && (
            <div className="space-y-8">
              <div className="grid grid-cols-3 gap-6">
                 <div className="glass-card p-8 rounded-3xl text-center">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Total Visits</p>
                    <p className="text-4xl font-black text-sky-500">{logs.length}</p>
                 </div>
                 <div className="glass-card p-8 rounded-3xl text-center">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Unique IPs</p>
                    <p className="text-4xl font-black text-indigo-500">{new Set(logs.map(l => l.ip)).size}</p>
                 </div>
                 <div className="glass-card p-8 rounded-3xl text-center">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Mobile Traffic</p>
                    <p className="text-4xl font-black text-emerald-500">{Math.round((logs.filter(l => l.device === 'Mobile').length / (logs.length || 1)) * 100)}%</p>
                 </div>
              </div>

              <div className="glass-card p-10 rounded-[2.5rem] overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                      <th className="pb-4">Time</th>
                      <th className="pb-4">IP</th>
                      <th className="pb-4">Device</th>
                      <th className="pb-4">OS / Browser</th>
                      <th className="pb-4">Location</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {logs.slice().reverse().map(log => (
                      <tr key={log.id} className="border-b border-slate-800/50">
                        <td className="py-4 text-slate-300">{new Date(log.timestamp).toLocaleString()}</td>
                        <td className="py-4 text-sky-500 font-mono">{log.ip}</td>
                        <td className="py-4"><span className={`px-2 py-1 rounded-md text-[10px] font-bold ${log.device === 'Mobile' ? 'bg-amber-500/10 text-amber-500' : 'bg-sky-500/10 text-sky-500'}`}>{log.device}</span></td>
                        <td className="py-4 text-slate-400">{log.os} / {log.browser}</td>
                        <td className="py-4 text-slate-500 truncate max-w-[150px]">{log.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
