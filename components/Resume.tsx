
import React, { useState } from 'react';
import { CVData, Locale } from '../types';
import { UI_TEXT } from '../constants';

interface ResumeProps {
  data: CVData;
}

const Resume: React.FC<ResumeProps> = ({ data }) => {
  const { profile, experience, education, skills, projects, certificates } = data;
  
  // Logic to determine if we should show VI or EN static labels
  const isVietnamese = profile.summary.match(/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i);
  const t = isVietnamese ? UI_TEXT.vi : UI_TEXT.en;

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Message received from ${formData.name}!`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const renderDescription = (desc: string) => {
    return desc.split('\n').map((line, i) => {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('-')) {
        return (
          <div key={i} className="flex items-start gap-2 pl-4 text-slate-400">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0"></span>
            <span>{trimmedLine.substring(1).trim()}</span>
          </div>
        );
      }
      return <p key={i} className={trimmedLine.includes(':') ? "font-bold text-slate-300 mt-2" : "text-slate-400"}>{trimmedLine}</p>;
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-8 space-y-40 pb-32">
      {/* 1. HERO SECTION */}
      <section id="home" className="min-h-[90vh] flex flex-col lg:flex-row items-center justify-between gap-16 pt-12">
        <div className="flex-1 space-y-10 text-center lg:text-left">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/10 border border-sky-500/20 rounded-full">
              <span className="text-[10px] font-black text-sky-400 uppercase tracking-[0.2em]">{t.available}</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
              Hi, I'm <span className="text-sky-500 text-glow-blue">{profile.name.toUpperCase()}</span>
            </h1>
            <p className="text-2xl font-bold text-slate-400">{profile.title}</p>
          </div>
          
          <p className="text-lg text-slate-400 leading-relaxed font-medium max-w-2xl mx-auto lg:mx-0">
            {profile.summary}
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-sky-600 hover:bg-sky-500 text-white px-8 py-4 rounded-xl font-bold text-sm transition-all shadow-lg shadow-sky-900/20"
            >
              {t.viewWork}
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-slate-700 hover:border-sky-500 text-slate-300 hover:text-white px-8 py-4 rounded-xl font-bold text-sm transition-all"
            >
              {t.contactMe}
            </button>
          </div>

          <div className="flex justify-center lg:justify-start gap-6 pt-4">
            {profile.socials.map((s, i) => (
              <a key={i} href={s.url} target="_blank" className="text-slate-500 hover:text-sky-500 transition-colors">
                <span className="text-xl font-bold">{s.platform}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-[#0f172a] shadow-2xl">
                <img src={profile.avatarUrl} alt={profile.name} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700" />
            </div>
        </div>
      </section>

      {/* 2. OBJECTIVE */}
      <section className="space-y-12">
        <h2 className="text-3xl font-bold text-white tracking-tight">{t.aboutMe}</h2>
        <div className="max-w-4xl space-y-10 text-slate-400 border-l-4 border-sky-500/30 pl-8 py-2">
           <p className="text-lg leading-relaxed italic">{profile.summary}</p>
        </div>
      </section>

      {/* 3. SKILLS SECTION */}
      <section id="skills" className="space-y-16">
        <div className="text-center space-y-3">
          <p className="text-[10px] font-bold text-sky-500 uppercase tracking-[0.4em]">{t.expertise}</p>
          <h2 className="text-4xl font-extrabold text-white">{t.technicalSkills}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {['Technical', 'Tools'].map((cat, i) => (
            <div key={i} className="glass-card p-10 lg:p-12 rounded-[3rem] space-y-8 shadow-2xl">
              <h3 className="text-3xl font-extrabold text-white mb-2">{cat}</h3>
              <div className="h-[1px] w-full bg-slate-800 opacity-50"></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
                {skills.filter(s => s.category === cat).map(skill => (
                  <div key={skill.id} className="space-y-3 group">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-300 uppercase tracking-widest group-hover:text-sky-400 transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-black text-sky-500/60">{skill.level * 20}%</span>
                    </div>
                    {skill.level > 0 && (
                      <div className="h-[3px] w-full bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-sky-500 rounded-full shadow-[0_0_10px_rgba(14,165,233,0.4)] transition-all duration-1000 ease-out" 
                          style={{ width: `${skill.level * 20}%` }}
                        ></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Soft Skills Section */}
        <div className="pt-20">
            <h3 className="text-2xl font-bold text-white mb-10 text-center">Soft Skills</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.filter(s => s.category === 'Soft').map(skill => (
                    <div key={skill.id} className="glass-card p-6 rounded-2xl flex items-center justify-between group hover:border-sky-500/50 transition-all">
                        <span className="text-sm font-bold text-slate-300">{skill.name}</span>
                        <div className="flex gap-1">
                            {[1,2,3,4,5].map(step => (
                                <div key={step} className={`w-2 h-2 rounded-full ${step <= skill.level ? 'bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.4)]' : 'bg-slate-800'}`}></div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 4. WORK EXPERIENCE */}
      <section id="experience" className="space-y-20 pt-10">
        <div className="text-center space-y-3">
          <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.4em]">{t.careerPath}</p>
          <h2 className="text-4xl font-extrabold text-white">{t.workExperience}</h2>
        </div>

        <div className="relative max-w-4xl mx-auto space-y-16">
          <div className="absolute left-0 md:left-[21px] top-4 bottom-4 w-[2px] bg-slate-800 hidden md:block timeline-line"></div>
          
          {experience.sort((a, b) => b.order - a.order).map((exp) => (
            <div key={exp.id} className="relative pl-12 md:pl-20 group">
              <div className="absolute left-0 md:left-[14px] top-2 z-10 w-4 h-4 rounded-full bg-sky-500 border-4 border-[#020617] ring-1 ring-sky-500/50 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
              
              <div className="glass-card p-10 rounded-[2.5rem] space-y-6 hover:border-sky-500/30 transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                    <h3 className="text-2xl font-bold text-white leading-tight group-hover:text-sky-400 transition-colors">{exp.position}</h3>
                    <span className="text-sm font-bold text-slate-500">{exp.period}</span>
                </div>
                <p className="text-lg font-bold text-sky-500/80 uppercase tracking-widest">{exp.company}</p>

                <div className="space-y-2">
                  {renderDescription(exp.description)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PROJECTS EXPERIENCE */}
      <section id="projects" className="space-y-20 pt-10">
        <div className="text-center space-y-3">
          <p className="text-[10px] font-bold text-sky-500 uppercase tracking-[0.4em]">{t.portfolio}</p>
          <h2 className="text-4xl font-extrabold text-white">{t.featuredProjects}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map(proj => (
            <div key={proj.id} className="glass-card rounded-[2.5rem] overflow-hidden group flex flex-col h-full border-slate-800/30 hover:border-sky-500/50 transition-all duration-500">
              <div className="aspect-video overflow-hidden relative">
                <img src={proj.imageUrl} alt={proj.title} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent"></div>
              </div>
              <div className="p-10 flex-grow flex flex-col space-y-6">
                <h3 className="text-2xl font-bold text-white group-hover:text-sky-400 transition-colors">{proj.title}</h3>
                <div className="space-y-1 text-sm">
                  {renderDescription(proj.description)}
                </div>
                <div className="flex flex-wrap gap-2 mt-auto pt-4">
                  {proj.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold text-sky-400/80 bg-sky-500/5 px-3 py-1 rounded-full uppercase tracking-widest border border-sky-500/10">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. EDUCATION & CERTIFICATES */}
      <div id="education" className="grid grid-cols-1 lg:grid-cols-2 gap-16 pt-10">
        <div className="space-y-12">
          <h2 className="text-3xl font-bold text-white flex items-center gap-4">
            <span className="p-2 bg-sky-500/10 rounded-lg"><svg className="w-6 h-6 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"/></svg></span>
            {t.education}
          </h2>
          <div className="space-y-6">
            {education.map(edu => (
              <div key={edu.id} className="glass-card p-8 rounded-3xl space-y-3">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-white text-lg leading-tight">{edu.school}</h4>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pt-1">{edu.period}</span>
                </div>
                <p className="text-sky-500 font-bold text-xs uppercase tracking-widest">{edu.degree}</p>
                <p className="text-slate-400 text-sm">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          <h2 className="text-3xl font-bold text-white flex items-center gap-4">
            <span className="p-2 bg-amber-500/10 rounded-lg"><svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg></span>
            {t.achievements}
          </h2>
          <div className="space-y-4">
            {certificates.map(cert => (
              <div key={cert.id} className="glass-card p-6 rounded-2xl flex items-center justify-between border-slate-800/50">
                <div>
                    <h4 className="font-bold text-slate-200">{cert.title}</h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">{cert.issuer} • {cert.date}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-amber-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7. CONTACT SECTION */}
      <section id="contact" className="space-y-16 pt-20">
        <div className="flex flex-col items-center text-center space-y-4">
          <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.4em]">{t.getInTouch.toUpperCase()}</p>
          <div className="space-y-6">
            <h2 className="text-5xl font-extrabold text-white leading-tight">{t.contactMe}</h2>
            <div className="w-20 h-1.5 bg-sky-500 mx-auto rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-16">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <h3 className="text-3xl font-extrabold text-white leading-tight">Let's talk about everything!</h3>
              <div className="space-y-2 text-slate-400">
                <p className="text-lg">Don't like forms? Send me an email. 👋</p>
                <p className="text-lg">I am available for freelance work and full-time opportunities.</p>
              </div>
            </div>

            <div className="space-y-6 pt-4">
               {[
                 { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>, label: 'Email', value: profile.email },
                 { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>, label: 'Phone', value: profile.phone },
                 { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>, label: 'Location', value: profile.location },
               ].map((item, i) => (
                 <div key={i} className="glass-card p-6 rounded-2xl flex items-center gap-6 group hover:border-sky-500/50 transition-all border-slate-800/40 shadow-sm hover:shadow-sky-500/5">
                    <div className="w-12 h-12 rounded-xl bg-slate-900/80 flex items-center justify-center text-sky-500 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <p className="font-bold text-slate-200 text-lg leading-none">{item.value}</p>
                 </div>
               ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-card p-10 lg:p-12 rounded-[2.5rem] border-slate-800/40 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-sky-400/80 tracking-wide ml-1">Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-[#030816] border border-slate-800/60 rounded-xl px-6 py-4 text-slate-200 focus:border-sky-500/50 outline-none transition-all placeholder:text-slate-700" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-sky-400/80 tracking-wide ml-1">Email</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full bg-[#030816] border border-slate-800/60 rounded-xl px-6 py-4 text-slate-200 focus:border-sky-500/50 outline-none transition-all placeholder:text-slate-700" 
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-bold text-sky-400/80 tracking-wide ml-1">Subject</label>
                  <input 
                    type="text" 
                    placeholder="Project Inquiry" 
                    className="w-full bg-[#030816] border border-slate-800/60 rounded-xl px-6 py-4 text-slate-200 focus:border-sky-500/50 outline-none transition-all placeholder:text-slate-700" 
                  />
                </div>

                <div className="space-y-3">
                    <label className="text-sm font-bold text-sky-400/80 tracking-wide ml-1">Message</label>
                    <textarea 
                      rows={5} 
                      placeholder="Tell me about your project..." 
                      className="w-full bg-[#030816] border border-slate-800/60 rounded-xl px-6 py-4 text-slate-200 focus:border-sky-500/50 outline-none transition-all resize-none placeholder:text-slate-700"
                    ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-5 rounded-2xl font-bold text-base transition-all shadow-xl shadow-blue-900/20 flex items-center justify-center gap-3"
                >
                  <svg className="w-5 h-5 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resume;
