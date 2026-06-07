import React from 'react';

const skills = [
  {
    skillType: 'Languages',
    skill: ['C/C++', 'Python', 'Java', 'SQL', 'HTML', 'JavaScript'],
  },
  {
    skillType: 'Frameworks',
    skill: ['React', 'Node.js', 'Express.js', 'Spring Boot', 'FastAPI', 'TensorFlow'],
  },
  {
    skillType: 'Tools',
    skill: ['Git', 'VS Code', 'Grafana', 'PostgreSQL', 'OpenCV'],
  },
];

const Skills = () => {
  return (
    <div id="skills" className="relative box bg-emerald-500 h-full flex flex-col overflow-hidden">
      {/* Subtle inner glow */}
      <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-emerald-300/30 blur-3xl pointer-events-none" />

      <div className="flex flex-col gap-5 overflow-y-auto no-scrollbar flex-grow relative z-10">
        {skills.map((group) => (
          <div key={group.skillType}>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-emerald-100 mb-2">
              {group.skillType}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skill.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white border border-white/25 backdrop-blur-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
