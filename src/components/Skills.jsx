import React, { useState } from 'react';// Ensure you have included the updated CSS

const Skills = () => {
  const skills = [
    {
        skillType : 'Languages',
        skill : ['C/C++', 'Python', 'Java', 'SQL (Postgres)', 'HTML', 'JavaScript']
    },
    {
        skillType :'Frameworks', 
        skill :['React', 'Node.js', 'JUnit', 'Express.js', 'Spring-Boot', 'FastAPI', 'TensorFlow', 'OpenCV']
    },
    {
        skillType :'Developer Tools',
        skill :['Git/GitHub', 'VS Code', 'Visual Studio', 'Jules (CI-CD)', 'Grafana']
    },
  ];

  return (
    <div className='flex overflow-hidden h-full bg-green-400 rounded-3xl grid grid-row-3'>
        {
            skills.map((skill) => {
                return <div className='flex flex-row'> 
                    <h2>{skill.skillType}</h2>
                    {
                        skill.skill.map((s) => <h3>{s}</h3>)
                    }
                    
                </div>
            })
        }
    </div>
  );
};

export default Skills;