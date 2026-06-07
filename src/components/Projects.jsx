import React, { useState } from 'react';

const projects = [
  { name: 'Musea',  desc: 'AI-powered museum companion app',      imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce' },
  { name: 'Elara',  desc: 'Intelligent personal finance tracker', imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce' },
  { name: 'Verve',  desc: 'Real-time collaborative code editor',  imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce' },
  { name: 'Zephyr', desc: 'Weather-driven playlist generator',    imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce' },
];

const Projects = () => {
  const [active, setActive] = useState(projects[0].name);

  return (
    <div id="projects" className="box bg-neutral-900 h-full flex flex-col">
      <p className="text-xs uppercase tracking-widest text-emerald-400 mb-4 font-medium">
        Selected work
      </p>

      <div className="flex flex-col overflow-y-auto no-scrollbar flex-1 min-h-0">
        {projects.map((project, i) => (
          <div
            key={project.name}
            className={`group cursor-pointer py-4 flex-1 transition-colors ${i < projects.length - 1 ? 'border-b border-neutral-800/50' : ''}`}
            onMouseEnter={() => setActive(project.name)}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-white group-hover:text-emerald-400 transition-colors">
                {project.name}
              </h3>
              <span className="text-neutral-600 group-hover:text-emerald-400 transition-colors text-sm flex-shrink-0">
                ↗
              </span>
            </div>
            <p className="text-sm text-neutral-500 mt-0.5">{project.desc}</p>

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                active === project.name ? 'max-h-60 opacity-100 mt-3' : 'max-h-0 opacity-0 mt-0'
              }`}
            >
              <img
                loading="lazy"
                src={project.imgSrc}
                alt={`${project.name} preview`}
                className="w-full rounded-lg object-contain bg-neutral-800"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
