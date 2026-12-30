function About() {
  return (
    <section
      id="about"
      className="px-6 py-20 scroll-mt-24 bg-gray-100 dark:bg-gray-800 transition-colors"
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
          Get to know Me
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50">
          About Me
        </h2>

        <div className="mt-6 space-y-5 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            I am a Geological Engineering graduate with an interest in
            technology, design and spatial data. My background has shaped my
            interest in understanding real-world problems and exploring
            practical ways to address them.
          </p>

          <p>
            My interests span web development, graphic design, and GIS and
            spatial data analysis. I enjoy building digital experiences,
            creating visual content, and working with geographic data to
            communicate information and support decision-making.
          </p>

          <p>
            I am continuously developing my skills and looking for opportunities
            to apply what I learn to meaningful projects, particularly in areas
            such as water resources, environmental systems and development.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
