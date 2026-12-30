function Skills() {
  const skillGroups = [
    {
      title: "Web Development",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Git & GitHub",
      ],
    },
    {
      title: "Graphic Design",
      skills: [
        "Adobe Photoshop",
        "Flyer Design",
        "Banner Design",
        "Layout Design",
      ],
    },
    {
      title: "GIS & Spatial Data",
      skills: ["QGIS", "ArcGIS", "Spatial Analysis", "Cartography", "Leaflet"],
    },
  ];

  return (
    <section
      id="skills"
      className="px-6 py-20 scroll-mt-24 bg-gray-100 dark:bg-gray-800"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
            What I work with
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50">
            Skills and Technologies
          </h2>

          <p className="mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
            Tools and technologies I use across web development, graphic design,
            and GIS and spatial data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-2">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 text-sm rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
