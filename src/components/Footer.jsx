import { Copyright } from "lucide-react";

function Footer() {
  return (
    <footer className="px-8 py-6 border-t border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700">
      <div className="max-w-6xl mx-auto flex flex-col text-center gap-5">
        <a
          href="#home"
          className="uppercase font-bold text-xl md:text-3xl text-gray-900 dark:text-gray-50"
        >
          Kofi <span className="text-blue-600">.</span>
        </a>

        <nav>
          <ul className="flex flex-wrap just-center items-center text-sm gap-5 text-gray-600 dark:text-gray-400">
            <li>
              <a
                href="#home"
                className="hover:text-blue-600 dark:hover:text-blue-400"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-blue-600 dark:hover:text-blue-400"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="hover:text-blue-600 dark:hover:text-blue-400"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className="hover:text-blue-600 dark:hover:text-blue-400"
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-blue-600 dark:hover:text-blue-400"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <p className="flex items-centertext-gray-500 dark:text-gray-400 text-sm gap-2">
          <Copyright size={12} />
          {new Date().getFullYear()} Kofi Baafi Kwatia. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
