// import React from 'react';

// const Projects = () => {
//   const projects = ['Musea', 'Elara', 'Verve', 'Zephyr'];

//   return (
//     <div className="flex overflow-hidden flex-col px-6 py-10 w-full h-full text-2xl font-medium bg-green-100 rounded-3xl ">
//       <div className="flex gap-5 justify-between">
//         <h2>Musea</h2>
//         <img loading="lazy" src="https://cdn.builder.io/api/v1/image/assets/TEMP/cf1423798b95d7e316981440b12401abba63cb9f04ec734f0b4059d6294dafe5?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce" alt="" className="object-contain shrink-0 my-auto aspect-square w-[26px]" />
//       </div>
//       <img loading="lazy" src="https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce" alt="Project showcase" className="object-contain mt-5 w-full aspect-[1.48]" />
//       {projects.map((project, index) => (
//         <React.Fragment key={project}>
//           {index !== 0 && (
//             <div>
//             <hr className="shrink-0 mt-7 h-0.5 border-2 border-green-300 border-solid" />
//             <h3 className="self-start mt-10 max-md:mt-10">{project}</h3>
//             </div>
//           )}
//         </React.Fragment>
//       ))}
//     </div>
//   );
// };

// export default Projects;

import React, {useState} from 'react';

const Projects = () => {
  const projects = [
    {
      name: 'Musea',
      imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce',
    },
    {
      name: 'Elara',
      imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce',
    },
    {
      name: 'Verve',
      imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce',
    },
    {
      name: 'Zephyr',
      imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce',
    },
    {
      name: 'Duffer',
      imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce',
    },
    {
      name: 'Creaper',
      imgSrc: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8682264c5109a7732d3c2e1a9f66cb08812e95ff7ddd44fa13b0b330a5c886ae?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce',
    },
  ];


 
  const [activeProject, setActiveProject] = useState(projects[0].name);

  const handleHover = (projectName) => {
    if (activeProject !== projectName) {
      setActiveProject(projectName);
    }
  };

  return (
    <div id='projects' className="flex flex-col px-6 py-10 w-full h-full text-2xl font-medium bg-green-100 rounded-3xl md:max-h-[800px] xl:max-h-[1250px]">
      <div className="flex flex-col overflow-y-auto no-scrollbar flex-grow">
        {projects.map((project, index) => (
          <React.Fragment key={project.name}>
            {/* Project Container */}
            <div
              className="flex flex-col hover:bg-green-200 transition-all duration-300 ease-in-out p-4 rounded-lg cursor-pointer group"
              onMouseEnter={() => handleHover(project.name)}
            >
              <h3 className="self-start">{project.name}</h3>

              {/* Image Section */}
              <div className="mt-2 flex flex-col">
                <div className="flex justify-between items-center">
                  <p className="text-lg">Project Details for {project.name}</p>
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/cf1423798b95d7e316981440b12401abba63cb9f04ec734f0b4059d6294dafe5?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce"
                    alt={`${project.name} icon`}
                    className="object-contain shrink-0 my-auto aspect-square w-[26px]"
                  />
                </div>

                {/* Expandable Image Section */}
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeProject === project.name ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  <img
                    loading="lazy"
                    src={project.imgSrc}
                    alt={`${project.name} showcase`}
                    className="w-full object-contain mt-5"
                  />
                </div>
              </div>
            </div>

            {/* Add a separator between projects */}
            {index !== projects.length - 1 && (
              <hr className="shrink-0 my-10 h-0.5 border-2 border-green-300 border-solid" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Projects;