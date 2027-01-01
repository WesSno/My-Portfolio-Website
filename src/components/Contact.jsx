import { Mail } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

function Contact() {
  return (
    <section id="contact" className="px-6 py-20 scroll-mt-24">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
          Get in touch
        </p>

        <h2 className="text-3xl md:text-4xl text-gray-900 dark:text-gray-50">
          Let's Work Together
        </h2>

        <p className="max-w-3xl mx-auto mt-5 text-gray-600 dark:text-gray-400 leading-relaxed">
          I'm open to opportunities, collaborations and projects where I can
          contribute my skills in web development, graphic design, and GIS and
          spatial data. Feel free to get in touch.
        </p>

        <a
          href="mailto:kofibaafik@gmail.com"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
        >
          <Mail size={18} />
          Send Me an Email
        </a>

        <div className="flex justify-center items-center gap-6 mt-10">
          <a
            href="https://github.com/WesSno"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Github"
            className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
          >
            <FontAwesomeIcon icon={faGithub} size="xl" />
          </a>

          <a
            href="https://www.linkedin.com/in/kofi-kwatia-730624209/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
          >
            <FontAwesomeIcon icon={faLinkedin} size="2x" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
