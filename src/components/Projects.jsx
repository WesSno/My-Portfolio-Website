const projectData = [
  {
    id: 1,
    title: "Product List with Cart",
    category: "Web Development",
    description:
      "A product listing application with interactive cart functionality and responsive layouts.",
    tools: ["React", "Tailwind CSS", "JavaScript"],
  },
  {
    id: 2,
    title: "Sanitation Mapping Application",
    category: "GIS & Spatial Data",
    description:
      "An interactive mapping application for displaying and exploring sanitation-related spatial information.",
    tools: ["React", "Leaflet", "MapTiler"],
  },
  {
    id: 3,
    title: "Graphic Design Collection",
    category: "Graphic Design",
    description:
      "A collection of visual design projects, including promotional flyers and banners.",
    tools: ["Adobe Photoshop"],
  },
  {
    id: 4,
    title: "GIS Mapping Projects",
    category: "GIS & Spatial Data",
    description:
      "Selected mapping and spatial data projects exploring geographic information and its practical applications.",
    tools: ["QGIS", "ArcGIS"],
  },
];

function Projects() {
  return (
    <section id="projects" className="py-20 px-6 scroll-mt-24 ">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-blue-600 dark:text-blue-400 font-medium mb-2 transition-colors">
            My Work
          </p>

          <h2 className="text-3xl md:text-4xl text-gray-900 dark:text-gray-50 font-bold transition-colors">
            Featured Projects
          </h2>

          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mt-4 transition-colors">
            A selection of projects showcasing my interests and developing
            skills in web development, graphic design, and GIS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
          {projectData.map((project) => {
            return (
              <div
                key={project.id}
                className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transition-colors"
              >
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-2 text-sm">
                  {project.category}
                </p>

                <h3 className="font-bold text-xl text-gray-900 dark:text-gray-50">
                  {project.title}
                </h3>

                <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-sm px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
