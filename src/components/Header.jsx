import { Menu, X, Moon, Sun } from "lucide-react";
import { useState } from "react";

function Navbar({ theme, setTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b dark:border-b-white flex items-center justify-between p-4 bg-white dark:bg-gray-900 transition">
      <a className="dev-name text-gray-900 dark:text-gray-50" href="#home">
        <h1 className="uppercase font-bold tracking-tight text-xl md:text-3xl">
          Kofi <span className="text-blue-600">.</span>
        </h1>
      </a>

      {/********** DESKTOP NAVIGATION *************/}
      <div className="linksandthemes flex items-center gap-2">
        <nav className="desktop-nav hidden md:flex uppercase">
          <ul className="flex gap-6">
            <li>
              <a
                href="#about"
                className="hover:text-blue-600 dark:hover:text-blue-400 text-gray-600 dark:text-gray-400 transition"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="hover:text-blue-600 dark:hover:text-blue-400 text-gray-600 dark:text-gray-400 transition"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className="hover:text-blue-600 dark:hover:text-blue-400 text-gray-600 dark:text-gray-400 transition"
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-blue-600 dark:hover:text-blue-400 text-gray-600 dark:text-gray-400 transition"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/*********** MOBILE MENU **************/}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="cursor-pointer"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6 text-gray-900 dark:text-gray-50 md:hidden" />
          ) : (
            <Menu className="w-6 h-6 text-gray-900 dark:text-gray-50 md:hidden" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition cursor-pointer"
          aria-label="Toggle Theme"
        >
          {theme === "light" ? (
            <Moon className="w-5 h-5 text-gray-900" />
          ) : (
            <Sun className="w-5 h-5 text-gray-50" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div
          className="mobile-nav absolute grid place-content-center right-2/4 top-20 translate-x-2/4 py-4 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 
        text-sm font-medium w-3/4 md:hidden "
        >
          <ul className="grid gap-2.5 uppercase ">
            <li>
              <a
                href="#about"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#projects"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#skills"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
