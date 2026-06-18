import * as React from 'react';
function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-[#1f2865] bg-[#0b1228] shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition duration-300 hover:-translate-y-1 hover:border-[#7c5bff]">
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-0 right-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-slate-950/90 to-transparent px-4 py-3">
          {project.categories.map((category, index) => (
            <span
              key={index}
              className="rounded-full border border-[#4b4fd8] bg-white/5 px-3 py-1 text-[0.67rem] font-semibold uppercase tracking-[0.25em] text-slate-200"
            >
              {category}
            </span>
          ))}
        </div>
      </div>
      <div className="px-6 py-6">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-slate-400">
          <span>{project.date}</span>
          <span>{project.type || 'Project'}</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold text-white">{project.name}</h3>
        <p className="mt-4 min-h-[4.5rem] text-sm leading-6 text-slate-300">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tools.slice(0, 6).map((tool, index) => (
            <span
              key={index}
              className="rounded-full bg-[#1a1f47] px-3 py-1 text-xs text-slate-200"
            >
              {tool}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#6f59ff] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#8d78ff]"
            >
              Live demo
            </a>
          )}
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#4b4fd8] px-5 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
            >
              Source code
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
export default ProjectCard;
