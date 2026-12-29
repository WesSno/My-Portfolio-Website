function Intro() {
  return (
    <section id="home" className="min-h-[85v] flex items-center px-6 py-16">
      <div className="max-w-3xl">
        <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">
          Hello, I'm
        </p>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Kofi Baafi Kwatia
        </h1>

        <h2 className="text-xl md:text-2xl font-semibold mt-4 text-gray-600 dark:text-gray-400">
          Web Developer | Graphic Designer | GIS Enthusiast
        </h2>

        <p className="mt-6 text-gray-600 dark:text-gray-400 md:text-lg leading-normal ">
          I build responsive web experiences, create visual designs, and explore
          spatial data to solve practical problems.
        </p>

        <div className="flex flex-wrap mt-8 gap-4">
          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 cursor-pointer transition-colors rounded-lg"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-50 hover:border-blue-600 dark:hover:border-blue-400 px-6 py-3 rounded-lg transition-colors"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Intro;
